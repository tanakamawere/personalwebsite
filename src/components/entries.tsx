import Link from "next/link";
import { displayDate, type Entry } from "@/lib/content";
import { EntryImage } from "./entry-image";

export function EntryDate({ date }: { date?: string }) {
  return date ? <time dateTime={date}>{displayDate(date)}</time> : null;
}

export function PostCard({ post }: { post: Entry }) {
  return (
    <article className="journal-post">
      <Link
        className="journal-post-image"
        href={post.url}
        tabIndex={-1}
        aria-hidden="true"
        prefetch={false}
      >
        <span className="writing-image-note">
          from the notebook <span>✳</span>
        </span>
        {post.image && (
          <EntryImage
            src={post.image}
            alt=""
            width={720}
            height={480}
            sizes="(max-width: 620px) 90vw, 360px"
          />
        )}
      </Link>
      <div className="journal-post-meta">
        <span>{post.categories.join(" / ")}</span>
        <EntryDate date={post.date} />
      </div>
      <h3>
        <Link href={post.url} prefetch={false}>
          {post.title} <span aria-hidden="true">↗</span>
        </Link>
      </h3>
      <p>{post.description}</p>
    </article>
  );
}

export function ThoughtCard({ thought }: { thought: Entry }) {
  return (
    <article className="thought-note">
      <div
        className="thought-note-content"
        dangerouslySetInnerHTML={{ __html: thought.html }}
      />
      <div className="thought-note-footer">
        <span>
          {thought.author}
          <br />
          <EntryDate date={thought.date} />
        </span>
        <Link
          href={thought.url}
          prefetch={false}
          aria-label={
            thought.date
              ? `Read thought from ${displayDate(thought.date, true)}`
              : "Read thought"
          }
        >
          ↗
        </Link>
      </div>
    </article>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: Entry;
  index: number;
}) {
  const label = project.title.includes("In Development")
    ? "In development"
    : project.title.includes("Abandoned")
      ? "Archive / discontinued"
      : project.title.includes("Property Invest")
        ? "Website demo"
        : project.category;
  const title = project.title.replace(
    / - (In Development|Abandoned|Minimal Productivity Suite)/g,
    "",
  );
  return (
    <article className="portfolio-card">
      <Link
        className="portfolio-image"
        href={project.url}
        tabIndex={-1}
        aria-hidden="true"
        prefetch={false}
      >
        <span className="portfolio-cover">
          <span className="cover-index">
            TM / {String(index).padStart(2, "0")}
          </span>
          <span className="cover-letter">{project.title.slice(0, 1)}</span>
          <span className="cover-star">✳</span>
        </span>
        {project.image && (
          <EntryImage
            src={project.image}
            alt=""
            width={640}
            height={400}
            sizes="(max-width: 620px) 90vw, 360px"
          />
        )}
      </Link>
      <div className="portfolio-card-copy">
        <p className="eyebrow">{label}</p>
        <h3>
          <Link href={project.url} prefetch={false}>
            {title} <span aria-hidden="true">↗</span>
          </Link>
        </h3>
        <p>{project.description}</p>
        <Link className="portfolio-details" href={project.url} prefetch={false}>
          Take a closer look <span aria-hidden="true">→</span>
          <span className="visually-hidden"> at {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
