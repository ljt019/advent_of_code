import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { executeDay, type DayModule } from "../src/utils.ts";

const srcDir = path.resolve(import.meta.dirname, "../src");

function getAvailableDays(): number[] {
  if (!existsSync(srcDir)) return [];
  return readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^day\d{2}$/.test(entry.name))
    .map((entry) => Number(entry.name.slice(3)))
    .sort((a, b) => a - b);
}

function formatDayFolder(day: number): string {
  return `day${String(day).padStart(2, "0")}`;
}

async function runSingleDay(
  day: number,
  options: { example: boolean; part?: 1 | 2 },
): Promise<void> {
  const folder = formatDayFolder(day);
  const dayDir = path.join(srcDir, folder);
  const entryFile = path.join(dayDir, "index.ts");

  if (!existsSync(entryFile)) {
    console.error(`Day ${day} not found at src/${folder}/index.ts`);
    console.error(`Create it with: npm run new ${day}`);
    process.exit(1);
  }

  const mod = (await import(pathToFileURL(entryFile).href)) as DayModule;
  executeDay(`Day ${day}`, dayDir, mod, options);
}

const args = process.argv.slice(2);
let runAll = false;
let example = false;
let part: 1 | 2 | undefined;
let requestedDay: number | undefined;

for (const arg of args) {
  if (arg === "--all" || arg === "all") {
    runAll = true;
  } else if (arg === "--example" || arg === "-e" || arg === "example") {
    example = true;
  } else if (arg === "p1" || arg === "part1" || arg === "--part=1") {
    part = 1;
  } else if (arg === "p2" || arg === "part2" || arg === "--part=2") {
    part = 2;
  } else if (/^(?:day)?(\d{1,2})$/i.test(arg)) {
    requestedDay = Number(arg.replace(/^day/i, ""));
  } else {
    console.error(`Unknown argument: ${arg}`);
    console.error("Usage: npm run day [dayNumber] [example] [p1|p2]");
    process.exit(1);
  }
}

const availableDays = getAvailableDays();

if (runAll) {
  if (availableDays.length === 0) {
    console.error("No days found in src/. Create one with: npm run new 1");
    process.exit(1);
  }
  for (let i = 0; i < availableDays.length; i++) {
    if (i > 0) console.log("");
    await runSingleDay(availableDays[i], { example, part });
  }
} else {
  const day = requestedDay ?? availableDays.at(-1);
  if (day === undefined) {
    console.error("No days found in src/. Create one with: npm run new 1");
    process.exit(1);
  }
  await runSingleDay(day, { example, part });
}
