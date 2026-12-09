import { readFileSync } from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";

export type SolutionResult = string | number | bigint | void;

export interface DayModule {
  part1?: (input: string) => SolutionResult;
  part2?: (input: string) => SolutionResult;
}

export function readInput(dayDir: string, useExample = false): string {
  const filename = useExample ? "example.txt" : "input.txt";
  const filePath = path.join(dayDir, filename);
  return readFileSync(filePath, "utf-8").replace(/\r\n/g, "\n");
}

function formatDuration(ms: number): string {
  if (ms < 1) {
    return `${(ms * 1000).toFixed(1)}µs`;
  }
  if (ms < 1000) {
    return `${ms.toFixed(2)}ms`;
  }
  return `${(ms / 1000).toFixed(2)}s`;
}

export function executeDay(
  dayLabel: string,
  dayDir: string,
  mod: DayModule,
  options: { example?: boolean; part?: 1 | 2 } = {},
): void {
  const { example = false, part } = options;
  const input = readInput(dayDir, example);
  const tag = example ? " (example)" : "";

  console.log(`--- ${dayLabel}${tag} ---`);

  const parts: Array<[string, ((input: string) => SolutionResult) | undefined]> = [];
  if (!part || part === 1) parts.push(["Part 1", mod.part1]);
  if (!part || part === 2) parts.push(["Part 2", mod.part2]);

  for (const [label, fn] of parts) {
    if (!fn) continue;
    const start = performance.now();
    const result = fn(input);
    const elapsed = performance.now() - start;
    console.log(`${label}: ${result ?? "(no return value)"} (${formatDuration(elapsed)})`);
  }
}

export function runDay(filePath: string, mod: DayModule): void {
  const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : "";
  if (invokedPath !== path.resolve(filePath)) {
    return;
  }

  const args = process.argv.slice(2);
  const example = args.includes("--example") || args.includes("-e") || args.includes("example");
  const partArg = args.find(
    (a) =>
      a === "1" ||
      a === "2" ||
      a === "p1" ||
      a === "p2" ||
      a === "part1" ||
      a === "part2" ||
      a === "--part=1" ||
      a === "--part=2",
  );
  const part = partArg ? (Number(partArg.slice(-1)) as 1 | 2) : undefined;

  const dayDir = path.dirname(filePath);
  const dayLabel = path.basename(dayDir).replace(/^day0?/, "Day ");

  executeDay(dayLabel, dayDir, mod, { example, part });
}
