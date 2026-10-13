import { ArrowUpRight } from "lucide-react";
import { CallButton, ContactButton, MapsButton, hasMaps } from "@/components/ContactButton";
import { SectionLabel } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/content/site";
import { sectionNumber } from "@/content/sections";
import { isVisible, visibleImageIds } from "@/content/visibility";

type Channel = { label: string; value: string; href?: string; external?: boolean };

export function Contact() {
  const channels: Channel[] = [
    { label: "Instagram", value: site.instagramHandle, href: site.instagram, external: true },
  ];
  if (site.whatsapp.value && isVisible(site.whatsapp)) channels.push({ label: "WhatsApp", value: site.whatsapp.value, href: `https://wa.me/34${site.whatsapp.value.replace(/\D/g, "")}`, external: true });
  if (site.phone.value && isVisible(site.phone)) channels.push({ label: "Teléfono", value: site.phone.value, href: site.phone.href });
  if (site.email.value && isVisible(site.email)) channels.push({ label: "Correo", value: site.email.value, href: `mailto:${site.email.value}` });
  if (site.openingHours.value && isVisible(site.openingHours)) channels.push({ label: "Horario", value: site.openingHours.value });

  const hasPhoto = visibleImageIds(["exterior"]).length > 0;

  return (
    <section className={`contact section section-dark ${hasPhoto ? "" : "contact-no-media"}`} id="contacto" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-main">
          <SectionLabel index={sectionNumber("contacto")}>{site.contact.label}</SectionLabel>
          <h2 id="contact-title" className="section-title" data-reveal>
            {site.contact.title} <span>{site.contact.emphasis}</span>
          </h2>
          <p className="contact-text" data-reveal>{site.contact.text}</p>
          {isVisible(site.address) && (
            <address className="contact-address" data-reveal>
              <span className="contact-address-label">Dirección</span>
              <span className="contact-address-street">{site.address.street}</span>
              <span>{site.address.postalCode} {site.address.city}</span>
            </address>
          )}
          <div className="contact-actions" data-reveal>
            <ContactButton />
            <CallButton />
            <MapsButton />
          </div>
        </div>
        <div className="contact-side">
          {hasPhoto && <SiteImage id="exterior" className="contact-photo" caption sizes="(max-width: 767px) 90vw, 420px" />}
          <dl className="channels" data-reveal>
            {channels.map(channel => (
              <div key={channel.label} className="channel">
                <dt>{channel.label}</dt>
                <dd>
                  {channel.href
                    ? <a href={channel.href} {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{channel.value}<ArrowUpRight aria-hidden="true" /></a>
                    : channel.value}
                </dd>
              </div>
            ))}
            {hasMaps() && (
              <div className="channel">
                <dt>Mapa</dt>
                <dd><a href={site.maps.url} target="_blank" rel="noopener noreferrer">Abrir en Google Maps<ArrowUpRight aria-hidden="true" /></a></dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
