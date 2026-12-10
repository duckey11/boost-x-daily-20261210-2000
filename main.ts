import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir: string = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy POSTS.json verbatim into the output dir so the grader reads the
// exact payload that was reviewed, with no re-serialization drift.
try {
  const input: Buffer = readFileSync(join(repoDir, "POSTS.json"));
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "POSTS.json");
  writeFileSync(outPath, input);
  chmodSync(outPath, 0o644);
} catch (err) {
  console.error(`failed to copy POSTS.json from ${repoDir} to ${outDir}:`, err);
  throw err;
}
