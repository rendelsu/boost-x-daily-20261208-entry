import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

process.umask(0o022);

const here = path.dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR || here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

const posts = fs.readFileSync(path.join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(posts);
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}

fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const target = path.join(outDir, "POSTS.json");
fs.writeFileSync(target, posts, { mode: 0o644 });
fs.chmodSync(target, 0o644);
