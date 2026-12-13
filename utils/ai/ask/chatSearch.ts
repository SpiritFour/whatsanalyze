import SearchWorker from "./search.worker.js?worker";

/** buildDigest's `messages`: time, placeholder, anonymized text. */
export interface SearchMessage {
  t: number;
  a: string;
  x: string;
}

/** What one question gets (search.js askChat). */
export interface AskResult {
  /** "whole": the chat fits the budget, so all of it is sent. */
  scope: "global" | "specific" | "whole";
  /** Why it is specific: "date", "asks", "named". */
  why: string[];
  /** Lines picked for this question, "" for none. */
  excerpts: string;
  /** Their message indices. */
  ids: number[];
  /** How much the cloud reads with it, sample included. */
  read: { messages: number; conversations: number };
}

/**
 * The page's handle on the search worker (search.worker.js): one per chat,
 * loaded as soon as the coach is on screen so the index is ready by the
 * first question. Where a worker can't start, or dies, the same code runs
 * on the main thread; a question that takes too long goes without excerpts
 * (the even sample, as before) rather than keep the reader waiting.
 */
export interface ChatSearch {
  ask(_question: string, _maxChars: number): Promise<AskResult>;
  dispose(): void;
}

/** Longer than this and the question goes with the sample only. */
const ASK_TIMEOUT_MS = 8_000;

/** What a question gets when the search can't say: the sample, as before. */
export const GLOBAL_ONLY = (
  read: AskResult["read"],
  scope: AskResult["scope"] = "global",
): AskResult => ({ scope, why: [], excerpts: "", ids: [], read });

export function createChatSearch(
  messages: SearchMessage[],
  sample: number[],
  /** What the sample alone reads, for a question that times out. */
  sampleRead: AskResult["read"],
): ChatSearch {
  let worker: Worker | null = null;
  let next = 0;
  const pending = new Map<
    number,
    { resolve: (_value: any) => void; reject: (_error: Error) => void }
  >();
  let mainThread: Promise<{ module: any; chat: any }> | null = null;
  const onMainThread = () =>
    (mainThread ??= import("./search.js").then((module) => ({
      module,
      chat: module.prepareChat(messages, sample),
    })));

  const fail = (error: Error) => {
    for (const { reject } of pending.values()) reject(error);
    pending.clear();
    worker?.terminate();
    worker = null;
  };
  const call = <T>(type: string, payload: object) =>
    new Promise<T>((resolve, reject) => {
      if (!worker) return reject(new Error("no_worker"));
      const id = next++;
      pending.set(id, { resolve, reject });
      worker.postMessage({ id, type, ...payload });
    });

  let ready: Promise<unknown> | null = null;
  try {
    worker = new SearchWorker();
    worker.onmessage = ({ data }) => {
      const waiting = pending.get(data.id);
      if (!waiting) return;
      pending.delete(data.id);
      if (data.ok) waiting.resolve(data.result);
      else waiting.reject(new Error(data.error));
    };
    worker.onerror = () => fail(new Error("worker_failed"));
    ready = call("load", { messages, sample });
    // A failed load is handled where it's awaited.
    ready.catch(() => {});
  } catch {
    worker = null;
  }

  async function ask(question: string, maxChars: number): Promise<AskResult> {
    const answer = (async () => {
      if (worker && ready) {
        try {
          await ready;
          return await call<AskResult>("ask", { question, maxChars });
        } catch {
          fail(new Error("worker_failed"));
        }
      }
      const { module, chat } = await onMainThread();
      return module.askChat(chat, question, maxChars) as AskResult;
    })();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<AskResult>((resolve) => {
      timer = setTimeout(
        () => resolve(GLOBAL_ONLY(sampleRead)),
        ASK_TIMEOUT_MS,
      );
    });
    try {
      return await Promise.race([answer, late]);
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    ask,
    dispose: () => fail(new Error("disposed")),
  };
}
