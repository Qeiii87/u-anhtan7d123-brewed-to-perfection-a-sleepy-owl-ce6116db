// Sleepy Owl Barista — entry program.
// Copies the bundled artwork to the grader output directory as entry.png.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outDir = outputDirectory();
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.png");
  copyFileSync(sourceImage, destination);
  const bytes = statSync(destination).size;
  console.log(`wrote ${destination} (${bytes} bytes)`);
}

main();
