import { ArrowRight } from "lucide-react";

export default function CaseForgePipeline() {
  return (
    <figure className="ed-pipeline" aria-labelledby="caseforge-title">
      <figcaption>
        <p className="ed-label">CaseForge · BGTS internship</p>
        <h4 id="caseforge-title">From RFP requirements to proposal evidence</h4>
      </figcaption>
      <ol className="ed-pipeline-flow" role="list">
        <li>
          <p className="ed-label">Input</p>
          <strong>RFP requirements</strong>
          <p>Capabilities the proposal needs to demonstrate.</p>
          <ArrowRight size={15} aria-hidden="true" />
        </li>
        <li className="ed-pipeline-contribution">
          <p className="ed-label">My contribution</p>
          <strong>Librarian module</strong>
          <p>Matches requirements to past engagements and ranks the evidence.</p>
          <ArrowRight size={15} aria-hidden="true" />
        </li>
        <li>
          <p className="ed-label">Output</p>
          <strong>Ranked matches</strong>
          <p>Relevant engagements with a rationale for each match.</p>
        </li>
      </ol>
      <p className="ed-pipeline-note">I defined the JSON interfaces and added input validation, error handling, and unit tests.</p>
    </figure>
  );
}
