import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactButton } from "@/components/ContactButton";
import { site } from "@/content/site";
import { images } from "@/content/images";
import { isVisible } from "@/content/visibility";
export function Header() {
  const [open, setOpen] = useState(false);
  const navigation = site.navigation.filter(item => item.id === "espacio" ? isVisible({ status: images.some(image => image.section === "space" && isVisible(image)) ? "confirmed" : "provisional" }) : isVisible(item));
  return <><a className="skip-link" href="#contenido">Saltar al contenido</a><header className="site-header"><a className="logo-link" href="/#contenido" aria-label="SÍSTOLE, inicio"><img src={site.logo} alt="SÍSTOLE Entrenamiento Funcional" width="225" height="225" /></a><nav className="desktop-nav" aria-label="Navegación principal">{navigation.map(item => <a key={item.id} href={`/#${item.id}`}>{item.label}</a>)}</nav><div className="header-contact"><ContactButton compact /></div><Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><Button variant="tool" className="menu-trigger" aria-label="Abrir menú"><Menu /></Button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="mobile-menu" aria-describedby={undefined}><Dialog.Title className="sr-only">Menú de navegación</Dialog.Title><div className="menu-top"><img src={site.logo} alt="SÍSTOLE" width="225" height="225" /><Dialog.Close asChild><Button variant="tool" aria-label="Cerrar menú"><X /></Button></Dialog.Close></div><nav aria-label="Navegación móvil">{navigation.map((item, index) => <a key={item.id} href={`/#${item.id}`} onClick={() => setOpen(false)}><span>0{index + 1}</span>{item.label}<ArrowUpRight /></a>)}</nav><ContactButton /><p className="micro">{site.location}</p></Dialog.Content></Dialog.Portal></Dialog.Root></header></>;
}