import { readFileSync } from "node:fs";

function setup(path: string): string[] {
  return readFileSync(path, "utf8").trimEnd().split("\n");
}

const unknown = "?";

type Letters = Set<String>;
const countUniqueLetters = (barcode: string): Letters => {
  return barcode.split("").reduce((letters, letter) => {
    if (letter === unknown) return letters;
    letters.add(letter);
    return letters;
  }, new Set() as Letters);
};

const testPattern = (barcode: string, pattern: string): boolean => {
  const times = Math.abs(barcode.length / pattern.length);
  for (let i = 1; i <= times; i++) {
    const start = pattern.length * i;
    const test = barcode.slice(start, start + pattern.length);
    const match = test
      .split("")
      .every((char, i) => char === unknown || char === pattern[i]);
    if (!match) {
      return false;
    }
  }
  return true;
};

type Attempts = Record<string, boolean>;
// Depth first search approach
const findPossiblePattern = (
  pattern: string,
  letters: Letters,
  attempts: Attempts,
): { pattern: string; reachedMax: boolean } => {
  const index = pattern.indexOf(unknown);
  if (index === -1) {
    if (!attempts[pattern]) {
      attempts[pattern] = true;
      return { pattern, reachedMax: false };
    }
    return { pattern, reachedMax: true };
  }
  const orderedLetters = Array.from(letters);
  for (const letter of orderedLetters) {
    const newPattern =
      pattern.slice(0, index) + letter + pattern.slice(index + 1);
    const result = findPossiblePattern(newPattern, letters, attempts);
    if (result.pattern && !result.reachedMax) {
      return result;
    }
  }
  return {
    pattern: "",
    reachedMax: true,
  };
};

const findPattern = (
  barcode: string,
  letters: Letters,
  count: number,
): string => {
  if (count > barcode.length) {
    return "";
  }
  let limit = false;
  const attempts = {} as Attempts;
  while (!limit) {
    const startPattern = barcode.slice(0, count);
    const { pattern, reachedMax } = findPossiblePattern(
      startPattern,
      letters,
      attempts,
    );
    if (pattern.length > count || reachedMax) {
      limit = true;
      break;
    }
    // grow pattern length and repeat
    const success = testPattern(barcode, pattern);
    if (success) {
      return pattern;
    }
  }
  return findPattern(barcode, letters, count + 1);
};

const findMin = (barcode: string, letters: Letters): number => {
  const size = letters.size;
  const pattern = findPattern(barcode, letters, size);
  return pattern.length;
};

export function solution(path: string): number {
  const input = setup(path);
  return input.reduce((total, barcode) => {
    const uniqueLetters = countUniqueLetters(barcode);
    const size = uniqueLetters.size;
    if (size === 0 || size === 1) {
      return total + 1;
    }
    const min = findMin(barcode, uniqueLetters);
    return total + min;
  }, 0);
}

export function solution2(path: string): number {
  const input = setup(path);
  const barcode = input.join("\n").replace(/(\r\n|\n|\r)/gm, "");
  const uniqueLetters = countUniqueLetters(barcode);
  return findMin(barcode, uniqueLetters);
}
