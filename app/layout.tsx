import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Today I Learned", template: "%s · Today I Learned" },
  description: "Short notes on things I learned.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          {process.env.NODE_ENV === "development" && (
            <p>
              <Link href="/write">+ Write a note</Link>
            </p>
          )}
          <Link href="/" className="site-title">
            Today I Learned
          </Link>
          <p>Short notes on things I learned.</p>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
