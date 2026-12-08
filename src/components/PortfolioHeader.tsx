import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const sections = [
  ["projects", "Work"],
  ["experience", "Experience"],
  ["research", "Research"],
  ["leadership", "Leadership"],
  ["about", "About"],
];

export default function PortfolioHeader({ home = false }: { home?: boolean }) {
  return (
    <>
      <a href="#content" className="ed-skip">Skip to content</a>
      <header className="ed-nav" id="top">
        <div className="ed-wrap ed-nav-inner">
          <Link href="/" className="ed-wordmark">Arda Edil<span>.</span></Link>
          <nav aria-label="Main navigation">
            {sections.map(([id, label]) => (
              <Link key={id} href={`${home ? "" : "/"}#${id}`}>{label}</Link>
            ))}
          </nav>
          <a className="ed-resume" href="/arda-edil-resume.pdf">
            Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>
    </>
  );
}
