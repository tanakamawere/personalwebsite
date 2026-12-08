import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryDate } from "@/components/entries";
import { getThoughts } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getThoughts().map(({ slug }) => ({ slug }));
}

async function getThought(params: Props["params"]) {
  const { slug } = await params;
  const thought = getThoughts().find((entry) => entry.slug === slug);
  if (!thought) notFound();
  return thought;
}

export async function generateMetadata({ params }: Props) {
  const thought = await getThought(params);
  return pageMetadata(thought.url, thought.title, thought.description);
}

export default async function ThoughtPage({ params }: Props) {
  const thought = await getThought(params);
  return (
    <article className="thought-detail site-shell">
      <h1 className="visually-hidden">{thought.title}</h1>
      <Link className="journal-text-link" href="/thoughts">
        <span aria-hidden="true">←</span> All the little thoughts
      </Link>
      <div className="thought-note">
        <p className="eyebrow">In the margins</p>
        <div
          className="thought-note-content"
          dangerouslySetInnerHTML={{ __html: thought.html }}
        />
        <div className="thought-note-footer">
          <span>{thought.author}</span>
          <EntryDate date={thought.date} />
        </div>
      </div>
    </article>
  );
}
