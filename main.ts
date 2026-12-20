// Boost X bounty entry: copy POSTS.json to the output folder.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw);
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  console.error('POSTS.json must list at least one post');
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`copied ${data.posts.length} posts`);
