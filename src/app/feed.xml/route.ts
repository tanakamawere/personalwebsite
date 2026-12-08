import { getPosts } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

function xml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const posts = getPosts().slice(0, 10);
  const updated = posts[0]?.date
    ? new Date(posts[0].date).toISOString()
    : new Date(0).toISOString();
  const entries = posts.map((post) => {
    const url = xml(site.url + post.url);
    return `<entry>
      <id>${url}</id>
      <link href="${url}" />
      <title>${xml(post.title)}</title>
      <updated>${new Date(post.date || 0).toISOString()}</updated>
      <author><name>${xml(post.author)}</name></author>
      <summary>${xml(post.description || "")}</summary>
      <content type="html" xml:base="${url}">${xml(post.html)}</content>
    </entry>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>
    <feed xmlns="http://www.w3.org/2005/Atom">
      <id>${site.url}/</id>
      <link href="${site.url}/feed.xml" rel="self" />
      <link href="${site.url}/" />
      <title>${xml(site.name)}</title>
      <subtitle>${xml(site.description)}</subtitle>
      <updated>${updated}</updated>
      ${entries.join("\n")}
    </feed>`,
    { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } },
  );
}
