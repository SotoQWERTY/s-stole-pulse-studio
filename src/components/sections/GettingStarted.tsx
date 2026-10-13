import { site } from "@/content/site";
export function GettingStarted() {
  return <section className="getting-started section-pad"><span className="micro">{site.start.label}</span><h2>{site.start.title}</h2><div className="steps">{site.start.steps.map((step, index) => <article key={step.title}><span className="step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>;
}