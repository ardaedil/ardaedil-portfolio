import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import CaseForgePipeline from "../src/components/CaseForgePipeline";
import OxpalAbstract from "../src/components/OxpalAbstract";
import OxpalViewer from "../src/components/OxpalViewer";
import TactiqPreview from "../src/components/TactiqPreview";
import PortfolioHeader from "../src/components/PortfolioHeader";
import PortfolioLeadership from "../src/components/PortfolioLeadership";
import { experience, linkedIn, oxpalPaper, projects } from "../src/lib/portfolio-v2";
import { getProjectMedia } from "../src/lib/project-media";

export default function Home() {
  const projectEntries = projects.map((project) => {
    const [cover, ...gallery] = getProjectMedia(project.slug);
    return { project, cover, gallery };
  });
  const featured = projectEntries.filter(({ cover }) => cover);
  const remaining = projectEntries.filter(({ cover }) => !cover);
  const oxpal = projectEntries.find(({ project }) => project.slug === "oxpal");
  const oxpalFigure = oxpal?.gallery[0];

  return (
    <div className="editorial">
      <PortfolioHeader home />
      <main id="content" className="ed-wrap" tabIndex={-1}>
        <section className="ed-hero" aria-labelledby="hero-title">
          <div className="ed-intro">
            <p className="ed-label ed-location">Ann Arbor, Michigan</p>
            <h1 id="hero-title">Arda Edil<span>.</span></h1>
            <p className="ed-statement">Software engineering &amp; applied AI</p>
            <p className="ed-lede">
              I study computer science at the University of Michigan. My work spans AI agent
              evaluation, computer vision, and product engineering.
            </p>
            <div className="ed-actions">
              <a className="ed-primary" href="#projects">Selected work <ArrowDown size={16} aria-hidden="true" /></a>
              <a className="ed-textlink" href="/arda-edil-resume.pdf">
                View résumé <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="ed-iconlink" href="https://github.com/ardaedil" aria-label="GitHub profile">
                <Github size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="ed-portrait">
            <div className="ed-photo">
              <Image src="/headshot.jpg" alt="Portrait of Arda Edil" fill preload
                sizes="(max-width: 620px) 56px, (max-width: 850px) 190px, 220px" />
            </div>
            <figcaption>
              <span>University of Michigan</span>
              <span>EPFL exchange · Spring 2027</span>
            </figcaption>
          </figure>
        </section>

        <section id="projects" className="ed-section ed-work" aria-labelledby="work-title">
          <div className="ed-section-title">
            <h2 id="work-title">Selected work</h2>
          </div>
          <div className="ed-feature-grid">
            {featured.map(({ project, cover }, index) => cover && (
              <article key={project.slug} className={(index === 0 || project.slug === "tactiq") ? "ed-feature ed-feature-lead" : "ed-feature"}>
                <div className="ed-media">
                  <div className={`ed-media-frame${cover.figure ? " ed-media-figure" : ""}`}>
                    <Image src={cover.src} alt={cover.alt} fill
                      sizes={(index === 0 || project.slug === "tactiq") ? "(max-width: 620px) calc(100vw - 58px), (max-width: 850px) calc(100vw - 86px), (max-width: 1340px) 59vw, 760px"
                        : "(max-width: 620px) calc(100vw - 40px), (max-width: 1340px) 44vw, 570px"} />
                    {project.slug === "tactiq" && <TactiqPreview />}
                  </div>
                </div>
                <div className="ed-feature-copy">
                  <p className="ed-label">{project.category} <span aria-hidden="true">/</span> {project.year}</p>
                  <div className="ed-project-heading">
                    <h3>
                      <Link id={`project-${project.slug}`} href={`/work/${project.slug}`} className="ed-feature-link">
                        {project.title}
                      </Link>
                    </h3>
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </div>
                  <p>{project.summary}</p>
                  <p className="ed-technology">{project.stack.join(" · ")}</p>
                  {cover.note && <p className="ed-media-note">{cover.note}</p>}
                  {cover.figure && <p className="ed-figure-credit">{cover.figure.credit}</p>}
                </div>
              </article>
            ))}
          </div>
          {remaining.length > 0 && (
            <>
              <h3 className="ed-more-title">More projects</h3>
              <div className="ed-project-list">
                {remaining.map(({ project }) => (
                  <Link key={project.slug} id={`project-${project.slug}`} href={`/work/${project.slug}`} className="ed-project-row">
                    <div>
                      <p className="ed-label">{project.category} <span aria-hidden="true">/</span> {project.year}</p>
                      <h4>{project.title}</h4>
                    </div>
                    <p>{project.summary}</p>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>

        <section id="experience" className="ed-section" aria-labelledby="experience-title">
          <div className="ed-section-title">
            <h2 id="experience-title">Work experience</h2>
            <p>Engineering internships and student consulting projects.</p>
          </div>
          <div className="ed-experience">
            {experience.map((entry) => (
              <article key={entry.org}>
                <div className="ed-experience-meta">
                  <p className="ed-label">{entry.period}</p>
                  <Image className="ed-experience-logo" {...entry.logo} alt="" unoptimized />
                </div>
                <div>
                  <h3>{entry.org}</h3>
                  <p className="ed-role">{entry.role}</p>
                  <p className="ed-context">{entry.context}</p>
                </div>
                <div className="ed-experience-detail">
                  <p>{entry.detail}</p>
                  {entry.projectSlug && (
                    <Link className="ed-textlink" href={`/work/${entry.projectSlug}`}>
                      View demo screenshots <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                </div>
                {entry.org === "BGTS" && <CaseForgePipeline />}
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="ed-section" aria-labelledby="research-title">
          <div className="ed-section-title"><h2 id="research-title">Research &amp; curiosity</h2></div>
          <article className="ed-research-feature">
            <div className="ed-research-copy">
              <p className="ed-label">Publication <span aria-hidden="true">/</span> HCI International 2024</p>
              <h3>OxPal</h3>
              <p>I co-authored a paper on a handheld biofeedback prototype that pairs a finger sensor with a mobile app for guided breathing. My contributions spanned hardware integration, signal processing, and the app.</p>
              <div className="ed-research-links">
                <Link className="ed-textlink" href="/work/oxpal">Read case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <a className="ed-textlink" href={oxpalPaper}>Read the paper <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <OxpalAbstract compact />
            </div>
            {oxpalFigure && oxpal.cover && (
              <figure className="ed-research-figure">
                <div className="ed-research-visual">
                  <Link className="ed-research-image" href="/work/oxpal" aria-label="Open the OxPal hardware case study">
                    <Image src={oxpalFigure.src} alt={oxpalFigure.alt} fill sizes="(max-width: 620px) calc(100vw - 40px), 445px" />
                  </Link>
                  <OxpalViewer figure={oxpalFigure} prototype={oxpal.cover} overlay />
                </div>
                <figcaption>
                  <strong>{oxpalFigure.title} · Figure 3</strong>
                  {oxpalFigure.figure && <small className="ed-figure-credit">{oxpalFigure.figure.credit}</small>}
                </figcaption>
              </figure>
            )}
          </article>
          <div className="ed-research-interests">
            <h3>Current interests</h3>
            <p>Machine learning, reinforcement learning, quantum computing, and human-centered systems.</p>
          </div>
        </section>

        <PortfolioLeadership />

        <section id="about" className="ed-section ed-about" aria-labelledby="about-title">
          <div className="ed-about-copy">
            <h2 id="about-title">About</h2>
            <p>I’m from Istanbul and now study computer science with a minor in business administration at the University of Michigan. I’m drawn to projects where I can build the software and study how people use it.</p>
            <p>Outside engineering, I’m interested in soccer, basketball, and futsal.</p>
          </div>
          <aside className="ed-about-exchange" aria-label="Upcoming exchange">
            <p className="ed-label">Spring 2027 exchange</p>
            <p className="ed-exchange-name">EPFL</p>
            <p>Lausanne, Switzerland</p>
          </aside>
        </section>
      </main>
      <footer className="ed-wrap">
        <div className="ed-footer">
          <div>
            <h2>Let&apos;s connect.</h2>
            <p>I&apos;m open to conversations about engineering, research, and new ideas.</p>
          </div>
          <div className="ed-actions">
            <a className="ed-textlink" href={linkedIn}>LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="ed-textlink" href="https://github.com/ardaedil">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="ed-textlink" href="/arda-edil-resume.pdf">Résumé <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="ed-bottom"><span>© {new Date().getFullYear()} Arda Edil</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </div>
  );
}
