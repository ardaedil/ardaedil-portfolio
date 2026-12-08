import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

export type ProjectMedia = {src:string;alt:string;caption:string;fit:"contain"|"cover"};
const screenshots: Record<string, ProjectMedia> = {
 agentseo:{src:"/projects/agentseo-dashboard.png",alt:"AgentSEO application dashboard with seeded billing demo",caption:"Application screenshot · local seeded demo",fit:"cover"},
 paltune:{src:"/projects/paltune-landing.png",alt:"Paltune pilot landing page",caption:"Application screenshot · pilot landing page",fit:"cover"},
 "varlens-ai":{src:"/projects/varlens-workbench.png",alt:"VARLens AI clip analysis workbench",caption:"Application screenshot · local workbench",fit:"cover"},
 mariomind:{src:"/projects/mariomind-experiment.png",alt:"MarioMind experiment output",caption:"Experiment screenshot · source-generated result",fit:"contain"},
 "people-connect":{src:"/projects/people-connect-demo.png",alt:"People Connect demo using approved synthetic data",caption:"Application screenshot · approved synthetic demo",fit:"cover"},
 oxpal:{src:"/projects/oxpal-prototype.png",alt:"OxPal research prototype",caption:"Research prototype",fit:"contain"},
 "rag-stock-analyzer":{src:"/projects/rag-stock-analyzer.png",alt:"RAG Stock Analyzer application",caption:"Application screenshot",fit:"cover"}
};
const fallback: Record<string,ProjectMedia> = {
 agentseo:{src:"/projects/agentseo-stage-a.svg",alt:"AgentSEO Stage A baseline task success rates for three model providers",caption:"Stage A evaluation · baseline success by model",fit:"contain"},
 paltune:{src:"/projects/paltune-concept.webp",alt:"Paltune tennis grip product concept",caption:"Product concept illustration · pilot in development",fit:"cover"}
};
export function getProjectMedia(slug:string):ProjectMedia|undefined {
 const screenshot=screenshots[slug];
 return screenshot && existsSync(join(process.cwd(),"public",screenshot.src.slice(1))) ? screenshot : fallback[slug];
}
