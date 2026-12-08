import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { JSON_SCHEMA, load } from "js-yaml";
import MarkdownIt from "markdown-it";
import { site } from "./site";

type Section = "writing" | "thoughts" | "projects";
type FrontMatter = {
  title?: string;
  slug?: string;
  date?: string;
  description?: string;
  author?: string;
  categories?: string[] | string;
  category?: string;
  image?: string;
  address?: string;
  featured?: boolean;
  company?: string;
  comments?: boolean;
  published?: boolean;
  disqus_id?: string;
};

export type Entry = FrontMatter & {
  slug: string;
  title: string;
  url: string;
  author: string;
  categories: string[];
  html: string;
  date?: string;
  poll?: boolean;
};

const markdown = new MarkdownIt({ html: true });
const collections = {
  writing: path.join(process.cwd(), "_posts"),
  thoughts: path.join(process.cwd(), "_thoughts"),
  projects: path.join(process.cwd(), "_projects"),
} as const;
const entries = new Map<Section, Entry[]>();
export const postsPerPage = 9;

function filesIn(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.name.startsWith(".")) return [];
    return entry.isDirectory()
      ? filesIn(file)
      : /\.(md|markdown)$/i.test(entry.name)
        ? [file]
        : [];
  });
}

function readMarkdown(file: string) {
  const source = readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  const fields = (
    frontMatter
      ? load(frontMatter[1], { schema: JSON_SCHEMA, filename: file })
      : {}
  ) as FrontMatter | undefined;
  return {
    fields: fields ?? {},
    body: frontMatter ? source.slice(frontMatter[0].length) : source,
  };
}

export function renderMarkdown(body: string) {
  return markdown.render(body);
}

export function getInfoPage(file: string) {
  const { fields, body } = readMarkdown(
    path.join(process.cwd(), "content", `${file}.md`),
  );
  return {
    ...fields,
    title: fields.title || site.name,
    html: renderMarkdown(body),
  };
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatStoredDate(value: string, file: string) {
  const date = value
    .trim()
    .replace(/^(\d{4}-\d{2}-\d{2})\s+/, "$1T")
    .replace(/\s+([+-]\d{2})(\d{2})$/, "$1:$2");
  if (!Number.isFinite(Date.parse(date)))
    throw new Error(`Invalid date "${value}" in ${file}`);
  return date;
}

export function displayDate(date: string, long = false) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: long ? "long" : "medium",
    timeZone: "UTC",
  }).format(new Date(date.slice(0, 10)));
}

function collect(section: Section) {
  const existing =
    process.env.NODE_ENV === "production" ? entries.get(section) : undefined;
  if (existing) return existing;

  const seen = new Map<string, string>();
  const result: Entry[] = [];
  for (const file of filesIn(collections[section]).sort()) {
    const { fields, body } = readMarkdown(file);
    if (fields.published === false) continue;

    const name = path.basename(file, path.extname(file));
    const filenameDate = /^\d{4}-\d{2}-\d{2}(?=-)/.exec(name)?.[0];
    const date = fields.date || filenameDate;
    const storedDate = date ? formatStoredDate(date, file) : undefined;
    if (section === "writing" && !storedDate)
      throw new Error(`Missing publication date in ${file}`);
    if (
      section === "writing" &&
      storedDate &&
      Date.parse(storedDate) > Date.now()
    )
      continue;

    const fallbackSlug =
      section === "writing" && filenameDate
        ? name.slice(filenameDate.length + 1)
        : name;
    const title = name
      .replace(/^\d{4}-\d{2}-\d{2}-/, "")
      .replace(/[-_]+/g, " ")
      .replace(/(?:^|\s)\S/g, (letter) => letter.toUpperCase());
    const slug = slugify(fields.slug || fallbackSlug);
    const url = `/${section}/${slug}`;
    const duplicate = seen.get(slug);
    if (!slug || (section === "writing" && slug === "page") || duplicate) {
      throw new Error(
        `Invalid or duplicate slug "${slug}" in ${file}${duplicate ? ` and ${duplicate}` : ""}`,
      );
    }
    seen.set(slug, file);

    const poll =
      body.includes('data-poll="5091087x675847b2-154"') ||
      body.includes("data-poll='5091087x675847b2-154'");
    const content = poll
      ? body.replace(/<script>[^]*?pollembed\.js[^]*?<\/script>/, "")
      : body;
    const image = fields.image?.trim();
    result.push({
      ...fields,
      title: fields.title || title,
      author: fields.author || site.name,
      categories: Array.isArray(fields.categories)
        ? fields.categories
        : (fields.categories?.split(/\s+/).filter(Boolean) ?? []),
      date: storedDate,
      slug,
      url,
      image:
        image &&
        (!image.startsWith("/") ||
          existsSync(path.join(process.cwd(), "public", image)))
          ? image
          : undefined,
      html: renderMarkdown(content),
      poll,
    });
  }

  if (section !== "projects")
    result.sort(
      (a, b) =>
        Date.parse(b.date ?? "") - Date.parse(a.date ?? "") ||
        a.slug.localeCompare(b.slug),
    );
  if (process.env.NODE_ENV === "production") entries.set(section, result);
  return result;
}

export const getPosts = () => collect("writing");
export const getThoughts = () => collect("thoughts");
export const getProjects = () => collect("projects");
export const writingPageCount = () =>
  Math.ceil(getPosts().length / postsPerPage);
export const writingPageUrl = (page: number) =>
  page === 1 ? "/writing" : `/writing/page/${page}`;
