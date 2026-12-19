Today I Learned

A simple, sober site for posting short notes on things I learned. Built with Next.js and TypeScript. Each post is a Markdown file, so there is no database and no login.

Requirements
Node.js 20.9 or newer
npm
Create the project
npx create-next-app@latest til

Answer the questions: TypeScript Yes, Tailwind No, src/ directory No, App Router Yes, import alias @/\* Yes.

Then:

cd til
npm install gray-matter marked
mkdir lib posts scripts
mkdir -p "app/posts/[slug]"
npm pkg set scripts.new="node scripts/new-post.mjs"

Add the code for these files:

app/layout.tsx
app/page.tsx
app/globals.css
app/posts/[slug]/page.tsx
lib/posts.ts
scripts/new-post.mjs
Run it
npm run dev

Open http://localhost:3000

Write a post
npm run new -- "What I learned"

This creates a dated file in posts/, for example posts/2026-12-18-what-i-learned.md. Open it, write below the --- lines, save, and refresh the page.

A post looks like this:

---

title: "What I learned"
date: 2026-12-18

---

Write in **Markdown** here.

To remove a post, delete its file.

Project structure
til/
├── app/
│ ├── layout.tsx shared header
│ ├── page.tsx list of posts
│ ├── globals.css styling
│ └── posts/[slug]/page.tsx a single post
├── lib/posts.ts reads the Markdown files
├── posts/ your notes (.md files)
└── scripts/new-post.mjs the "new post" command
Put it online (free)
Create a repository on GitHub and push the project:
git add .
git commit -m "First version"
git remote add origin https://github.com/YOUR-NAME/til.git
git push -u origin main
Go to https://vercel.com/new, import the repository and click Deploy.

After that, every new post goes live when you run git add ., git commit and git push.

Customise
Site name and tagline: app/layout.tsx
Colours and fonts: top of app/globals.css
