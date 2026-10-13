import { ArrowDown, ArrowDownRight } from "lucide-react";
import { ContactButton } from "@/components/ContactButton";
import { SiteImage } from "@/components/SiteImage";
import { Pulse } from "@/components/Pulse";
import { site } from "@/content/site";
import { getImage } from "@/content/images";
import { isVisible } from "@/content/visibility";
export function Hero() {
  const image = getImage("training");
  const hasImage = image && isVisible(image);
  return <section className={`hero ${hasImage ? "hero-with-image" : "hero-type-only"}`} id="portada"><div className="hero-topline"><span className="micro"><span className="status-dot" />{site.hero.eyebrow}</span><span className="micro hero-location">CÓRDOBA, ESPAÑA</span></div><div className="hero-stage"><div className="hero-title"><p className="hero-pretitle">QUEREMOS SER</p><h1>TU <span>IMPULSO.</span></h1><Pulse className="hero-pulse" /></div>{hasImage && <div className="hero-photo"><span className="photo-corner"><ArrowDownRight /></span><SiteImage id="training" priority /><span className="photo-caption micro">EL MOVIMIENTO EMPIEZA EN TI</span></div>}</div><div className="hero-bottom"><div className="hero-description"><h2>{site.hero.subtitle}</h2><p>{site.hero.text}</p></div><div className="hero-actions"><ContactButton /><a className="discover-link" href="#entrenamientos">{site.hero.discover}<ArrowDown size={16} /></a></div></div><div className="hero-baseline"><span className="micro">{site.hero.footnote}</span><a href="#esencia" aria-label="Ir a nuestra esencia"><ArrowDown size={19} /></a><span className="micro">SIGUE TU RITMO</span></div></section>;
}