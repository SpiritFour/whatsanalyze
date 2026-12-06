import { findsAttachment } from "~/utils/messengers";

// eslint's no-unused-vars doesn't understand TS enum members (the config only
// wires up @typescript-eslint/parser, not its lint rules) — these are used
// throughout this file as MimeTypeGroup.image etc.
/* eslint-disable no-unused-vars */
export enum MimeTypeGroup {
  image,
  video,
  audio,
  other,
}
/* eslint-enable no-unused-vars */

interface MimeTypeData {
  mimeType: string | undefined;
  mimeTypeGroup: MimeTypeGroup;
  mimeTypeEnding: string;
  renderInPDF: boolean;
}
export interface Attachment {
  mimeTypeData: MimeTypeData;
  src?: Uint8Array;
  fileName: string;
  width?: number;
  height?: number;
}

export interface AttachmentSource {
  name: string;
  // The JSZip entry itself, so media is only decompressed once it is rendered.
  zipEntry?: { async: (_format: "uint8array") => Promise<Uint8Array> };
  // Set instead of `zipEntry` when a plain list of files was uploaded.
  decompressedData?: Uint8Array;
}

const MIME_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  opus: "audio/ogg",
  ogg: "audio/ogg",
  oga: "audio/ogg",
  wav: "audio/wav",
  amr: "audio/amr",
};

export function getAttachmentMimeType(fileName: string): MimeTypeData {
  const mimeTypeEnding =
    /\.([a-z0-9]+)$/i.exec(fileName)?.[1].toLowerCase() || "";
  const mimeType = Object.hasOwn(MIME_TYPES, mimeTypeEnding)
    ? MIME_TYPES[mimeTypeEnding]
    : "application/octet-stream";
  const mimeTypeGroup = mimeType.startsWith("image/")
    ? MimeTypeGroup.image
    : mimeType.startsWith("video/")
      ? MimeTypeGroup.video
      : mimeType.startsWith("audio/")
        ? MimeTypeGroup.audio
        : MimeTypeGroup.other;
  return {
    mimeTypeEnding,
    mimeTypeGroup,
    mimeType,
    renderInPDF: /^(jpe?g|png)$/.test(mimeTypeEnding),
  };
}

async function renderAttachment(
  fileName: string,
  attachmentData?: Uint8Array,
): Promise<Attachment> {
  // if the attachmentData is null (because we were not able to find the file)
  // we set the mimetype to the same format as an unknown file
  const mimeTypeData: MimeTypeData = attachmentData
    ? getAttachmentMimeType(fileName)
    : {
        mimeTypeGroup: MimeTypeGroup.other,
        mimeTypeEnding: fileName.split(".").pop() || "",
        mimeType: MimeTypeGroup.other + "/" + fileName.split(".").pop(),
        renderInPDF: false,
      };

  let width, height;
  if (mimeTypeData.mimeTypeGroup === MimeTypeGroup.image && attachmentData) {
    // some WhatsApp exports carry odd endings (e.g. `.jpe`) — always hand the
    // decoder a real image mime so createImageBitmap can sniff the container
    const blob = new Blob([attachmentData], {
      type: mimeTypeData.mimeTypeEnding === "png" ? "image/png" : "image/jpeg",
    });

    // Decode failures (corrupt/heic/etc.) must not take down the whole PDF run:
    // fall back to renderInPDF=false so the message still renders as text.
    try {
      const bitmap = await createImageBitmap(blob);
      ((width = bitmap.width), (height = bitmap.height));
    } catch (error) {
      console.error("Attachment image decode failed for", fileName, error);
      mimeTypeData.renderInPDF = false;
    }
  }

  return {
    mimeTypeData,
    src: attachmentData,
    fileName: fileName,
    width,
    height,
  };
}

// raw bytes of an attachment, or undefined when the file is not part of the upload
export async function getAttachmentBytes(
  fileName: string,
  attachments: AttachmentSource[],
): Promise<Uint8Array | undefined> {
  // The archive can contain a folder prefix; match the basename exactly.
  const data =
    attachments.find((file) => file.name === fileName) ??
    attachments.find((file) => findsAttachment(fileName, [file.name]));
  if (!data) return undefined;

  // `async` reads both deflated and stored entries through JSZip's own
  // decompressor, rather than a hand-rolled pako inflate over its private
  // `_data.compressedContent` — which threw "invalid block type" on media
  // WhatsApp stores uncompressed, and "invalid distance too far back" on
  // some iOS-generated zips even after that case was special-cased.
  return data.zipEntry
    ? await data.zipEntry.async("uint8array")
    : data.decompressedData;
}

// gets attachment mimeType, src, and filename from attachments
export async function getAttachment(
  fileName: string,
  attachments: AttachmentSource[],
): Promise<Attachment> {
  // sometimes we can not find the attachment, renderAttachment handles that
  return renderAttachment(
    fileName,
    await getAttachmentBytes(fileName, attachments),
  );
}
