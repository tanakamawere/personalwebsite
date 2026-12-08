import Link from "next/link";

export default function NotFound() {
  return (
    <div className="writing-journal site-shell">
      <header className="notebook-header">
        <h1>
          Page <em>not found.</em>
        </h1>
        <Link className="journal-text-link" href="/">
          <span aria-hidden="true">←</span> Back home
        </Link>
      </header>
    </div>
  );
}
