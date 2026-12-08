import Link from "next/link";
import { ProjectCard } from "@/components/entries";
import { getProjects } from "@/lib/content";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
  "/projects",
  "Projects",
  "Companies, applications, and experiments by Tanaka Mawere.",
);

const products = [
  [
    "01 / COMMERCE",
    "Auctions",
    "Buying, selling, and the next bid.",
    "auction-app",
  ],
  [
    "02 / HEALTHCARE",
    "Clinic management",
    "Patient care meets everyday operations.",
    "clinic-management-software",
  ],
  [
    "03 / E-COMMERCE",
    "Marketplace",
    "Connecting buyers and sellers.",
    "marketplace-app",
  ],
  [
    "04 / EDUCATION",
    "School management",
    "Bringing school life into one system.",
    "school-app",
  ],
];

export default function ProjectsPage() {
  const projects = getProjects();
  const company = projects.find((project) => project.featured);
  const independent = projects.filter(
    (project) => !project.company && !project.featured,
  );
  const categories = [
    ...new Set(independent.map((project) => project.category)),
  ].sort();

  return (
    <div className="projects-journal site-shell">
      <header className="projects-intro">
        <p className="eyebrow">
          <span className="hello-dot" /> Ideas, turned into things
        </p>
        <h1>
          A little curiosity.
          <br />A lot of <em>building.</em>
          <span className="sunburst" aria-hidden="true">
            ✳
          </span>
        </h1>
        <p>
          Companies, apps, and experiments. Some out in the world, some still
          taking shape. Here’s what I’ve been working on.
        </p>
        <span className="photo-scribble" aria-hidden="true">
          from “what if” to “it works” ↴
        </span>
      </header>
      {company && (
        <section className="company-feature" aria-labelledby="company-title">
          <div className="company-story">
            <p className="eyebrow">The company behind the apps</p>
            <h2 id="company-title">
              {company.title}
              <span>.</span>
            </h2>
            <p>{company.description}</p>
            {company.address && company.address !== "#" && (
              <a
                className="journal-button"
                href={company.address}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore Alcanzar <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
            <Link className="journal-text-link" href={company.url}>
              More about the company <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="company-products">
            <p className="eyebrow">Four applications. One home.</p>
            <div className="company-product-grid">
              {products.map(([index, title, description, slug]) => {
                const project = projects.find((entry) => entry.slug === slug);
                return (
                  <div key={index}>
                    <span className="product-index">{index}</span>
                    <h3>
                      {project ? (
                        <Link href={project.url}>{title}</Link>
                      ) : (
                        title
                      )}
                    </h3>
                    <p>{description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {categories.map((category, index) => (
        <section
          className="project-group"
          key={category ?? ""}
          aria-labelledby={`group-${index + 1}`}
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {category === "Work"
                  ? "Built with others"
                  : "Following the curiosity"}
              </p>
              <h2 id={`group-${index + 1}`}>
                {category === "Work" ? (
                  <>
                    Work &amp; <em>collaborations.</em>
                  </>
                ) : (
                  <>
                    Apps &amp; <em>experiments.</em>
                  </>
                )}
              </h2>
            </div>
            <span className="photo-scribble" aria-hidden="true">
              {category === "Work"
                ? "good things take a team"
                : "a few more tabs open"}
            </span>
          </div>
          <div className="portfolio-grid">
            {independent.map(
              (project, position) =>
                project.category === category && (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={position + 1}
                  />
                ),
            )}
          </div>
        </section>
      ))}
      <section className="projects-contact">
        <div>
          <p className="eyebrow">The next idea could be yours</p>
          <h2>
            Something worth <em>building?</em>
          </h2>
        </div>
        <a className="journal-button" href={`mailto:${site.email}`}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  );
}
