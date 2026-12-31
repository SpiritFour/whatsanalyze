import { createInterface } from "node:readline/promises";

const [project, days = "3", validDays = "7"] = process.argv.slice(2);
if (
  !["whatsanalyze-wrapped", "whatsanalyze-80665"].includes(project) ||
  !process.stdin.isTTY ||
  !process.stdout.isTTY ||
  process.env.FIRESTORE_EMULATOR_HOST
) {
  throw new Error(
    "Run interactively with the Firebase project id, trial days and optional redemption days",
  );
}
process.env.GCLOUD_PROJECT = project;
const { issueInvite } = await import("../lib/trial/access.js");
const { emailSchema } = await import("../lib/app/unlock.js");
const terminal = createInterface({
  input: process.stdin,
  output: process.stdout,
});
try {
  const email = emailSchema.safeParse(
    await terminal.question("Recipient email: "),
  );
  if (!email.success) throw new Error("Invalid email");
  const { code, expireAt } = await issueInvite(
    email.data,
    Number(days),
    Number(validDays),
  );
  console.log(
    "Private code for %s days on %s, redeem before %s",
    days,
    project,
    expireAt.toISOString(),
  );
  console.log(code);
} finally {
  terminal.close();
}
