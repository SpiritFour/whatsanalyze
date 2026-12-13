import { isContextOverflow } from "./localErrors";
import { createWorkerRunner } from "./localWorker";

function makeFakeWorker() {
  return {
    onmessage: null,
    onerror: null,
    posted: [],
    terminated: false,
    postMessage(payload) {
      this.posted.push(payload);
    },
    terminate() {
      this.terminated = true;
    },
  };
}

describe("createWorkerRunner", () => {
  it("reuses one worker across successful calls and forwards progress and retries", async () => {
    const workers = [];
    const runner = createWorkerRunner(() => {
      const w = makeFakeWorker();
      workers.push(w);
      return w;
    }, isContextOverflow);

    const progress = [];
    const retries = [];
    const first = runner.run(
      "model-a",
      { messages: [] },
      {
        onProgress: (p, elapsed, text) => progress.push([p, elapsed, text]),
        onRetry: (attempt) => retries.push(attempt),
        onReady: () => progress.push("ready"),
      },
    );
    workers[0].onmessage({
      data: {
        type: "progress",
        progress: 0.5,
        elapsed: 2,
        text: "Fetching param cache[11/22]",
      },
    });
    workers[0].onmessage({ data: { type: "retry", attempt: 1 } });
    workers[0].onmessage({ data: { type: "ready" } });
    workers[0].onmessage({
      data: { type: "done", content: "ok", finish: "stop" },
    });
    await expect(first).resolves.toEqual({ content: "ok", finish: "stop" });
    expect(progress).toEqual([
      [0.5, 2, "Fetching param cache[11/22]"],
      "ready",
    ]);
    expect(retries).toEqual([1]);

    const second = runner.run("model-a", { messages: [] });
    workers[0].onmessage({
      data: { type: "done", content: "ok-2", finish: "stop" },
    });
    await expect(second).resolves.toEqual({ content: "ok-2", finish: "stop" });

    expect(workers).toHaveLength(1);
    expect(workers[0].terminated).toBe(false);
  });

  it("terminates the worker after a non-overflow error so retries start fresh", async () => {
    const workers = [];
    const runner = createWorkerRunner(() => {
      const w = makeFakeWorker();
      workers.push(w);
      return w;
    }, isContextOverflow);

    const failed = runner.run("model-2b", { messages: [] });
    workers[0].onmessage({
      data: {
        type: "error",
        message:
          "Cannot pass deleted object as a pointer of type GrammarMatcher",
      },
    });
    await expect(failed).rejects.toThrow("GrammarMatcher");
    expect(workers[0].terminated).toBe(true);

    const retried = runner.run("model-1b", { messages: [] });
    expect(workers).toHaveLength(2);
    expect(workers[1].terminated).toBe(false);
    workers[1].onmessage({
      data: { type: "done", content: "recovered", finish: "stop" },
    });
    await expect(retried).resolves.toEqual({
      content: "recovered",
      finish: "stop",
    });
  });

  it("says when the worker deleted a broken cached model", async () => {
    const workers = [];
    const runner = createWorkerRunner(() => {
      const w = makeFakeWorker();
      workers.push(w);
      return w;
    }, isContextOverflow);

    const failed = runner.run("model-a", { messages: [] });
    workers[0].onmessage({
      data: {
        type: "error",
        message:
          "Tensor-cache record range [0, 4194304) exceeds shard size 1048576",
        cacheCleared: true,
      },
    });
    await expect(failed).rejects.toMatchObject({ cacheCleared: true });
    expect(workers[0].terminated).toBe(true);
  });

  it("keeps the worker alive after a context-window overflow", async () => {
    const workers = [];
    const runner = createWorkerRunner(() => {
      const w = makeFakeWorker();
      workers.push(w);
      return w;
    }, isContextOverflow);

    const overflow = runner.run("model-a", { messages: [] });
    workers[0].onmessage({
      data: {
        type: "error",
        message:
          "Prompt tokens exceed context window size: number of prompt tokens: 4404; context window size: 4096",
      },
    });
    await expect(overflow).rejects.toThrow("exceed context window");
    expect(workers[0].terminated).toBe(false);

    const shortened = runner.run("model-a", { messages: [] });
    expect(workers).toHaveLength(1);
    workers[0].onmessage({
      data: { type: "done", content: "fits", finish: "stop" },
    });
    await expect(shortened).resolves.toEqual({
      content: "fits",
      finish: "stop",
    });
  });

  it("terminates the worker on an unhandled worker error", async () => {
    const workers = [];
    const runner = createWorkerRunner(() => {
      const w = makeFakeWorker();
      workers.push(w);
      return w;
    }, isContextOverflow);

    const crashed = runner.run("model-a", { messages: [] });
    workers[0].onerror({ message: "Script error." });
    await expect(crashed).rejects.toThrow("Script error.");
    expect(workers[0].terminated).toBe(true);

    const next = runner.run("model-a", { messages: [] });
    expect(workers).toHaveLength(2);
    workers[1].onmessage({
      data: { type: "done", content: "fresh", finish: "stop" },
    });
    await expect(next).resolves.toEqual({ content: "fresh", finish: "stop" });
  });

  it("terminates the worker and rejects in-flight work on stop()", async () => {
    const workers = [];
    const runner = createWorkerRunner(() => {
      const w = makeFakeWorker();
      workers.push(w);
      return w;
    }, isContextOverflow);

    const pending = runner.run("model-a", { messages: [] });
    runner.stop();
    await expect(pending).rejects.toThrow("stopped");
    expect(workers[0].terminated).toBe(true);
  });
});
