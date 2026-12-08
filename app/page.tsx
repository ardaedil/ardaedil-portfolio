import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { projects, experience, leadership } from "../src/lib/portfolio-v2";
import { getProjectMedia } from "../src/lib/project-media";


export default function Home() {
  const featured = projects.filter(p => getProjectMedia(p.slug));
  const remaining = projects.filter(p => !getProjectMedia(p.slug));
  return <main id="top" className="v2-shell editorial">
    <a href="#content" className="v2-skip">Skip to content</a>
    <header className="ed-nav"><div className="ed-wrap ed-nav-inner">
      <Link href="/" className="ed-wordmark">arda<span>edil.</span></Link>
      <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#research">Research</a><a href="#leadership">Leadership</a><a href="#about">About</a></nav>
      <a className="ed-resume" href="/arda-edil-resume.pdf">Résumé <ArrowUpRight size={15} aria-hidden="true"/></a>
    </div></header>
    <div id="content" className="ed-wrap">
      <section className="ed-hero" aria-labelledby="hero-title">
        <div className="ed-intro">
          <p className="ed-eyebrow"><span className="ed-dot"/> Ann Arbor, Michigan <span className="ed-separator">/</span> EPFL exchange · Spring 2027</p>
          <h1 id="hero-title">Arda Edil<span>.</span></h1>
          <p className="ed-statement">Building reliable software.<br/>Exploring intelligent systems.</p>
          <p className="ed-lede">I&apos;m a Computer Science student at the University of Michigan, working across software engineering, applied AI, research, and entrepreneurship.</p>
          <div className="ed-actions"><a className="ed-primary" href="#projects">Selected work <ArrowDown size={16} aria-hidden="true"/></a><a className="ed-textlink" href="/arda-edil-resume.pdf">View résumé <ArrowUpRight size={16} aria-hidden="true"/></a><a className="ed-github" href="https://github.com/ardaedil" aria-label="GitHub profile"><Github size={21} aria-hidden="true"/></a></div>
        </div>
        <div className="ed-photo"><div className="ed-photo-image"><Image src="/headshot.jpg" alt="Arda Edil" fill priority sizes="(max-width: 720px) 200px, 280px" className="object-cover"/></div><p>Engineer · Researcher · Builder</p></div>
      </section>
      <section id="projects" className="ed-section">
        <div className="ed-section-title"><div><p className="ed-eyebrow">01 / Portfolio</p><h2>Selected work</h2></div><p>Selected projects in AI infrastructure, software, and product engineering.</p></div>
        <div className="ed-feature-grid">
          {featured.map(p=>{const m=getProjectMedia(p.slug)!;return <article key={p.slug} className="ed-feature"><Link id={"project-"+p.slug} href={"/work/"+p.slug} className="ed-feature-link">
            <div className={"ed-media ed-media-"+p.slug}><Image src={m.src} alt={m.alt} fill unoptimized sizes="(max-width: 720px) 100vw, 50vw" className={m.fit === "contain" ? "object-contain" : "object-cover"}/></div>
            <p className="ed-media-caption">{m.caption}</p><div className="ed-feature-meta"><span>{p.category}</span><span>{p.year}</span></div>
            <div className="ed-project-heading"><h3>{p.title}</h3><ArrowUpRight size={25} aria-hidden="true"/></div><p className="ed-project-copy">{p.summary}</p>
            <p className="ed-stack">{p.stack.join(" / ")}</p>
          </Link></article>})}
        </div>
        {remaining.length > 0 && <div className="ed-more-title"><h3>More projects</h3><span>{remaining.length} additional projects</span></div>}
        <div className="ed-project-list">{remaining.map((p,i)=><Link key={p.slug} id={"project-"+p.slug} href={"/work/"+p.slug} className="ed-project-row"><span className="ed-index">{String(i+featured.length+1).padStart(2,"0")}</span><div><span className="ed-category">{p.category} · {p.year}</span><h3>{p.title}</h3></div><p>{p.summary}</p><ArrowUpRight size={20} aria-hidden="true"/></Link>)}</div>
      </section>
      <section id="experience" className="ed-section">
        <div className="ed-section-title"><div><p className="ed-eyebrow">02 / Work experience</p><h2>Work experience</h2></div><p>Engineering internships and client-facing software projects.</p></div>
        <div className="ed-experience">{experience.map(e=><article key={e.org}><span className="ed-index">{e.period}</span><div><h3>{e.org}</h3><p className="ed-role">{e.role}</p><p className="ed-context">{e.context}</p></div><p>{e.detail}</p></article>)}</div>
      </section>
      <section id="research" className="ed-section">
        <div className="ed-section-title"><div><p className="ed-eyebrow">03 / Research</p><h2>Research &amp; curiosity</h2></div><p>Exploring intelligent systems and the people who use them.</p></div>
        <div className="ed-research"><article><p className="ed-eyebrow">Publication / 2024</p><h3>OxPal &amp; human-centered computing</h3><p>Physiological sensing, interactive biofeedback, and guided breathing. Presented at HCI International 2024.</p><Link className="ed-textlink" href="/work/oxpal">Read case study <ArrowUpRight size={16} aria-hidden="true"/></Link></article><article><p className="ed-eyebrow">Current interests</p><h3>Learning systems &amp; computation</h3><p>Machine learning, reinforcement learning, quantum computing, and human-centered systems.</p><Link className="ed-textlink" href="/work/mariomind">Explore RL work <ArrowUpRight size={16} aria-hidden="true"/></Link></article></div>
      </section>
      <section id="leadership" className="ed-section"><div className="ed-section-title"><div><p className="ed-eyebrow">04 / Campus involvement</p><h2>Leadership &amp; organizations</h2></div><p>Building teams, supporting student communities, and connecting engineering with sport.</p></div><div className="ed-leadership">{leadership.map(l=><article key={l.org}><p className="ed-eyebrow">{l.role}</p><h3>{l.org}</h3><p>{l.detail}</p></article>)}</div></section>
      <section id="about" className="ed-section ed-about"><div><p className="ed-eyebrow">05 / About</p><h2>Beyond the code.</h2></div><div><p>I study Computer Science at the University of Michigan with a minor in Business Administration. I enjoy working at the intersection of software engineering, applied AI, and entrepreneurship.</p><p>Outside engineering, I serve as president of the Turkish Student Association and treasurer of Michigan Sports Engineering and Technology (M-SET). I am also involved in Innovation for Impact, a student technology consulting club, and enjoy futsal and tennis. My next academic chapter is an exchange at EPFL in Lausanne, Switzerland, planned for spring 2027.</p><p className="ed-stack">Python / TypeScript / React / SQL / Machine learning / R</p></div></section>
      <footer className="ed-footer"><div><p className="ed-eyebrow">06 / Connect</p><h2>Let&apos;s build something.</h2><p>Open to conversations about engineering, research, and new ideas.</p></div><div className="ed-actions"><a className="ed-textlink" href="https://github.com/ardaedil">GitHub <ArrowUpRight size={16} aria-hidden="true"/></a><a className="ed-primary" href="/arda-edil-resume.pdf">Résumé <ArrowUpRight size={16} aria-hidden="true"/></a></div></footer>
      <div className="ed-bottom"><span>© {new Date().getFullYear()} Arda Edil</span><a href="#top">Back to top ↑</a></div>
    </div>
  </main>;
}
