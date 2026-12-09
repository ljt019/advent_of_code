import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const srcDir = path.resolve(import.meta.dirname, "../src");

function getNextDay(): number {
  if (!existsSync(srcDir)) return 1;
  const existing = readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^day\d{2}$/.test(entry.name))
    .map((entry) => Number(entry.name.slice(3)));
  return existing.length > 0 ? Math.max(...existing) + 1 : 1;
}

const arg = process.argv[2];
const day = arg ? Number(arg.replace(/^day/i, "")) : getNextDay();

if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Please provide a valid day number between 1 and 25.");
  process.exit(1);
}

const folder = `day${String(day).padStart(2, "0")}`;
const dayDir = path.join(srcDir, folder);

if (existsSync(dayDir)) {
  console.error(`src/${folder} already exists.`);
  process.exit(1);
}

const template = `import { runDay } from "../utils.ts";

export function part1(input: string): string | number {
  const lines = input.trim().split("\\n");
  // TODO: solve part 1
  return lines.length;
}

export function part2(input: string): string | number {
  const lines = input.trim().split("\\n");
  // TODO: solve part 2
  return lines.length;
}

runDay(import.meta.filename, { part1, part2 });
`;

mkdirSync(dayDir, { recursive: true });
writeFileSync(path.join(dayDir, "index.ts"), template);
writeFileSync(path.join(dayDir, "input.txt"), "");
writeFileSync(path.join(dayDir, "example.txt"), "");

console.log(`Created src/${folder}/ (index.ts, input.txt, example.txt)`);
console.log(`Run with: npm run day ${day}`);
