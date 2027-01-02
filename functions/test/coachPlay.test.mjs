// Run with `npm run build && npm test` in functions/.
//
// The coach function itself, for "Play it through" (Ultra only, on the
// stronger model): who is refused, what is counted, which model is asked.
// Firestore is a Map and OpenAI a stubbed fetch, so nothing leaves this
// process and no project is touched.
import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { parseEnv } from "node:util";

const require = createRequire(import.meta.url);
const envOf = (project) =>
  parseEnv(
    readFileSync(new URL(`../.env.${project}`, import.meta.url), "utf8"),
  );
const PROD = envOf("whatsanalyze-80665");
const DEV = envOf("whatsanalyze-wrapped");

/** Every document by "collection/id"; counts, and own texts, are written. */
const docs = new Map();
/** How storing an own text goes. */
let storing = async () => {};
const snapshot = (path) => ({ data: () => docs.get(path) });
const query = (name, filters = []) => ({
  where: (field, _op, value) => query(name, [...filters, [field, value]]),
  limit: () => query(name, filters),
  get: async () => {
    const found = [...docs]
      .filter(
        ([path, data]) =>
          path.startsWith(`${name}/`) &&
          filters.every(([field, value]) => data[field] === value),
      )
      .map(([path]) => snapshot(path));
    return { empty: !found.length, docs: found };
  },
});
/** What a merge leaves: FieldValue.increment is all that is ever sent. */
const merge = (old = {}, data) => ({
  ...old,
  ...Object.fromEntries(
    Object.entries(data).map(([field, value]) => [
      field,
      typeof value?.operand === "number"
        ? (old[field] ?? 0) + value.operand
        : value,
    ]),
  ),
});
const db = {
  collection: (name) => ({
    ...query(name),
    add: async (data) => {
      await storing();
      docs.set(`${name}/${docs.size}`, data);
    },
    doc: (id) => ({
      id,
      path: `${name}/${id}`,
      get: async () => snapshot(`${name}/${id}`),
    }),
  }),
  runTransaction: (fn) =>
    fn({
      get: async ({ path }) => snapshot(path),
      set: ({ path }, data, options) =>
        docs.set(path, options?.merge ? merge(docs.get(path), data) : data),
    }),
};
const firebase = require.resolve("../lib/firebase");
require.cache[firebase] = {
  id: firebase,
  filename: firebase,
  loaded: true,
  exports: { db },
};
const { coachChatAi, analyzeChatAi } = require("../lib/ai/analyzeChatAi");

/** What OpenAI was asked, and what it answers. */
let asked = [];
let answer = "";
let down = false;
globalThis.fetch = async (url, { body }) => {
  assert.match(String(url), /^https:\/\/api\.openai\.com\//);
  asked.push(JSON.parse(body));
  // 400: the SDK would wait and try a 5xx again.
  if (down) {
    return Response.json({ error: { message: "stub" } }, { status: 400 });
  }
  return Response.json({
    id: "resp_1",
    created_at: 0,
    model: "stub",
    output: [
      {
        type: "message",
        role: "assistant",
        id: "msg_1",
        content: [{ type: "output_text", text: answer, annotations: [] }],
      },
    ],
    usage: { input_tokens: 1, output_tokens: 1 },
  });
};

const day = new Date().toISOString().slice(0, 10);
const login = (plan) => ({
  email: `${plan}@example.test`,
  subscriptionId: `sub_${plan}`,
});
const request = (kind, credentials = {}) => ({
  data: {
    ...credentials,
    language: "en",
    kind,
    cite: true,
    digest: {
      participants: [
        { alias: "Person A", messages: 1 },
        { alias: "Person B", messages: 1 },
      ],
      totalMessages: 2,
      firstDate: "2026-01-01",
      lastDate: "2026-01-01",
      transcript:
        "[m0] 2026-01-01 12:00 Person A: you forgot again\n[m1] 2026-01-01 12:05 Person B: sorry!!",
    },
    history: [{ role: "user", content: "I don't feel like a priority" }],
  },
  rawRequest: { headers: { "x-forwarded-for": "203.0.113.7" } },
});
const coach = (kind, credentials) =>
  coachChatAi.run(request(kind, credentials));
const refused = (code, message) => (error) => {
  assert.equal(error.message, message);
  assert.equal(error.code, code);
  return true;
};
/** Everything counted, without the subscriptions themselves. */
const counted = () =>
  Object.fromEntries(
    [...docs]
      .filter(([path]) => !path.startsWith("subscriptions/"))
      .map(([path, data]) => [path, data.count]),
  );

beforeEach(() => {
  Object.assign(process.env, PROD, { AI_API_KEY: "stub" });
  asked = [];
  down = false;
  storing = async () => {};
  answer = "They will probably say sorry [m1], but I can't know [m9].";
  docs.clear();
  for (const plan of ["pro", "ultra"]) {
    docs.set(`subscriptions/${plan}`, {
      ...login(plan),
      plan,
      expiresAt: { toDate: () => new Date(Date.now() + 86_400_000) },
    });
  }
});

test("without Ultra a play-through is refused before anything is counted or asked", async () => {
  for (const credentials of [undefined, login("pro")]) {
    await assert.rejects(
      coach("play", credentials),
      refused("permission-denied", "ultra_only"),
    );
  }
  assert.deepEqual(counted(), {});
  assert.deepEqual(asked, []);
});

test("Ultra gets it from the stronger model, counted on its own and as a coach turn", async () => {
  const reply = await coach("play", login("ultra"));
  assert.deepEqual(
    asked.map((body) => body.model),
    [PROD.AI_ULTRA_MODEL.split(":")[1]],
  );
  // Cited like a question's answer: the ID that was never sent is gone.
  assert.equal(
    reply.reply,
    "They will probably say sorry [m1], but I can't know.",
  );
  assert.deepEqual(reply.cited, ["m1"]);
  assert.equal(reply.playsLeft, Number(PROD.AI_ULTRA_PLAY_PER_DAY) - 1);
  assert.equal(reply.remaining, Number(PROD.AI_ULTRA_DAILY_LIMIT) - 1);
  assert.deepEqual(counted(), {
    "aiUltraPlayUsage/sub_ultra": 1,
    "aiUsageGlobal/ultraPlay": 1,
    "aiUsage/sub_ultra": 1,
    "aiUsageGlobal/total": 1,
  });
});

test("the subscriber's play-throughs used up: told so, no weaker model, nothing more counted", async () => {
  process.env.AI_ULTRA_PLAY_PER_DAY = "2";
  await coach("play", login("ultra"));
  assert.equal((await coach("play", login("ultra"))).playsLeft, 0);
  const before = counted();
  await assert.rejects(
    coach("play", login("ultra")),
    refused("resource-exhausted", "play_daily_limit"),
  );
  assert.deepEqual(counted(), before);
  assert.equal(asked.length, 2);
  // The other kinds go on, on their own model.
  await coach("ask", login("ultra"));
  assert.equal(asked.at(-1).model, PROD.AI_MODEL.split(":")[1]);
  // Tomorrow it starts again.
  docs.set("aiUltraPlayUsage/sub_ultra", { day: "2026-01-01", count: 2 });
  assert.equal((await coach("play", login("ultra"))).playsLeft, 1);
});

test("everyone's play-throughs used up, or set to 0: told so, nothing counted", async () => {
  const everyone = { day, count: Number(PROD.AI_ULTRA_PLAY_DAILY_LIMIT) };
  docs.set("aiUsageGlobal/ultraPlay", everyone);
  await assert.rejects(
    coach("play", login("ultra")),
    refused("resource-exhausted", "play_cap"),
  );
  assert.deepEqual(counted(), { "aiUsageGlobal/ultraPlay": everyone.count });

  docs.delete("aiUsageGlobal/ultraPlay");
  process.env.AI_ULTRA_PLAY_DAILY_LIMIT = "0";
  await assert.rejects(
    coach("play", login("ultra")),
    refused("resource-exhausted", "play_cap"),
  );
  assert.deepEqual(counted(), {});
  assert.deepEqual(asked, []);
});

test("an empty answer is an error, not an empty bubble, and the play-through still counts", async () => {
  answer = " ";
  await assert.rejects(
    coach("play", login("ultra")),
    refused("internal", "analysis_failed"),
  );
  // The day's allowance is given back, as for every coach turn that failed.
  assert.deepEqual(counted(), {
    "aiUltraPlayUsage/sub_ultra": 1,
    "aiUsageGlobal/ultraPlay": 1,
    "aiUsage/sub_ultra": 0,
    "aiUsageGlobal/total": 1,
  });
});

test("the model fails: the play-through is given back, and it isn't asked of the weaker one", async () => {
  await coach("play", login("ultra"));
  down = true;
  await assert.rejects(
    coach("play", login("ultra")),
    refused("internal", "analysis_failed"),
  );
  // Only the first one is counted; the cap on what a day may cost has both.
  assert.deepEqual(counted(), {
    "aiUltraPlayUsage/sub_ultra": 1,
    "aiUsageGlobal/ultraPlay": 1,
    "aiUsage/sub_ultra": 1,
    "aiUsageGlobal/total": 2,
  });
  assert.deepEqual(
    new Set(asked.map((body) => body.model)),
    new Set([PROD.AI_ULTRA_MODEL.split(":")[1]]),
  );
});

test("the other kinds are as before: model, counts and what comes back", async () => {
  for (const plan of ["pro", "ultra"]) {
    const limit = Number(
      plan === "ultra" ? PROD.AI_ULTRA_DAILY_LIMIT : PROD.AI_DAILY_LIMIT,
    );
    assert.deepEqual(await coach("ask", login(plan)), {
      reply: "They will probably say sorry [m1], but I can't know.",
      cited: ["m1"],
      remaining: limit - 1,
      limit,
      free: false,
    });
  }
  const free = await coach("reply");
  assert.equal(free.free, true);
  assert.equal("playsLeft" in free, false);
  assert.equal((await coach("paste")).free, true);
  assert.deepEqual(
    new Set(asked.map((body) => body.model)),
    new Set([PROD.AI_MODEL.split(":")[1]]),
  );
  assert.ok(asked.every((body) => body.max_output_tokens === 4_000));
  assert.ok(
    !Object.keys(counted()).some((path) => /ultra(Model|Play)/i.test(path)),
  );
});

test("reports and play-throughs don't use up each other's stronger model", async () => {
  process.env.AI_ULTRA_PLAY_PER_DAY = "1";
  process.env.AI_ULTRA_MODEL_PER_DAY = "1";
  await coach("play", login("ultra"));
  // The stub is no report, so it fails after the model was asked, and its use
  // is given back: which model is what counts here.
  const report = () =>
    assert.rejects(analyzeChatAi.run(request("ask", login("ultra"))));
  await report();
  assert.equal(counted()["aiUltraModelUsage/sub_ultra"], 0);
  assert.equal(counted()["aiUltraPlayUsage/sub_ultra"], 1);
  // Over the reports' own cap.
  docs.set("aiUltraModelUsage/sub_ultra", { day, count: 1 });
  await report();
  const strong = PROD.AI_ULTRA_MODEL.split(":")[1];
  const usual = PROD.AI_MODEL.split(":")[1];
  assert.deepEqual(
    asked.map((body) => body.model),
    [strong, strong, usual],
  );
  assert.equal(counted()["aiUltraModelUsage/sub_ultra"], 1);
  assert.equal(counted()["aiUltraPlayUsage/sub_ultra"], 1);
});

test("an own question is stored without who asked, a ready-made one is not", async () => {
  answer = JSON.stringify({
    answer: "They wait for you.",
    answerShort: "",
    answerWhy: [],
    summary: "",
    vibe: "",
    timeline: { periods: [], moments: [] },
    captions: { mood: "", balance: "" },
    topics: [],
    people: [],
    dynamics: [],
    highlights: [],
    highlightCites: [],
    nextSteps: { try: "", ask: "", watch: "", watchBadge: "none" },
  });
  const read = async (ask, credentials) => {
    const { data, rawRequest } = request("ask", credentials);
    const result = await analyzeChatAi.run({
      data: { ...data, language: "de", ask },
      rawRequest,
    });
    assert.equal(result.insights.answer, "They wait for you.");
  };
  const stored = () =>
    [...docs]
      .filter(([path]) => path.startsWith("ownTexts/"))
      .map(([, data]) => data);
  const question = "Why does Person B go quiet?";

  await read({ question, own: null }, login("pro"));
  // Our testers' questions aren't what customers want to know.
  const tester = { email: "t@example.test", subscriptionId: "tester-1" };
  docs.set("subscriptions/tester-1", {
    ...docs.get("subscriptions/pro"),
    ...tester,
  });
  await read({ question, own: true }, tester);
  assert.deepEqual(stored(), []);

  await read({ question, own: true, background: "We broke up" }, login("pro"));
  const [{ writtenAt, expireAt, ...rest }] = stored();
  assert.deepEqual(rest, { kind: "question", text: question, language: "de" });
  assert.ok(Date.now() - writtenAt < 10_000);
  assert.equal(expireAt - writtenAt, 90 * 86_400_000);

  // Storing fails or hangs: the answer comes all the same.
  for (storing of [
    () => Promise.reject(new Error("stub")),
    () => new Promise(() => {}),
  ]) {
    await read({ question, own: true }, login("pro"));
  }
  assert.equal(stored().length, 1);
});

test("both projects set the caps: a deploy stops to ask for a missing one", () => {
  for (const env of [PROD, DEV]) {
    for (const cap of ["AI_ULTRA_PLAY_PER_DAY", "AI_ULTRA_PLAY_DAILY_LIMIT"]) {
      assert.ok(Number.isInteger(Number(env[cap])) && env[cap] !== "", cap);
    }
    // One subscriber can't use up everyone's.
    assert.ok(
      Number(env.AI_ULTRA_PLAY_PER_DAY) < Number(env.AI_ULTRA_PLAY_DAILY_LIMIT),
    );
  }
});
