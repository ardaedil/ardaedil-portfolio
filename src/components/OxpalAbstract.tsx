import { ArrowUpRight } from "lucide-react";
import { oxpalPaper } from "../lib/portfolio-v2";

export default function OxpalAbstract({ compact = false }: { compact?: boolean }) {
  const Heading = compact ? "h4" : "h2";

  return (
    <section className={compact ? "ed-abstract" : "ed-case-section ed-abstract"} aria-labelledby="oxpal-abstract">
      <Heading id="oxpal-abstract">Abstract excerpt</Heading>
      <div className="ed-abstract-copy">
        <blockquote cite={oxpalPaper}>“we propose OxPal, a child-friendly biofeedback device and an accompanying application”</blockquote>
        <p>
          The authors describe a ball-shaped finger sensor that tracks heart rate variability
          and an app that turns that feedback into guided breathing exercises for children.
          The chapter also outlines a proposed evaluation.
        </p>
        <a className="ed-textlink" href={oxpalPaper}>Full abstract at Springer <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
