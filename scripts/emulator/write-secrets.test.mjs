import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parseStrict } from "firebase-tools/lib/functions/env.js";

const script = fileURLToPath(new URL("./write-secrets.mjs", import.meta.url));

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), "emulator-secrets-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, "functions"));
  const file = join(cwd, "functions/.secret.local");
  writeFileSync(file, "OLD=value\n", { mode: 0o644 });
  writeFileSync(
    join(cwd, "stripe"),
    '#!/bin/sh\n[ "$*" = "listen --print-secret" ] || exit 1\necho "$REPLY"\nexit "$CODE"\n',
    { mode: 0o700 },
  );
  const secrets = {
    STRIPE_API_KEY: "sk_test_example",
    AI_API_KEY: "example",
    PAYPAL_SECRET: "example",
    GA_API_SECRET: "example",
    APPSTORE_PRIVATE_KEY: "first line\nsecond line\n",
    APP_ENTITLEMENT_SECRET: "example",
    SMTP_PASSWORD: 'contains # and "quotes"',
  };
  const run = (extra = {}) =>
    spawnSync(process.execPath, [script], {
      cwd,
      encoding: "utf8",
      env: {
        PATH: cwd,
        REPLY: "whsec_example",
        CODE: "0",
        ...secrets,
        ...extra,
      },
    });
  return { file, run, secrets };
}

test("the emulator can read every value, including multiline secrets", (t) => {
  const { file, run, secrets } = fixture(t);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(statSync(file).mode & 0o777, 0o600);
  const { STRIPE_API_KEY, ...rest } = secrets;
  assert.deepEqual(parseStrict(readFileSync(file, "utf8")), {
    ...rest,
    STRIPE_SECRET_KEY: STRIPE_API_KEY,
    STRIPE_WEBHOOK_SECRET: "whsec_example",
  });
});

test("failed setup leaves the last working file alone", (t) => {
  const { file, run } = fixture(t);
  for (const extra of [
    { STRIPE_API_KEY: "wrong-mode" },
    { SMTP_PASSWORD: "" },
    { CODE: "1" },
    { REPLY: "" },
    { REPLY: "unexpected output" },
  ]) {
    assert.equal(run(extra).status, 1);
    assert.equal(readFileSync(file, "utf8"), "OLD=value\n");
  }
});
