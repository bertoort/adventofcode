import { readFileSync } from "node:fs";

function setup(path: string): string[] {
  return readFileSync(path, "utf8").trimEnd().split("\n");
}

export function solution(path: string): number {
  const input = setup(path);
  console.log(input);
  return 0;
}

export function solution2(path: string): number {
  const input = setup(path);
  console.log(input);
  return 0;
}
