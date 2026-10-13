import { ArrowUpRight } from "lucide-react";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function Trainings() {
  return <section className="trainings section-pad" id="entrenamientos"><div className="training-intro"><div><span className="micro">{site.training.label}</span><h2>{site.training.title}<br /><span>{site.training.emphasis}</span></h2></div><p className="training-note">PERSONAL.<br />FUNCIONAL.<br /><span>SIEMPRE CON CRITERIO.</span></p></div><div className="training-list">{site.training.items.filter(item => isVisible(item)).map(item => <article key={item.number} className="training-item"><span className="training-number micro">/{item.number}</span><div><span className="micro training-tag">{item.tag}</span><h3>{item.name}</h3><p>{item.text}</p><a className="text-link" href={site.instagram} target="_blank" rel="noopener noreferrer">Hablemos de tu entrenamiento<ArrowUpRight size={17} /></a></div><SiteImage id={item.number === "01" ? "equipment" : "bosu"} className="training-image" /></article>)}</div></section>;
}