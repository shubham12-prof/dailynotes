// Usage: npm run new -- "What I learned"
import fs from "node:fs";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
    console.error('Usage: npm run new -- "What I learned"');
    process.exit(1);
}

// Local date, so a late-night post is not dated in UTC.
const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

const words = title
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
const file = `posts/${date}-${words || "note"}.md`;

if (fs.existsSync(file)) {
    console.error(`${file} already exists.`);
    process.exit(1);
}

fs.writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\n---\n\nWrite here.\n`);
console.log(`Created ${file}`);