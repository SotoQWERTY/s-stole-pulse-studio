import type { CSSProperties } from "react";
import { Pulse } from "@/components/Pulse";
import { SectionLabel } from "@/components/Reveal";
import { site } from "@/content/site";
import { sectionNumber } from "@/content/sections";
import { isVisible } from "@/content/visibility";

export function Essence() {
  const { essence } = site;
  const pillars = essence.pillars.filter(pillar => isVisible(pillar));
  return (
    <section className="essence section" id="esencia" aria-labelledby="essence-title">
      <div className="container">
        <SectionLabel index={sectionNumber("esencia")} tone="light">{essence.label}</SectionLabel>
        <div className="essence-grid">
          <div className="essence-head">
            <h2 id="essence-title" className="essence-title" data-reveal>
              {essence.title.map((word, index) => <span key={word} style={{ "--d": index } as CSSProperties}>{word}</span>)}
            </h2>
            <p className="essence-slogan" data-reveal>
              <Pulse className="essence-pulse" />
              <span>{site.slogan}</span>
            </p>
          </div>
          <div className="essence-body">
            <p className="essence-intro" data-reveal>{essence.intro}</p>
            <ol className="pillars">
              {pillars.map((pillar, index) => (
                <li key={pillar.title} className="pillar" data-reveal style={{ "--d": index } as CSSProperties}>
                  <span className="pillar-number" aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
