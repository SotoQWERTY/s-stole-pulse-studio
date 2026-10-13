import { Pulse } from "@/components/Pulse";
import { site } from "@/content/site";
export function Manifesto() {
  return <section className="manifesto section-pad" id="esencia"><div className="section-heading"><span className="micro">{site.manifesto.label}</span><Pulse /></div><div className="manifesto-layout"><h2>{site.manifesto.title}<br /><span>{site.manifesto.emphasis}</span></h2><div className="manifesto-copy"><span className="small-rule" /><p>{site.manifesto.text}</p><span className="micro">SÍSTOLE · ENTRENAMIENTO FUNCIONAL</span></div></div></section>;
}