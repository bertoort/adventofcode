import { readFileSync } from "node:fs";

function setup(path: string): string[] {
  const file = readFileSync(path, "utf8").trimEnd().split("\n");
  return file[0].split("");
}

const waypoint = "roygbv";
// adding one to it's location until finding the next spot
// use modulus to loop back
const findStepsToNextLocation = (current: number, color: string): number => {
  let location = current;
  let found = false;
  let steps = 0;
  while (!found) {
    location++;
    steps++;
    const index = location % waypoint.length;
    if (waypoint[index] === color) {
      found = true;
    }
  }
  return steps;
};

export function solution(path: string): number {
  const input = setup(path);
  // take current location
  let location = 0;
  let distance = 0;
  for (const i in input) {
    const steps = findStepsToNextLocation(location, input[i]);
    distance += steps;
    location += steps % waypoint.length;
  }
  return distance;
}

// we want r in the end since it starts with r so it's the farthest
const waypoint2 = "oygbvr";
export function solution2(path: string): number {
  const input = setup(path);
  const sortedInput = input.sort((a, b) => {
    return waypoint2.indexOf(b) - waypoint2.indexOf(a);
  });
  // take current location
  let location = 0;
  let distance = 0;
  for (const i in sortedInput) {
    const steps = findStepsToNextLocation(location, sortedInput[i]);
    distance += steps;
    location += steps % waypoint.length;
  }
  return distance;
}
