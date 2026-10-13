import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function ContactButton({ compact = false }: { compact?: boolean }) {
  const whatsapp = site.whatsapp.value && isVisible(site.whatsapp);
  return <Button asChild variant="brand" className={compact ? "contact-button compact" : "contact-button"}><a href={whatsapp ? `https://wa.me/${site.whatsapp.value.replace(/\D/g, "")}` : site.instagram} target="_blank" rel="noopener noreferrer">{whatsapp ? site.contact.whatsappCta : site.contact.cta}<ArrowUpRight aria-hidden="true" /></a></Button>;
}