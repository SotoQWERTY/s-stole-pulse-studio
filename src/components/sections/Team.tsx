import type { CSSProperties } from "react";
import { DraftNote, SectionLabel } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/content/site";
import { sectionNumber } from "@/content/sections";
import { isVisible } from "@/content/visibility";

export function Team() {
  const people = site.team.people.filter(person => isVisible(person));
  if (!people.length) return null;
  return (
    <section className="team section section-dark" id="equipo" aria-labelledby="team-title">
      <div className="container team-grid">
        <div className="team-intro">
          <SectionLabel index={sectionNumber("equipo")}>{site.team.label}</SectionLabel>
          <h2 id="team-title" className="section-title" data-reveal>
            {site.team.title} <span>{site.team.emphasis}</span>
          </h2>
          <p className="team-text" data-reveal>{site.team.text}</p>
          <SiteImage id="team" className="team-ambient" sizes="(max-width: 767px) 70vw, 300px" />
        </div>
        <ul className="people">
          {people.map((person, index) => (
            <li key={person.name} className="person" data-reveal style={{ "--d": index } as CSSProperties}>
              <div className="person-portrait">
                {person.photo
                  ? <img src={person.photo} alt={`Retrato de ${person.name}`} loading="lazy" />
                  : <span className="person-monogram" aria-hidden="true">{person.initials}</span>}
                {!person.photo && <DraftNote>Retrato pendiente</DraftNote>}
              </div>
              <div className="person-info">
                <h3>{person.name}</h3>
                <p className="person-role">{person.qualification}</p>
                {person.bio && <p className="person-bio">{person.bio}</p>}
                {!person.confirmed && <DraftNote />}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
