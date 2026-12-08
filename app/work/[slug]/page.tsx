import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PortfolioHeader from "../../../src/components/PortfolioHeader";
import ProjectScreenshot from "../../../src/components/ProjectScreenshot";
import { projects } from "../../../src/lib/portfolio-v2";
import { getProjectMedia } from "../../../src/lib/project-media";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  return project ? { title: `${project.title} | Arda Edil`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const [cover, ...screenshots] = getProjectMedia(slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const sections = [
    ["The problem", project.problem],
    ["The approach", project.approach],
    ["The outcome", project.outcome],
  ];

  return (
    <div className="editorial">
      <PortfolioHeader />
      <main id="content" className="ed-wrap ed-case" tabIndex={-1}>
        <header className="ed-case-header">
          <Link href="/#projects" className="ed-textlink"><ArrowLeft size={16} aria-hidden="true" /> All work</Link>
          <p className="ed-label">{project.category} <span aria-hidden="true">/</span> {project.year}</p>
          <h1>{project.title}<span>.</span></h1>
          <p className="ed-case-lede">{project.summary}</p>
          <div className="ed-case-meta">
            <p className="ed-technology">{project.stack.join(" · ")}</p>
            {project.url && (
              <a className="ed-textlink" href={project.url}>
                {project.urlLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {cover && <ProjectScreenshot screenshot={cover} />}

        <div className="ed-case-story">
          {sections.map(([title, body]) => (
            <section key={title} className="ed-case-section">
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>

        {screenshots.length > 0 && (
          <section className="ed-case-gallery" aria-labelledby="gallery-title">
            <h2 id="gallery-title">Inside {project.title}</h2>
            <div className="ed-gallery-grid">
              {screenshots.map((screenshot) => (
                <ProjectScreenshot key={screenshot.src} screenshot={screenshot} />
              ))}
            </div>
          </section>
        )}

        <footer className="ed-case-next">
          <p className="ed-label">Next project</p>
          <Link href={`/work/${next.slug}`}>{next.title} <ArrowUpRight size={25} aria-hidden="true" /></Link>
        </footer>
      </main>
    </div>
  );
}
