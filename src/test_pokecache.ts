import { describe, it } from "node:test";
import assert from "node:assert";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  it("adds and retrieves an entry", () => {
    const cache = new Cache();

    cache.add<number>("pikachu", 25);

    assert.strictEqual(cache.get<number>("pikachu"), 25);
  });

  it("returns undefined for a missing key", () => {
    const cache = new Cache();

    assert.strictEqual(cache.get<number>("missing"), undefined);
  });

  it("replaces an existing value", () => {
    const cache = new Cache();

    cache.add<number>("pikachu", 25);
    cache.add<number>("pikachu", 50);

    assert.strictEqual(cache.get<number>("pikachu"), 50);
  });

  it("keeps different keys separate", () => {
    const cache = new Cache();

    cache.add<number>("pikachu", 25);
    cache.add<number>("charmander", 4);

    assert.strictEqual(cache.get<number>("pikachu"), 25);
    assert.strictEqual(cache.get<number>("charmander"), 4);
  });
});
