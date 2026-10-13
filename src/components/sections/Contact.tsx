import { ContactButton } from "@/components/ContactButton";
import { Pulse } from "@/components/Pulse";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function Contact() {
  return <section className="contact section-pad" id="contacto"><span className="micro">{site.contact.label}</span><h2>{site.contact.title}</h2><div className="contact-bottom"><div><p>{site.contact.text}</p><ContactButton /></div><Pulse /></div><dl className="contact-details">{(["phone", "email", "address", "openingHours"] as const).map(key => { const field = site[key]; if (!field.value || !isVisible(field)) return null; return <div key={key}><dt>{{ phone: "Teléfono", email: "Correo electrónico", address: "Dirección", openingHours: "Horario" }[key]}</dt><dd>{field.value}{!field.confirmed && import.meta.env.DEV && <span className="pending">Por confirmar</span>}</dd></div>; })}</dl>{isVisible(site.maps) && <a className="text-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar</a>}</section>;
}