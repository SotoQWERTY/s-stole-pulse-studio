import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/content/site";
import { sectionNumber } from "@/content/sections";
import { isVisible, visibleImageIds } from "@/content/visibility";

export function Trainings() {
  const { training } = site;
  const items = training.items.filter(item => isVisible(item));
  return (
    <section className="trainings section section-dark" id="entrenamientos" aria-labelledby="trainings-title">
      <div className="container">
        <SectionLabel index={sectionNumber("entrenamientos")}>{training.label}</SectionLabel>
        <div className="trainings-head">
          <h2 id="trainings-title" className="section-title" data-reveal>
            {training.title} <span>{training.emphasis}</span>
          </h2>
          <p data-reveal>{training.intro}</p>
        </div>
        <div className="training-list">
          {items.map((item, index) => {
            const photos = visibleImageIds(item.images);
            return (
              <article key={item.id} className={`training ${index % 2 ? "training-reverse" : ""} ${photos.length ? "" : "training-no-media"}`} aria-labelledby={`training-${item.id}`}>
                <div className="training-media" data-reveal>
                  <span className="training-number" aria-hidden="true">{item.number}</span>
                  {photos[0] && <SiteImage id={photos[0]} className="training-photo-main" sizes="(max-width: 767px) 80vw, 440px" />}
                  {photos[1] && <SiteImage id={photos[1]} className="training-photo-second" sizes="(max-width: 767px) 44vw, 240px" />}
                </div>
                <div className="training-copy" data-reveal>
                  <p className="kicker">{item.kicker}</p>
                  <h3 id={`training-${item.id}`}>{item.name}</h3>
                  <p className="training-text">{item.text}</p>
                  <ul className="benefits">
                    {item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
                  </ul>
                  <a className="text-link" href={site.instagram} target="_blank" rel="noopener noreferrer">
                    {item.cta}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
