import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryDate, PostCard } from "@/components/entries";
import { EntryImage } from "@/components/entry-image";
import { Comments, PollEmbed } from "@/components/post-embeds";
import { getPosts } from "@/lib/content";
import importedIdentifiers from "@/lib/disqus-identifiers.json";
import { pageMetadata, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

const disqusIdentifiers: Readonly<Record<string, string | undefined>> =
  importedIdentifiers;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPosts().find((entry) => entry.slug === slug);
  if (!post) notFound();
  return pageMetadata(post.url, post.title, post.description, post.image);
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const older = posts[index + 1];

  return (
    <article className="reading-journal site-shell">
      <Link className="journal-text-link" href="/writing">
        <span aria-hidden="true">←</span> Back to the notebook
      </Link>
      <header className="reading-header">
        <p className="eyebrow">{post.categories.join(" / ")}</p>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <div className="reading-byline">
          <span>{post.author}</span>
          <span aria-hidden="true">·</span>
          <EntryDate date={post.date} />
        </div>
      </header>
      {post.image && (
        <figure className="reading-image">
          <EntryImage
            key={post.image}
            src={post.image}
            alt={post.title}
            width={1200}
            height={700}
            sizes="(max-width: 820px) 90vw, 780px"
          />
        </figure>
      )}
      <div
        className="post-body reading-body"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
      {post.poll && <PollEmbed />}
      {post.comments !== false && (
        <Comments
          key={post.slug}
          url={site.url + post.url}
          identifier={
            post.disqus_id || disqusIdentifiers[post.slug] || post.url
          }
        />
      )}
      {older && (
        <aside className="reading-next" aria-labelledby="next-read">
          <div>
            <p className="eyebrow">Keep the curiosity going</p>
            <h2 id="next-read">
              One more <em>thought.</em>
            </h2>
          </div>
          <PostCard post={older} />
        </aside>
      )}
    </article>
  );
}
