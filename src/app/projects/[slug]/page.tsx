import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryImage } from "@/components/entry-image";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = getProjects().find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(
    project.url,
    project.title,
    project.description,
    project.image,
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const company = getProjects().find((entry) => entry.featured);
  return (
    <article className="project-detail site-shell">
      <Link className="journal-text-link" href="/projects">
        <span aria-hidden="true">←</span> All projects
      </Link>
      <header className="project-detail-header">
        <p className="eyebrow">
          {project.company && company
            ? `Part of ${company.title}`
            : project.category}
        </p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        {project.company && company && (
          <Link className="journal-text-link" href={company.url}>
            Explore the Alcanzar family <span aria-hidden="true">→</span>
          </Link>
        )}
      </header>
      {project.image && (
        <div className="project-detail-image">
          <EntryImage
            key={project.image}
            src={project.image}
            alt={project.title}
            width={1000}
            height={500}
            sizes="(max-width: 820px) 90vw, 800px"
          />
        </div>
      )}
      <div
        className="post-body project-detail-body"
        dangerouslySetInnerHTML={{ __html: project.html }}
      />
      <div className="project-detail-actions">
        {project.address && project.address !== "#" ? (
          <a
            className="journal-button"
            href={project.address}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.featured ? "Visit Alcanzar" : "Visit project"}
            <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          <p className="eyebrow">Still taking shape. More to come.</p>
        )}
        <Link className="journal-text-link" href="/projects">
          Back to all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
