import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts();

  if (posts.length === 0) {
    return <p className="muted">Nothing here yet.</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  );
}
