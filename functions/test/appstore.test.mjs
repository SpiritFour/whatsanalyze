// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
//
// The App Store Pro check with Apple's own verifier, against a made-up
// certificate chain (fixtures/appstore/make-chain.sh, made fresh in a temp
// folder; needs openssl) that carries the extensions Apple's chain has.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { X509Certificate, createPrivateKey, sign } from "node:crypto";
import { APPLE_ROOT_CA_G3 } from "../src/appstore/appleRoots.ts";
import {
  activeInStatuses,
  checkProTransaction,
  peekEnvironment,
  proFromTransaction,
} from "../src/appstore/transaction.ts";

const BUNDLE = "com.whatsanalyze.app";
const DAY = 24 * 60 * 60 * 1000;

let chain;
before(() => {
  const dir = mkdtempSync(join(tmpdir(), "wa-appstore-"));
  const script = fileURLToPath(
    new URL("./fixtures/appstore/make-chain.sh", import.meta.url),
  );
  try {
    execFileSync("sh", [script, dir], { stdio: ["ignore", "pipe", "pipe"] });
    const read = (name) => readFileSync(join(dir, name));
    chain = {
      root: read("root.pem"),
      otherRoot: read("other-root.pem"),
      x5c: ["leaf.pem", "intermediate.pem", "root.pem"].map((name) =>
        new X509Certificate(read(name)).raw.toString("base64"),
      ),
      leafKey: createPrivateKey(read("leaf.key")),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

const b64url = (value) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

/** A StoreKit-style signed transaction, signed with the test leaf. */
function signedTransaction(overrides = {}, { x5c = chain.x5c } = {}) {
  const now = Date.now();
  const payload = {
    transactionId: "2000000999",
    originalTransactionId: "2000000111",
    bundleId: BUNDLE,
    productId: "com.whatsanalyze.pro.month",
    purchaseDate: now - DAY,
    originalPurchaseDate: now - DAY,
    expiresDate: now + 29 * DAY,
    type: "Auto-Renewable Subscription",
    inAppOwnershipType: "PURCHASED",
    signedDate: now,
    environment: "Sandbox",
    ...overrides,
  };
  const head = `${b64url({ alg: "ES256", x5c })}.${b64url(payload)}`;
  const signature = sign("sha256", Buffer.from(head), {
    key: chain.leafKey,
    dsaEncoding: "ieee-p1363",
  });
  return `${head}.${signature.toString("base64url")}`;
}

const config = (overrides = {}) => ({
  bundleId: BUNDLE,
  rootCertificates: [chain.root],
  allowSandbox: true,
  allowXcode: false,
  onlineChecks: false,
  ...overrides,
});

test("the bundled root is Apple Root CA - G3, by its published fingerprint", () => {
  const cert = new X509Certificate(APPLE_ROOT_CA_G3);
  assert.match(cert.subject, /CN=Apple Root CA - G3/);
  assert.equal(
    cert.fingerprint256,
    "63:34:3A:BF:B8:9A:6A:03:EB:B5:7E:9B:3F:5F:A7:BE:7C:4F:5C:75:6F:30:17:B3:A8:C4:88:C3:65:3E:91:79",
  );
});

test("an active monthly or yearly Pro transaction counts as Pro", async () => {
  for (const productId of [
    "com.whatsanalyze.pro.month",
    "com.whatsanalyze.pro.yearly",
  ]) {
    const check = await checkProTransaction(
      signedTransaction({ productId }),
      config(),
    );
    assert.equal(check.ok, true, JSON.stringify(check));
    assert.equal(check.pro.originalTransactionId, "2000000111");
    assert.equal(check.pro.productId, productId);
    assert.equal(check.pro.environment, "Sandbox");
  }
});

test("a chain to any other root is refused", async () => {
  const check = await checkProTransaction(
    signedTransaction(),
    config({ rootCertificates: [chain.otherRoot] }),
  );
  assert.deepEqual(check, { ok: false, reason: "unverified" });
});

test("Apple's real root doesn't vouch for a made-up chain", async () => {
  const check = await checkProTransaction(
    signedTransaction(),
    config({ rootCertificates: [Buffer.from(APPLE_ROOT_CA_G3)] }),
  );
  assert.deepEqual(check, { ok: false, reason: "unverified" });
});

test("a payload changed after signing is refused", async () => {
  const [head, , signature] = signedTransaction().split(".");
  const forged = b64url({
    ...JSON.parse(Buffer.from(signedTransaction().split(".")[1], "base64url")),
    productId: "com.whatsanalyze.pro.yearly",
    expiresDate: Date.now() + 365 * DAY,
  });
  const check = await checkProTransaction(
    `${head}.${forged}.${signature}`,
    config(),
  );
  assert.deepEqual(check, { ok: false, reason: "unverified" });
});

test("another app's transaction is refused", async () => {
  const check = await checkProTransaction(
    signedTransaction({ bundleId: "com.example.other" }),
    config(),
  );
  assert.deepEqual(check, { ok: false, reason: "wrong_app" });
});

test("a chat PDF purchase is not Pro", async () => {
  const check = await checkProTransaction(
    signedTransaction({
      productId: "com.whatsanalyze.pdf.chat",
      type: "Consumable",
      expiresDate: undefined,
    }),
    config(),
  );
  assert.deepEqual(check, { ok: false, reason: "not_pro" });
});

test("an expired or refunded subscription is not Pro", async () => {
  assert.deepEqual(
    await checkProTransaction(
      signedTransaction({ expiresDate: Date.now() - 1000 }),
      config(),
    ),
    { ok: false, reason: "expired" },
  );
  assert.deepEqual(
    await checkProTransaction(
      signedTransaction({
        revocationDate: Date.now() - 1000,
        revocationReason: 0,
      }),
      config(),
    ),
    { ok: false, reason: "revoked" },
  );
});

test("environments: sandbox on request, Xcode only where allowed, production needs the app's Apple ID", async () => {
  assert.deepEqual(
    await checkProTransaction(
      signedTransaction(),
      config({ allowSandbox: false }),
    ),
    {
      ok: false,
      reason: "environment",
    },
  );
  // Xcode's StoreKit testing isn't signed by Apple: refused unless allowed.
  const xcode = signedTransaction({ environment: "Xcode" }, { x5c: [] });
  assert.deepEqual(await checkProTransaction(xcode, config()), {
    ok: false,
    reason: "environment",
  });
  assert.equal(
    (await checkProTransaction(xcode, config({ allowXcode: true }))).ok,
    true,
  );
  // Production without APPSTORE_APP_APPLE_ID can't be verified.
  assert.deepEqual(
    await checkProTransaction(
      signedTransaction({ environment: "Production" }),
      config(),
    ),
    {
      ok: false,
      reason: "not_configured",
    },
  );
  assert.equal(
    (
      await checkProTransaction(
        signedTransaction({ environment: "Production" }),
        config({ appAppleId: 1234567890 }),
      )
    ).ok,
    true,
  );
});

test("garbage is malformed, never a crash", async () => {
  for (const jws of ["", "abc", "a.b.c", "x".repeat(200)]) {
    const check = await checkProTransaction(jws, config());
    assert.equal(check.ok, false);
  }
  assert.equal(peekEnvironment("a.b.c"), null);
});

test("proFromTransaction wants ids and an expiry", () => {
  const now = new Date();
  assert.deepEqual(
    proFromTransaction(
      {
        productId: "com.whatsanalyze.pro.month",
        expiresDate: now.getTime() + DAY,
      },
      now,
    ),
    { ok: false, reason: "malformed" },
  );
});

test("the Server API's status: active and grace period are Pro, the rest isn't", () => {
  const response = (status) => ({
    data: [
      {
        subscriptionGroupIdentifier: "21000001",
        lastTransactions: [{ originalTransactionId: "1", status }],
      },
    ],
  });
  assert.equal(activeInStatuses(response(1), "1"), true);
  assert.equal(activeInStatuses(response(4), "1"), true);
  for (const status of [2, 3, 5])
    assert.equal(activeInStatuses(response(status), "1"), false);
  assert.equal(activeInStatuses(response(1), "2"), null);
  assert.equal(activeInStatuses({}, "1"), null);
});
