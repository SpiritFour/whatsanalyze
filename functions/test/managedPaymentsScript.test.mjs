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
const devIds = Object.fromEntries(
  readFileSync(new URL("../.env.whatsanalyze-wrapped", import.meta.url), "utf8")
    .split("\n")
    .filter((line) => /^[A-Z_]+=/.test(line))
    .map((line) => [
      line.slice(0, line.indexOf("=")),
      line.slice(line.indexOf("=") + 1),
    ]),
);

test("the check sells every plan, and only in test mode", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "checkout-check-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  writeFileSync(
    join(cwd, "stripe"),
    `#!/bin/sh
echo "$*" >> calls
case "$1" in
  prices) echo "$PRICE" ;;
  coupons) echo "$COUPON" ;;
  checkout) echo "$SESSION" ;;
  *) exit 1 ;;
esac
`,
    { mode: 0o700 },
  );
  const price = {
    livemode: false,
    active: true,
    currency: "eur",
    tax_behavior: "inclusive",
  };
  const coupon = {
    livemode: false,
    valid: true,
    currency: "eur",
    duration: "once",
  };
  const session = { livemode: false, managed_payments: { enabled: true } };
  const run = (extra) => {
    writeFileSync(join(cwd, "calls"), "");
    const result = spawnSync("bash", [script], {
      cwd,
      encoding: "utf8",
      env: {
        PATH: `${cwd}:${process.env.PATH}`,
        PRICE: JSON.stringify(price),
        COUPON: JSON.stringify(coupon),
        SESSION: JSON.stringify(session),
        ...extra,
      },
    });
    const calls = readFileSync(join(cwd, "calls"), "utf8").split("\n");
    return {
      ...result,
      sessions: calls.filter((call) => call.startsWith("checkout sessions")),
    };
  };

  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stdout, /<- expected/);
  // What the dev project sells, each with the coupon it is sold with.
  const sold = result.sessions.map((call) => [
    call.match(/line_items\[0\]\[price\]=(\S+)/)[1],
    call.match(/discounts\[0\]\[coupon\]=(\S+)/)?.[1],
  ]);
  assert.deepEqual(sold, [
    [devIds.PRO_PRICE_ID, devIds.INTRO_COUPON_ID],
    [devIds.PRO_YEARLY_PRICE_ID, undefined],
    [devIds.ULTRA_PRICE_ID, devIds.ULTRA_INTRO_COUPON_ID],
    [devIds.ULTRA_YEARLY_PRICE_ID, undefined],
    [devIds.ULTRA_PRICE_ID, devIds.ULTRA_UPGRADE_COUPON_ID],
    [devIds.ONE_TIME_PRICE_ID, undefined],
  ]);

  // Another test account's price, and one without a tax setting: a warning.
  const other = run({
    PRO_PRICE_ID: "price_other",
    PRICE: JSON.stringify({ ...price, tax_behavior: "unspecified" }),
  });
  assert.equal(other.status, 0, other.stderr);
  assert.match(other.sessions[0], /price_other/);
  assert.match(other.stdout, /"unspecified" {3}<- expected inclusive/);

  for (const extra of [
    { STRIPE_API_KEY: "wrong-mode" },
    { PRICE: JSON.stringify({ ...price, livemode: true }) },
    { PRICE: "Stripe unavailable" },
    { COUPON: JSON.stringify({ ...coupon, duration: "forever" }) },
    { COUPON: JSON.stringify({ ...coupon, valid: false }) },
  ]) {
    const failed = run(extra);
    assert.equal(failed.status, 1);
    assert.deepEqual(failed.sessions, []);
  }
  // Stripe quietly making a direct sale is a failure too.
  assert.equal(run({ SESSION: '{"livemode":false}' }).status, 1);
});
