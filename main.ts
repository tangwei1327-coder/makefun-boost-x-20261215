import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw: string = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}

for (const post of data.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    throw new Error(`Invalid post URL: ${post}`);
  }
  console.log(post);
}

console.log(`OK: ${data.posts.length} post(s) listed for make.fun`);
