import { ArrowUpRight, ChevronDown } from "lucide-react";
import { oxpalPaper } from "../lib/portfolio-v2";

export default function OxpalAbstract({ compact = false }: { compact?: boolean }) {
  const excerpt = (
    <div className="ed-abstract-copy">
      <blockquote cite={oxpalPaper}>“we propose OxPal, a child-friendly biofeedback device and an accompanying application”</blockquote>
      <p>
        The authors describe a ball-shaped finger sensor that tracks heart rate variability
        and an app that turns that feedback into guided breathing exercises for children.
        The chapter also outlines a proposed evaluation.
      </p>
      <a className="ed-textlink" href={oxpalPaper}>Full abstract at Springer <ArrowUpRight size={15} aria-hidden="true" /></a>
    </div>
  );

  return compact ? (
    <details className="ed-abstract">
      <summary>Abstract excerpt <ChevronDown size={16} aria-hidden="true" /></summary>
      {excerpt}
    </details>
  ) : (
    <section className="ed-case-section ed-abstract" aria-labelledby="oxpal-abstract">
      <h2 id="oxpal-abstract">Abstract excerpt</h2>
      {excerpt}
    </section>
  );
}
