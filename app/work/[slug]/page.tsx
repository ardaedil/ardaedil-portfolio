import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import OxpalAbstract from "../../../src/components/OxpalAbstract";
import OxpalViewer from "../../../src/components/OxpalViewer";
import PortfolioHeader from "../../../src/components/PortfolioHeader";
import ProjectImage from "../../../src/components/ProjectImage";
import { projects } from "../../../src/lib/portfolio-v2";
import { caseStudies } from "../../../src/lib/project-case-studies";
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

  const study = caseStudies[project.slug];
  const media = getProjectMedia(slug);
  const hasVideo = slug === "tactiq";
  const cover = hasVideo ? undefined : media[0];
  const gallery = hasVideo ? media : media.slice(1);
  const oxpalFigure = project.slug === "oxpal" ? gallery[0] : undefined;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="editorial">
      <PortfolioHeader />
      <main id="content" className="ed-wrap ed-case" tabIndex={-1}>
        <header className="ed-case-header">
          <Link href="/#projects" className="ed-textlink"><ArrowLeft size={16} aria-hidden="true" /> All work</Link>
          <div className="ed-case-heading">
            <div>
              <p className="ed-label">{project.category} <span aria-hidden="true">/</span> {project.year}</p>
              <h1>{project.title}<span>.</span></h1>
            </div>
            <div className="ed-case-intro">
              <p className="ed-case-lede">{project.summary}</p>
              <p className="ed-case-role"><span>My role</span> {study.role}</p>
              <div className="ed-case-meta">
                <p className="ed-technology">{project.stack.join(" · ")}</p>
                {project.url && (
                  <a className="ed-textlink" href={project.url}>
                    {project.urlLabel} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </header>

        <section className="ed-case-facts" aria-label="Project at a glance">
          <dl>
            {study.facts.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {study.reference && (
            <a className="ed-textlink" href={study.reference.href}>
              {study.reference.label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </section>

        {oxpalFigure && <OxpalAbstract />}
        {hasVideo && (
          <figure className="ed-case-media">
            <video
              className="w-full rounded-lg"
              width={1920}
              height={1080}
              controls
              playsInline
              preload="none"
              poster="/projects/tactiq-poster.webp"
              src="/projects/tactiq.mp4"
              aria-label="TactIQ corner analysis"
              aria-describedby="corner-summary"
            >
              <a href="/projects/tactiq.mp4">Open the TactIQ video</a>
            </video>
            <figcaption id="corner-summary">
              <strong>Galatasaray vs. Alanyaspor · 32 seconds · Silent</strong>
              A player graph highlights one defender covering two attackers. Both simulated defenses head the ball away, missing the attacking touch seen in the match.
            </figcaption>
          </figure>
        )}
        {cover && <ProjectImage media={cover} />}

        <div className="ed-case-story">
          {study.sections.map(({ title, paragraphs }) => (
            <section key={title} className="ed-case-section">
              <h2>{title}</h2>
              <div>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
          ))}
          <section className="ed-case-section">
            <h2>Technologies used</h2>
            <dl className="ed-case-tech">
              {study.technologies.map(({ label, description }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {gallery.length > 0 && (
          <section className="ed-case-gallery" aria-labelledby="gallery-title">
            <div className="ed-case-gallery-heading">
              <h2 id="gallery-title">Inside {project.title}</h2>
              {oxpalFigure && cover && <OxpalViewer figure={oxpalFigure} prototype={cover} />}
            </div>
            <div className="ed-gallery-grid">
              {gallery.map((media) => (
                <ProjectImage key={media.src} media={media} />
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
