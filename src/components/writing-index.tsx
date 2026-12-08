import Link from "next/link";
import { PostCard } from "./entries";
import {
  getPosts,
  postsPerPage,
  writingPageCount,
  writingPageUrl,
} from "@/lib/content";

export const writingDescription =
  "Notes on faith, health, technology, and everyday life by Tanaka Mawere.";

export function WritingIndex({ page }: { page: number }) {
  const start = (page - 1) * postsPerPage;
  const posts = getPosts().slice(start, start + postsPerPage);
  const pageCount = writingPageCount();

  return (
    <div className="writing-journal site-shell">
      <header className="notebook-header">
        <p className="eyebrow">
          <span className="hello-dot" /> From the notebook
        </p>
        <h1>
          Thinking <em>out loud.</em>
          <span className="sunburst" aria-hidden="true">
            ✳
          </span>
        </h1>
        <p>
          Faith, health, technology, and this whole being-human thing. A home
          for the ideas that need a little more room.
        </p>
        <span className="photo-scribble" aria-hidden="true">
          still figuring it out, one page at a time ↴
        </span>
      </header>
      <nav className="notebook-tabs" aria-label="Browse writing">
        <Link href="/writing" aria-current="page">
          The longer reads
        </Link>
        <Link href="/thoughts">
          The little thoughts <span aria-hidden="true">↗</span>
        </Link>
        <span>Room to think. No rush.</span>
      </nav>
      <div className="journal-posts writing-grid">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
      {pageCount > 1 && (
        <nav className="notebook-pagination" aria-label="Writing pages">
          <div>
            {page > 1 && (
              <Link
                className="journal-text-link"
                href={writingPageUrl(page - 1)}
              >
                <span aria-hidden="true">←</span> Newer writing
              </Link>
            )}
          </div>
          <span>
            Page {page} of {pageCount}
          </span>
          <div>
            {page < pageCount && (
              <Link
                className="journal-text-link"
                href={writingPageUrl(page + 1)}
              >
                Older writing <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
