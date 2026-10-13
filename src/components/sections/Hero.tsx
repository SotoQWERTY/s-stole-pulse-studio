import type { CSSProperties } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { PulseMark } from "@/components/brand/SistoleLogo";
import { CallButton, ContactButton, hasMaps } from "@/components/ContactButton";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/content/site";
import { visibleImageIds } from "@/content/visibility";

const item = (i: number) => ({ "data-hero-item": true, style: { "--i": i } as CSSProperties });

export function Hero() {
  const photos = visibleImageIds(["training", "bosu"]);
  const hasPhotos = photos.length > 0;
  return (
    <section className={`hero ${hasPhotos ? "hero-with-media" : "hero-type-only"}`} id="portada" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow" {...item(1)}><span className="eyebrow-dot" aria-hidden="true" />{site.hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-top" {...item(2)}>{site.hero.titleTop}</span>
            <span className="hero-title-bottom" {...item(3)}>
              {site.hero.titleBottom}<em>.</em>
            </span>
          </h1>
          <p className="hero-lead" {...item(4)}>{site.hero.lead}</p>
          <div className="hero-actions" {...item(5)}>
            <ContactButton />
            <CallButton label={`Llamar · ${site.phone.value}`} />
          </div>
          <dl className="hero-facts" {...item(6)}>
            <div><dt>Modalidades</dt><dd>Personal · Funcional</dd></div>
            <div>
              <dt>Dónde</dt>
              <dd>{hasMaps() ? <a href={site.maps.url} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" />{site.address.street}, {site.address.city}</a> : site.address.city}</dd>
            </div>
            <div className="hero-facts-tagline"><dt className="sr-only">Lema</dt><dd>{site.tagline.join(" · ")}</dd></div>
          </dl>
        </div>

        <div className="hero-art" {...item(3)}>
          <PulseMark className="hero-pulse" />
          {hasPhotos && (
            <div className="hero-media">
              <SiteImage id="training" priority className="hero-photo hero-photo-main" sizes="(max-width: 767px) 62vw, 360px" />
              <SiteImage id="bosu" className="hero-photo hero-photo-detail" sizes="(max-width: 767px) 38vw, 220px" />
              <p className="hero-media-caption"><span aria-hidden="true">●</span> {site.hero.caption}</p>
            </div>
          )}
        </div>
      </div>
      <a className="hero-scroll" href="#esencia" aria-label="Ir a nuestra esencia" {...item(7)}>
        <span>Descubre SÍSTOLE</span>
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
