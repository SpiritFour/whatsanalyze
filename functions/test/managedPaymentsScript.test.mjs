import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(
  new URL("../scripts/check-managed-payments.sh", import.meta.url),
);

test("the test checkout uses the one-time coupon and requires test prices", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "checkout-check-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  writeFileSync(
    join(cwd, "stripe"),
    `#!/bin/sh
echo "$*" >> calls
case "$1" in
  prices) echo "$PRICE" ;;
  coupons) echo "$COUPONS" ;;
  checkout) echo '{"livemode":false,"id":"cs_test_example"}' ;;
  *) exit 1 ;;
esac
`,
    { mode: 0o700 },
  );
  const coupon = { valid: true, currency: "eur", amount_off: 500 };
  const run = (extra) => {
    writeFileSync(join(cwd, "calls"), "");
    const result = spawnSync("bash", [script], {
      cwd,
      encoding: "utf8",
      env: {
        PATH: `${cwd}:${process.env.PATH}`,
        PRICE: '{"livemode":false}',
        COUPONS: JSON.stringify({
          data: [
            { ...coupon, duration: "forever", id: "recurring" },
            { ...coupon, duration: "once", id: "intro" },
          ],
        }),
        ...extra,
      },
    });
    return { ...result, calls: readFileSync(join(cwd, "calls"), "utf8") };
  };

  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.calls, /discounts\[0\]\[coupon\]=intro/);
  assert.doesNotMatch(result.calls, /recurring/);
  assert.equal(result.calls.match(/checkout sessions create/g).length, 3);

  for (const extra of [
    { STRIPE_API_KEY: "wrong-mode" },
    { PRICE: '{"livemode":true}' },
    { PRICE: "Stripe unavailable" },
    { COUPONS: '{"data":[]}' },
  ]) {
    const failed = run(extra);
    assert.equal(failed.status, 1);
    assert.doesNotMatch(failed.calls, /checkout sessions create/);
  }
});
