import { readFileSync } from "node:fs";

function setup(path: string): string[] {
  return readFileSync(path, "utf8").trimEnd().split("\n");
}

type Entry = Record<string, number>;
const sortIds = (ids: Entry, desc?: boolean) => {
  return Object.entries(ids)
    .sort((a, b) => (desc ? a[1] - b[1] : b[1] - a[1]))
    .map((k) => parseInt(k[0]));
};

export function solution(path: string): number {
  const input = setup(path);
  const ids = input.reduce((acc, current) => {
    acc[current] = (acc[current] ?? 0) + 1;
    return acc;
  }, {} as Entry);
  const sortedIds = sortIds(ids);
  return sortedIds.slice(0, 3).reduce((a: number, b: number) => a * b, 1);
}

export function solution2(path: string): number {
  const input = setup(path);
  const ids = input.reduce((acc, current) => {
    acc[current] = (acc[current] ?? 0) + 1;
    return acc;
  }, {} as Entry);
  const sortedIds = sortIds(ids, true);
  return sortedIds.slice(0, 3).reduce((a: number, b: number) => a * b, 1);
}
