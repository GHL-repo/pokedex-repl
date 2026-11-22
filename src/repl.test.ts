import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "  charmander  bulbasaur  ",
    expected: ["charmander", "bulbasaur"],
  },
  {
    input: "Squirtle    Psyduck     Snorlax",
    expected: ["squirtle", "psyduck", "snorlax"],
  },
  {
    input: "  MEWTWO   mew  ",
    expected: ["mewtwo", "mew"],
  },
  {
    input: "Gengar",
    expected: ["gengar"],
  },
  {
    input: "   ",
    expected: [],
  },
  {
    input: "",
    expected: [],
  },
  {
    input: "  Mr. Mime  Farfetch'd  ",
    expected: ["mr.", "mime", "farfetch'd"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    // The `expect` and `toHaveLength` functions are from vitest
    // they will fail the test if the condition is not met
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      // likewise, the `toBe` function will fail the test if the values are not equal
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
