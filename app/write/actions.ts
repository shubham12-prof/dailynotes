"use server";

import fs from "node:fs";
import path from "node:path";
import { redirect } from "next/navigation";

const pad = (n: number) => String(n).padStart(2, "0");

export async function savePost(formData: FormData) {
  // Writing files only works on your own computer, never on the live site.
  if (process.env.NODE_ENV !== "development") {
    throw new Error(
      "Writing notes is only available when running npm run dev.",
    );
  }

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  if (!title || !body) return;

  const now = new Date();
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const picked = String(formData.get("date") ?? "");
  const date = /^\d{4}-\d{2}-\d{2}$/.test(picked) ? picked : today;

  const words = title
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  const base = `${date}-${words || "note"}`;

  const dir = path.join(process.cwd(), "posts");
  fs.mkdirSync(dir, { recursive: true });

  // Never overwrite an existing note.
  let slug = base;
  for (let i = 2; fs.existsSync(path.join(dir, `${slug}.md`)); i++)
    slug = `${base}-${i}`;

  fs.writeFileSync(
    path.join(dir, `${slug}.md`),
    `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\n---\n\n${body}\n`,
  );

  redirect(`/posts/${slug}`);
}
