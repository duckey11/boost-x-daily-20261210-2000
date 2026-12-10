import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir: string = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const input: Buffer = readFileSync(join(repoDir, "POSTS.json"));
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "POSTS.json");
writeFileSync(outPath, input);
chmodSync(outPath, 0o644);
