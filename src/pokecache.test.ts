import { describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("retrieves entries of different types from the same cache", () => {
    const cache = new Cache(60_000);
    const page = { results: ["canalave-city-area"] };

    cache.add("page", page);
    cache.add("count", 0);

    expect(cache.get<typeof page>("page")).toEqual(page);
    expect(cache.get<number>("count")).toBe(0);
    cache.stopReapLoop();
  });

  test("returns undefined for a missing key", () => {
    const cache = new Cache(60_000);
    cache.add("present", "value");

    expect(cache.get<string>("missing")).toBeUndefined();
    cache.stopReapLoop();
  });

  test("replaces a value without affecting other keys", () => {
    const cache = new Cache(60_000);
    cache.add("first", "old");
    cache.add("second", "untouched");

    cache.add("first", "new");

    expect(cache.get<string>("first")).toBe("new");
    expect(cache.get<string>("second")).toBe("untouched");
    cache.stopReapLoop();
  });

  test("reaps entries older than the interval", () => {
    vi.useFakeTimers();
    const cache = new Cache(1000);
    cache.add("page", "value");

    vi.advanceTimersByTime(1000);
    expect(cache.get<string>("page")).toBe("value");

    vi.advanceTimersByTime(1000);
    expect(cache.get<string>("page")).toBeUndefined();

    cache.stopReapLoop();
    vi.useRealTimers();
  });
});
