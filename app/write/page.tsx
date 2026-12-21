import { notFound } from "next/navigation";
import { savePost } from "./actions";

export const metadata = { title: "Write a note" };

export default function WritePage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <form action={savePost} className="write-form">
      <label>
        Title
        <input name="title" required placeholder="What did you learn?" />
      </label>
      <label>
        Date <span className="muted">(leave empty for today)</span>
        <input name="date" type="date" />
      </label>
      <label>
        Note <span className="muted">(Markdown works)</span>
        <textarea name="body" required rows={12} />
      </label>
      <label className="check">
        <input name="publish" type="checkbox" defaultChecked />
        Commit and push to GitHub
      </label>
      <button type="submit">Save note</button>
      <button type="submit">Save note</button>
    </form>
  );
}
