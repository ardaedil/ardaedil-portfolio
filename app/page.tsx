import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BrainCircuit, Code2, FlaskConical, Github, Layers3, Network, Orbit, Radio, ScanLine } from "lucide-react";
import { projects, experience, metrics } from "../src/lib/portfolio-v2";

const icons = [Network, ScanLine, BrainCircuit, Layers3, Radio, Orbit, FlaskConical];
export default function Home() {
  return (
    <main id="top" className="v2-shell">
      <a href="#content" className="v2-skip">Skip to content</a>
      <header className="v2-nav"><div className="v2-container v2-nav-inner">
        <Link href="/" className="v2-logo" aria-label="Arda Edil home">ae<span className="v2-accent">.</span></Link>
        <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#research">Research</a><a href="#about">About</a></nav>
        <a className="v2-nav-resume" href="/arda-edil-resume.pdf">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div></header>
      <div id="content" className="v2-container">
        <section className="v2-hero" aria-labelledby="hero-title">
          <div>
            <p className="v2-kicker"><span className="v2-dot" /> COMPUTER SCIENCE / UNIVERSITY OF MICHIGAN</p>
            <h1 id="hero-title">Arda Edil<span className="v2-accent">.</span></h1>
            <p className="v2-hero-lede">Engineer.<br />Researcher. <span>Builder.</span></p>
            <p className="v2-description">I build intelligent systems, explore applied machine learning, and turn ideas into products that solve real problems.</p>
            <div className="v2-actions"><a className="v2-primary" href="#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></a><a className="v2-secondary" href="/arda-edil-resume.pdf">View résumé <ArrowUpRight size={17} aria-hidden="true" /></a><a className="v2-secondary" href="https://github.com/ardaedil" aria-label="GitHub profile"><Github size={20} aria-hidden="true" /></a></div>
          </div>
          <aside className="v2-profile" aria-label="Current profile">
            <div className="v2-profile-top"><span>PROFILE / 001</span><span className="v2-accent">● ACTIVE</span></div>
            <div className="v2-portrait"><Image src="/headshot.jpg" alt="Arda Edil" fill sizes="(max-width: 760px) 100vw, 300px" priority className="object-cover" /></div>
            <div className="v2-profile-data"><div><span>BASED IN</span><strong>Ann Arbor, MI</strong></div><div><span>NEXT CHAPTER</span><strong>EPFL · Spring 2027</strong></div><div><span>FOCUS</span><strong>AI / ML · Software</strong></div></div>
          </aside>
        </section>
        <div className="v2-metrics" aria-label="Selected results">{metrics.map(m => <div key={m.label}><strong>{m.value}</strong><span>{m.label}</span><small>{m.context}</small></div>)}</div>
        <section id="projects" className="v2-section">
          <div className="v2-section-head"><div><p className="v2-kicker">01 / SELECTED WORK</p><h2>Things I&apos;ve built.</h2></div><p>From research prototypes to full-stack products. A selection of problems I&apos;ve explored and systems I&apos;ve developed.</p></div>
          <div className="v2-project-grid">{projects.map((p,i) => {
            const Icon = icons[i] ?? Code2;
            return <Link key={p.slug} id={"project-"+p.slug} href={"/work/"+p.slug} className={"v2-project "+(i===0?"v2-featured":"")}>
              <div className={"v2-art v2-art-"+i}><span className="v2-art-code">AE / {String(i+1).padStart(2,"0")}</span><div className="v2-art-orbit" aria-hidden="true"/><Icon size={64} strokeWidth={1.1} aria-hidden="true"/><span className="v2-art-label">{p.category.toUpperCase()}</span></div>
              <div className="v2-project-body"><div className="v2-project-meta"><span>{p.category}</span><span>{p.year}</span></div><div className="v2-project-title"><h3>{p.title}</h3><ArrowUpRight size={21} aria-hidden="true"/></div><p>{p.summary}</p><div className="v2-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div>
            </Link>;
          })}</div>
        </section>
        <section id="experience" className="v2-section">
          <div className="v2-section-head"><div><p className="v2-kicker">02 / EXPERIENCE</p><h2>Where I&apos;ve worked.</h2></div><p>Engineering, research, and leadership across industry and university teams.</p></div>
          <div className="v2-timeline">{experience.map(e=><article key={e.org}><p className="v2-period">{e.period}</p><div><h3>{e.org}</h3><p className="v2-role">{e.role}</p></div><p>{e.detail}</p></article>)}</div>
        </section>
        <section id="research" className="v2-section">
          <div className="v2-section-head"><div><p className="v2-kicker">03 / RESEARCH</p><h2>Questions worth exploring.</h2></div><p>Intelligent systems that connect rigorous experimentation with human needs.</p></div>
          <div className="v2-research-grid"><article className="v2-panel"><FlaskConical size={24} aria-hidden="true"/><p className="v2-kicker">PUBLISHED RESEARCH / 2024</p><h3>OxPal &amp; human-centered computing</h3><p>Physiological sensing, interactive biofeedback, and guided breathing. Presented at HCI International 2024.</p><Link href="/work/oxpal">Read project <ArrowUpRight size={15} aria-hidden="true"/></Link></article><article className="v2-panel"><BrainCircuit size={24} aria-hidden="true"/><p className="v2-kicker">CURRENT INTERESTS</p><h3>Learning systems &amp; computation</h3><p>Machine learning, reinforcement learning, quantum computing, and computational approaches to biomedical research.</p><Link href="/work/mariomind">Explore RL work <ArrowUpRight size={15} aria-hidden="true"/></Link></article></div>
        </section>
        <section id="about" className="v2-section v2-about"><div><p className="v2-kicker">04 / ABOUT</p><h2>Always curious.<br/>Always building.</h2></div><div><p>I&apos;m studying Computer Science at the University of Michigan with a minor in Business Administration. I enjoy working at the intersection of software engineering, applied AI, and entrepreneurship.</p><p>Beyond code, I serve as president of the Turkish Student Association, play futsal and tennis, and enjoy exploring new places. My next academic chapter is an exchange at EPFL in Lausanne, Switzerland, planned for spring 2027.</p><div className="v2-tags">{["Python","TypeScript","React / Next.js","SQL","Machine learning","R"].map(t=><span key={t}>{t}</span>)}</div></div></section>
        <footer className="v2-footer"><div><p className="v2-kicker">05 / CONNECT</p><h2>Let&apos;s build something.</h2><p>Open to conversations about engineering, research, and new ideas.</p></div><div className="v2-actions"><a className="v2-secondary" href="https://github.com/ardaedil">GitHub <ArrowUpRight size={16} aria-hidden="true"/></a><a className="v2-primary" href="/arda-edil-resume.pdf">Résumé <ArrowUpRight size={16} aria-hidden="true"/></a></div></footer>
        <div className="v2-bottom"><span>© {new Date().getFullYear()} Arda Edil</span><a href="#top">Back to top ↑</a></div>
      </div>
    </main>
  );
}
