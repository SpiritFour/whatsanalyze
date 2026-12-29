import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { renameSync, rmSync, writeFileSync } from "node:fs";

// Firebase falls back to Secret Manager for missing or empty entries.
function required(name) {
  const value = process.env[name];
  if (!value?.trim()) {
    throw new Error(
      `Missing ${name}. Load the shared dev secrets with direnv allow.`,
    );
  }
  return value;
}

const secrets = { STRIPE_SECRET_KEY: required("STRIPE_API_KEY") };
if (!/^[sr]k_test_\S+$/.test(secrets.STRIPE_SECRET_KEY)) {
  throw new Error("The functions emulator needs a Stripe test key.");
}
for (const name of [
  "AI_API_KEY",
  "PAYPAL_SECRET",
  "GA_API_SECRET",
  "APPSTORE_PRIVATE_KEY",
  "APP_ENTITLEMENT_SECRET",
  "SMTP_PASSWORD",
]) {
  secrets[name] = required(name);
}

// The CLI reads STRIPE_API_KEY from the environment. Keep it out of argv.
const listen = spawnSync("stripe", ["listen", "--print-secret"], {
  encoding: "utf8",
});
if (listen.status !== 0 || !/^whsec_\S+$/.test(listen.stdout.trim())) {
  throw new Error("Could not get the webhook secret from stripe listen.");
}
secrets.STRIPE_WEBHOOK_SECRET = listen.stdout.trim();

// Firebase's dotenv parser needs quotes around multiline keys and passwords
// containing '#'. Replace only a complete file, even if the old one was 0644.
const data = Object.entries(secrets)
  .map(([name, value]) => `${name}=${JSON.stringify(value)}\n`)
  .join("");
const temporary = `functions/.secret.${randomUUID()}.local`;
try {
  writeFileSync(temporary, data, { mode: 0o600, flag: "wx" });
  renameSync(temporary, "functions/.secret.local");
} finally {
  rmSync(temporary, { force: true });
}
