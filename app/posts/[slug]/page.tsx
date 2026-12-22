import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts, toHtml } from "@/lib/posts";
import DeleteButton from "./delete-button";
export const instant = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPost(slug)?.title };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <h1>{post.title}</h1>
      {/* The Markdown is your own files, so rendering it as HTML is safe. */}
      <div dangerouslySetInnerHTML={{ __html: toHtml(post.content) }} />
      {process.env.NODE_ENV === "development" && <DeleteButton slug={slug} />}
      <p className="back">
        <Link href="/">← All notes</Link>
      </p>
    </article>
  );
}
