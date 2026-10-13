import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const hasWhatsapp = () => Boolean(site.whatsapp.value && isVisible(site.whatsapp));
export const hasPhone = () => Boolean(site.phone.value && isVisible(site.phone));
export const hasMaps = () => isVisible(site.maps);

/** CTA principal: WhatsApp si está confirmado; si no, Instagram. */
export function ContactButton({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const whatsapp = hasWhatsapp();
  const href = whatsapp ? `https://wa.me/34${site.whatsapp.value.replace(/\D/g, "")}` : site.instagram;
  return (
    <a className={`btn btn-primary ${compact ? "btn-compact" : ""} ${className}`} href={href} {...external}>
      <span>{whatsapp ? site.contact.whatsappCta : site.contact.cta}</span>
      <ArrowUpRight aria-hidden="true" className="btn-icon" />
    </a>
  );
}

export function CallButton({ className = "", label = site.contact.callCta, iconOnly = false }: { className?: string; label?: string; iconOnly?: boolean }) {
  if (!hasPhone()) return null;
  return (
    <a className={`btn btn-ghost ${iconOnly ? "btn-icon-only" : ""} ${className}`} href={site.phone.href} aria-label={iconOnly ? `Llamar al ${site.phone.value}` : undefined}>
      <Phone aria-hidden="true" className="btn-icon" />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}

export function MapsButton({ className = "", label = site.contact.mapsCta }: { className?: string; label?: string }) {
  if (!hasMaps()) return null;
  return (
    <a className={`btn btn-ghost ${className}`} href={site.maps.url} {...external}>
      <MapPin aria-hidden="true" className="btn-icon" />
      <span>{label}</span>
    </a>
  );
}
