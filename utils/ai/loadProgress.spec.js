import { loadTracker } from "./loadProgress";

/** What WebLLM 0.2.89 reports, pass by pass (tvmjs fetchTensorCache). */
const fetching = (i, n) =>
  `Fetching param cache[${i}/${n}]: ${i * 32}MB fetched. ${Math.floor((i * 100) / n)}% completed, ${i * 3} secs elapsed. It can take a while when we first visit this page to populate the cache. Later refreshes will become faster.`;
const loading = (i, n) =>
  `Loading model from cache[${i}/${n}]: ${i * 32}MB loaded. ${Math.floor((i * 100) / n)}% completed, ${i} secs elapsed.`;

const clock = () => {
  let ms = 0;
  return { now: () => ms, advance: (s) => (ms += s * 1000) };
};

describe("loadTracker", () => {
  it("shows the download once, then prepares on its own clock", () => {
    const time = clock();
    const load = loadTracker(time.now);

    expect(load.update(0, 0, "Start to fetch params")).toBeNull();
    expect(load.update(0.5, 30, fetching(11, 22))).toEqual({
      phase: "download",
      progress: 0.5,
      elapsed: 30,
    });
    time.advance(30);
    // The last shard: straight to preparing, at the start of its bar.
    expect(load.update(1, 60, fetching(22, 22))).toEqual({
      phase: "prepare",
      progress: 0,
      elapsed: 0,
    });
    time.advance(4);
    // The read-back used to show as "Downloading 132 of 705 MB" again.
    expect(load.update(4 / 22, 64, loading(4, 22))).toEqual({
      phase: "prepare",
      progress: 4 / 22,
      elapsed: 4,
    });
    time.advance(10);
    expect(load.update(1, 74, loading(22, 22))).toMatchObject({
      phase: "prepare",
      progress: 1,
    });
    // The shaders count from 0 again: the bar stays where it got to.
    expect(
      load.update(0.1, 75, "Loading GPU shader modules[1/10]: 10% completed"),
    ).toMatchObject({ phase: "prepare", progress: 1 });
    expect(
      load.update(1, 80, "Finish loading on WebGPU - apple"),
    ).toMatchObject({ phase: "prepare", progress: 1, elapsed: 14 });
  });

  it("goes straight to preparing when the model is already cached", () => {
    const load = loadTracker(clock().now);
    expect(load.update(0, 0, "Start to fetch params")).toBeNull();
    expect(load.update(1 / 22, 1, loading(1, 22))).toMatchObject({
      phase: "prepare",
      progress: 1 / 22,
    });
    expect(load.stage).toBe("prepare");
  });

  it("ends the download when progress falls back, whatever the text says", () => {
    const load = loadTracker(clock().now);
    load.update(0.6, 20, "Downloading 60%");
    expect(load.update(0.6, 21, "Downloading 60%")).toMatchObject({
      phase: "download",
    });
    expect(load.update(0.05, 22, "Reading 5%")).toMatchObject({
      phase: "prepare",
      progress: 0.05,
    });
  });

  it("downloads again after a retry", () => {
    const load = loadTracker(clock().now);
    load.update(0.4, 20, fetching(9, 22));
    load.restart();
    expect(load.update(0.4, 1, fetching(9, 22))).toMatchObject({
      phase: "download",
      progress: 0.4,
    });
  });
});
