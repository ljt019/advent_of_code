import { runDay } from "../utils.ts";

export function countIdFrequency(partIds: number[]): Map<number, number> {
  const partIdFrequency = new Map<number, number>();

  for (const partId of partIds) {
    partIdFrequency.set(partId, (partIdFrequency.get(partId) ?? 0) + 1);
  }

  return partIdFrequency;
}

export function part1(input: string): string | number {
  const partIds = input.trim().split("\n").map(Number);

  const partIdFrequency = countIdFrequency(partIds);

  let highestSeenCount = [0, 0];
  let secondHighestSeenCount = [0, 0];
  let thirdHighestSeenCount = [0, 0];

  partIdFrequency.forEach((partSeenCount, partId) => {
    if (partSeenCount > highestSeenCount[1]) {
      thirdHighestSeenCount = secondHighestSeenCount;
      secondHighestSeenCount = highestSeenCount;

      highestSeenCount = [partId, partSeenCount];
      return;
    }

    if (partSeenCount > secondHighestSeenCount[1]) {
      thirdHighestSeenCount = secondHighestSeenCount;

      secondHighestSeenCount = [partId, partSeenCount];
      return;
    }

    if (partSeenCount > thirdHighestSeenCount[1]) {
      thirdHighestSeenCount = [partId, partSeenCount];
    }
  });

  return highestSeenCount[0] * secondHighestSeenCount[0] * thirdHighestSeenCount[0];
}

export function part2(input: string): string | number {
  const partIds = input.trim().split("\n").map(Number);

  const partIdFrequency = new Map<number, number>();

  for (const partId of partIds) {
    partIdFrequency.set(partId, (partIdFrequency.get(partId) ?? 0) + 1);
  }

  let lowestSeenCount = [0, Infinity];
  let secondLowestSeenCount = [0, Infinity];
  let thirdLowestSeenCount = [0, Infinity];

  partIdFrequency.forEach((partSeenCount, partId) => {
    if (partSeenCount < lowestSeenCount[1]) {
      thirdLowestSeenCount = secondLowestSeenCount;
      secondLowestSeenCount = lowestSeenCount;

      lowestSeenCount = [partId, partSeenCount];
      return;
    }

    if (partSeenCount < secondLowestSeenCount[1]) {
      thirdLowestSeenCount = secondLowestSeenCount;

      secondLowestSeenCount = [partId, partSeenCount];
      return;
    }

    if (partSeenCount < thirdLowestSeenCount[1]) {
      thirdLowestSeenCount = [partId, partSeenCount];
    }
  });

  return lowestSeenCount[0] * secondLowestSeenCount[0] * thirdLowestSeenCount[0];
}

runDay(import.meta.filename, { part1, part2 });
