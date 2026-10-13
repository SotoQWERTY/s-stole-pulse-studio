import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { CallButton, ContactButton, MapsButton } from "@/components/ContactButton";
import { PULSE_LINE_D } from "@/components/Pulse";
import { SectionLabel } from "@/components/Reveal";
import { site } from "@/content/site";
import { sectionNumber } from "@/content/sections";

export function GettingStarted() {
  const { start } = site;
  return (
    <section className="start section" id="empezar" aria-labelledby="start-title">
      <div className="container">
        <SectionLabel index={sectionNumber("empezar")} tone="light">{start.label}</SectionLabel>
        <h2 id="start-title" className="section-title" data-reveal>
          {start.title} <span>{start.emphasis}</span>
        </h2>
        <div className="steps-wrap">
          <svg className="steps-line" viewBox="0 0 1200 74" preserveAspectRatio="none" aria-hidden="true" data-reveal>
            <path d={`M0 40H${400 - 148}`} pathLength={1} />
            <path d={PULSE_LINE_D} transform="translate(252 0)" pathLength={1} />
            <path d="M512 40H800" pathLength={1} />
            <path d={PULSE_LINE_D} transform="translate(652 0)" pathLength={1} />
            <path d="M912 40H1200" pathLength={1} />
          </svg>
          <ol className="steps">
            {start.steps.map((step, index) => (
              <li key={step.title} className="step" data-reveal style={{ "--d": index } as CSSProperties}>
                <span className="step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {step.action === "contact" && (
                  <div className="step-actions">
                    <a className="text-link" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}<ArrowUpRight aria-hidden="true" /></a>
                    <CallButton className="btn-small" label={site.phone.value} />
                  </div>
                )}
                {step.action === "maps" && (
                  <div className="step-actions">
                    <MapsButton className="btn-small" label={site.address.street} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className="start-cta" data-reveal>
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
