import { SiteImage } from "@/components/SiteImage";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function Team() {
  if (!isVisible(site.team)) return null;
  return <section className="team section-pad" id="equipo"><div className="team-layout"><SiteImage id="team" className="team-photo" /><div><span className="micro">{site.team.label}<span className="pending">Por confirmar</span></span><h2>{site.team.title}<br /><span>{site.team.emphasis}</span></h2><div className="team-people">{site.team.people.filter(person => isVisible(person)).map(person => <article key={person.name}><h3>{person.name}</h3><p>{person.qualification}</p>{!person.confirmed && import.meta.env.DEV && <span className="pending">Por confirmar</span>}</article>)}</div></div></div></section>;
}