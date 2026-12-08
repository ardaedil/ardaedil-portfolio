import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../../../src/lib/portfolio-v2";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({slug})=>({slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
 const {slug}=await params; const p=projects.find(p=>p.slug===slug);
 return p ? {title:p.title+" | Arda Edil",description:p.summary}: {};
}
export default async function ProjectPage({params}:Props) {
 const {slug}=await params; const p=projects.find(p=>p.slug===slug);
 if(!p) notFound();
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 return <main className="v2-shell editorial"><div className="v2-container v2-case">
 <Link href="/#projects" className="v2-secondary"><ArrowLeft size={16} aria-hidden="true"/> All work</Link>
 <header><p className="v2-kicker">{p.category} / {p.year}</p><h1>{p.title}<span className="v2-accent">.</span></h1><p className="v2-case-lede">{p.summary}</p><div className="v2-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></header>
 {p.slug==="agentseo"&&<figure><div className="ed-case-image"><Image src="/projects/agentseo-stage-a.svg" alt="AgentSEO Stage A baseline task success rates for three model providers" fill unoptimized className="object-contain" /></div><figcaption className="ed-media-caption">Stage A evaluation · baseline success by model</figcaption></figure>}
 {p.slug==="paltune"&&<figure><div className="ed-case-image paltune"><Image src="/projects/paltune-concept.webp" alt="Paltune tennis grip product concept" fill sizes="(max-width: 720px) 100vw, 850px" className="object-cover" /></div><figcaption className="ed-media-caption">Product concept · pilot in development</figcaption></figure>}
 {([["01 / THE PROBLEM",p.problem],["02 / THE APPROACH",p.approach],["03 / THE OUTCOME",p.outcome]] as const).map(([title,body])=><section key={title} className="v2-case-section"><h2>{title}</h2><p>{body}</p></section>)}
 {p.url&&<a className="v2-primary" href={p.url}>View project <ArrowUpRight size={16} aria-hidden="true"/></a>}
 <footer className="v2-case-next"><p className="v2-kicker">NEXT PROJECT</p><Link href={"/work/"+next.slug}>{next.title} <ArrowUpRight size={24} aria-hidden="true"/></Link></footer>
 </div></main>;
}
