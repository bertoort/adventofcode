import { readFileSync } from "node:fs";

function setup(path: string): string[] {
  return readFileSync(path, "utf8").trimEnd().split("\n");
}

const isTree = (point: string) => point === "#";

const checkSquaresFromPoint = (
  grid: string[],
  y: number,
  x: number,
): number => {
  let squares = 0;
  const row = grid[y].split("");
  // check after the top left tree
  row.slice(x + 1).forEach((point, index) => {
    // if tree, we have top left and top right, check bottoms
    if (
      isTree(point) &&
      // check row exists
      grid[y + index + 1] &&
      // check bottom left
      isTree(grid[y + index + 1][x]) &&
      // check bottom right
      isTree(grid[y + index + 1][x + index + 1])
    ) {
      squares++;
    }
  });
  return squares;
};

const checkRotatedSquaresFromPoint = (
  grid: string[],
  y: number,
  x: number,
): number => {
  let squares = 0;
  // start after point row, don't check the last
  const rows = grid.slice(y + 1, grid.length - 1);
  rows.forEach((row, rowIndex) => {
    // check after the top left tree
    row
      .split("")
      // don't check vertical trees (that wouldn't be rotated)
      .slice(x + 1)
      .forEach((point, index) => {
        // if tree, we have top left and top right, check rotated bottoms
        if (
          isTree(point) &&
          // check bottom right
          // check row exists (as many times x moved from current row (rowIndex))
          grid[y + rowIndex + index + 2] &&
          // for x, subtract from the current x (x + index + 1), how many tiems it went y (rowIndex)
          isTree(
            grid[y + rowIndex + index + 2][x + index + 1 - rowIndex - 1],
          ) &&
          // check bottom left
          grid[y + index + 1] &&
          isTree(grid[y + index + 1][x - rowIndex - 1])
        ) {
          squares++;
        }
      });
  });
  return squares;
};

export function solution(path: string): number {
  const input = setup(path);
  let total = 0;
  input.forEach((row, y) => {
    // find top left corner, ignore bottom row
    if (y === input.length - 1) return;
    row.split("").forEach((point, x) => {
      // ignore far right point
      if (isTree(point) && x !== row.length - 1) {
        // check right to find horizontal match
        const squares = checkSquaresFromPoint(input, y, x);
        total += squares;
      }
    });
  });
  return total;
}

export function solution2(path: string): number {
  const input = setup(path);
  let total = 0;
  input.forEach((row, y) => {
    // find top left corner, ignore bottom row
    if (y === input.length - 1) return;
    row.split("").forEach((point, x) => {
      // ignore far right point
      if (isTree(point) && x !== row.length - 1) {
        // check right to find horizontal match
        const squares = checkSquaresFromPoint(input, y, x);
        const rotatedquares = checkRotatedSquaresFromPoint(input, y, x);
        total += squares + rotatedquares;
      }
    });
  });
  return total;
}
