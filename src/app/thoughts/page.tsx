import Link from "next/link";
import { ThoughtCard } from "@/components/entries";
import { getThoughts } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/thoughts", "Thoughts");

export default function Page() {
  return (
    <div className="writing-journal site-shell">
      <header className="notebook-header">
        <p className="eyebrow">
          <span className="hello-dot"></span> In the margins
        </p>
        <h1>
          The little <em>thoughts.</em>
          <span className="sunburst" aria-hidden="true">
            ✳
          </span>
        </h1>
        <p>
          Small observations, half-formed ideas, and things that don’t need a
          whole article. My version of Twitter, away from Twitter.
        </p>
        <span className="photo-scribble" aria-hidden="true">
          a thought before it gets away ↴
        </span>
      </header>
      <nav className="notebook-tabs" aria-label="Browse writing">
        <Link href="/writing">The longer reads</Link>
        <Link href="/thoughts" aria-current="page">
          The little thoughts
        </Link>
        <span>Small things, worth noticing.</span>
      </nav>
      <div className="thought-notes">
        {getThoughts().map((thought) => (
          <ThoughtCard key={thought.slug} thought={thought} />
        ))}
      </div>
    </div>
  );
}
