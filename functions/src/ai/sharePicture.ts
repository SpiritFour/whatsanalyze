import { randomBytes } from "node:crypto";
import { HttpsError, onCall, onRequest } from "firebase-functions/https";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { defineInt, defineString } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { Timestamp } from "firebase-admin/firestore";
import { z } from "zod";
import { db } from "../firebase";
import { paypalSecret } from "../paypal/verifyPaypalSubscription";
import { appCredentialSecrets, resolveCaller } from "./credentials";
import { credentialFields } from "./analyzeChatAi";
import {
  MAX_PICTURE_BYTES,
  PICTURE_DAYS,
  PICTURE_ID,
  isJpeg,
  readingTarget,
  renderPicturePage,
} from "./sharePicturePage";

/**
 * A share picture made public, so it can be a link's preview image.
 *
 * The reading stays end-to-end encrypted, as every share link is: its key is
 * after the `#`, which no server ever sees. A link preview can't use that key,
 * so the finished picture (drawing, vibe, funny line, never a name) is kept
 * here unencrypted, under a random id only the link holds, and deleted after
 * PICTURE_DAYS days. sharePicture serves it and the page around it
 * (sharePicturePage.ts).
 */

/**
 * The site the page sends people to, when the picture is gone and only the
 * link's key is left, and the sites a picture may send people to at all.
 */
const shareSiteUrl = defineString("SHARE_SITE_URL", {
  default: "https://whatsanalyze.com",
});
/**
 * This function's public address, for the picture's own URL in the page:
 * behind a hosting rewrite, the site's origin; reached directly, the
 * function's URL, whose path the function itself doesn't see.
 */
const sharePictureBase = defineString("SHARE_PICTURE_BASE", { default: "" });
/** Pictures a subscriber may make public per UTC day. */
const sharePicturesPerDay = defineInt("SHARE_PICTURES_PER_DAY", {
  default: 20,
});

const pictures = () => db.collection("sharePictures");
const today = () => new Date().toISOString().slice(0, 10);

const allowedOrigins = () => [
  new URL(shareSiteUrl.value()).origin,
  "https://whatsanalyze.com",
  "https://whatsanalyze-80665.web.app",
  "http://localhost:3000",
  "http://localhost:4173",
];

const publishSchema = z.object({
  ...credentialFields,
  /** 16 random bytes, base64url, made in the browser so its link is known before the upload. */
  id: z
    .string()
    .regex(/^[A-Za-z0-9_-]{22}$/)
    .nullish(),
  /** The finished JPEG, base64. */
  image: z
    .string()
    .min(100)
    .max(Math.ceil((MAX_PICTURE_BYTES * 4) / 3) + 4),
  /** The reading page the link opens, e.g. https://whatsanalyze.com/de/s/ */
  target: z.string().max(200),
  /** The reading's vibe: the preview's title. */
  title: z.string().min(1).max(60),
  /** The funny line, if there is one. */
  caption: z.string().max(140).nullish(),
  /**
   * The preview's description, in the reader's language: what the link is
   * (an AI's reading of a chat), with the funny line. Older clients send none.
   */
  description: z.string().max(300).nullish(),
});

/** Keep a finished picture public for PICTURE_DAYS days: its id. Pro only. */
export const publishSharePicture = onCall(
  {
    cors: true,
    secrets: [paypalSecret, ...appCredentialSecrets],
    memory: "512MiB",
    maxInstances: 3,
  },
  async (request) => {
    const parsed = publishSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed picture");
    }
    const caller = await resolveCaller(parsed.data);
    if (caller.kind === "preview") {
      throw new HttpsError("permission-denied", "not_subscribed");
    }
    const image = Buffer.from(parsed.data.image, "base64");
    if (!isJpeg(image) || image.length > MAX_PICTURE_BYTES) {
      throw new HttpsError("invalid-argument", "Malformed picture");
    }
    const target = readingTarget(parsed.data.target, allowedOrigins());
    if (!target) throw new HttpsError("invalid-argument", "Malformed picture");

    // So the endpoint can't become free image hosting for a leaked login.
    const usageRef = db.collection("sharePictureUsage").doc(caller.allowanceId);
    const allowed = await db.runTransaction(async (tx) => {
      const data = (await tx.get(usageRef)).data();
      const used = data?.day === today() ? (data?.count ?? 0) : 0;
      if (used >= sharePicturesPerDay.value()) return false;
      tx.set(usageRef, { day: today(), count: used + 1 });
      return true;
    });
    if (!allowed)
      throw new HttpsError("resource-exhausted", "image_daily_limit");

    const id = parsed.data.id ?? randomBytes(16).toString("base64url");
    const now = Date.now();
    // create(), not set(): an id already taken is never overwritten.
    await pictures()
      .doc(id)
      .create({
        image,
        target,
        title: parsed.data.title,
        caption: parsed.data.caption ?? "",
        description: parsed.data.description ?? "",
        createdAt: Timestamp.fromMillis(now),
        expireAt: Timestamp.fromMillis(now + PICTURE_DAYS * 86_400_000),
      });
    logger.info("Share picture published", {
      caller: caller.kind,
      bytes: image.length,
    });
    return { id };
  },
);

/**
 * `/p/<id>` (the page link previews read) and `/p/<id>.jpg` (the picture).
 * Reached at its own address, or through a hosting rewrite of /p/**.
 */
export const sharePicture = onRequest(
  { invoker: "public", maxInstances: 5, memory: "256MiB" },
  async (req, res) => {
    const match = req.path.match(/\/p\/([A-Za-z0-9_-]+?)(\.jpg)?\/?$/);
    const id = match?.[1] ?? "";
    const wantsImage = !!match?.[2];
    const doc = PICTURE_ID.test(id) ? await pictures().doc(id).get() : null;
    const data = doc?.exists ? doc.data() : undefined;
    const expired =
      !data || (data.expireAt as Timestamp).toMillis() < Date.now();

    if (wantsImage) {
      if (expired) {
        res.status(404).send("Not found");
        return;
      }
      res
        .set("Content-Type", "image/jpeg")
        .set("Cache-Control", "public, max-age=3600")
        .send(Buffer.from(data!.image));
      return;
    }

    // Gone or never there: the link's key may still open the reading, which
    // is kept apart from the picture.
    const target = expired
      ? `${new URL(shareSiteUrl.value()).origin}/s/`
      : (data!.target as string);
    const base =
      sharePictureBase.value().replace(/\/$/, "") ||
      `https://${req.get("host")}`;
    res
      .set("Cache-Control", expired ? "no-store" : "public, max-age=3600")
      .set("Content-Type", "text/html; charset=utf-8")
      .set("Referrer-Policy", "no-referrer")
      .status(expired ? 404 : 200)
      .send(
        renderPicturePage({
          pictureUrl: expired ? "" : `${base}/p/${id}.jpg`,
          title: expired ? "WhatsAnalyze" : (data!.title as string),
          description: expired
            ? ""
            : (data!.description as string) || (data!.caption as string),
          target,
        }),
      );
  },
);

/** Every day: delete the pictures whose PICTURE_DAYS days are over. */
export const deleteExpiredSharePictures = onSchedule(
  { schedule: "every day 03:17", timeZone: "Etc/UTC" },
  async () => {
    let deleted = 0;
    for (;;) {
      const expired = await pictures()
        .where("expireAt", "<", Timestamp.now())
        .limit(200)
        .get();
      if (expired.empty) break;
      const batch = db.batch();
      expired.docs.forEach((doc) => batch.delete(doc.ref));
      await batch.commit();
      deleted += expired.size;
    }
    logger.info("Expired share pictures deleted", { deleted });
  },
);
