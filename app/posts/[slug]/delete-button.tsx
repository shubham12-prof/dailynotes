"use client";

import { deletePost } from "@/app/write/actions";

export default function DeleteButton({ slug }: { slug: string }) {
  return (
    <form
      action={deletePost.bind(null, slug)}
      onSubmit={(event) => {
        if (!confirm("Delete this note?")) event.preventDefault();
      }}
    >
      <button type="submit" className="danger">
        Delete note
      </button>
    </form>
  );
}
