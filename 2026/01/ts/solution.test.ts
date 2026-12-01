import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { solution, solution2 } from "./solution.ts";

const input = join(import.meta.dirname, "../input.txt");
const testInput = join(import.meta.dirname, "../test-input.txt");

test("part one example", () => {
  assert.equal(solution(testInput), 186276);
});

test("part one", () => {
  console.log("part one solution:", solution(input));
});

test("part two example", () => {
  assert.equal(solution2(testInput), 193050);
});

test("part two", () => {
  console.log("part two solution:", solution2(input));
});
