import { useEffect, useState, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SistoleLogo } from "@/components/brand/SistoleLogo";
import { ContactButton, CallButton } from "@/components/ContactButton";
import { site } from "@/content/site";
import { hasVisibleImages, isVisible } from "@/content/visibility";

export function visibleNavigation() {
  return site.navigation.filter(item => {
    if (item.section === "space") return hasVisibleImages("space");
    if (item.section === "team") return site.team.people.some(person => isVisible(person));
    return isVisible(item);
  });
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigation = visibleNavigation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} data-hero-item style={{ "--i": 0 } as CSSProperties}>
        <div className="header-inner">
          <a className="header-logo" href="/#portada" aria-label="SÍSTOLE, ir al inicio">
            <SistoleLogo descriptor={false} title="" />
          </a>
          <nav className="desktop-nav" aria-label="Navegación principal">
            {navigation.map(item => <a key={item.id} href={`/#${item.id}`}>{item.label}</a>)}
          </nav>
          <div className="header-actions">
            <ContactButton compact className="header-cta" />
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button type="button" className="icon-button menu-trigger" aria-label="Abrir menú"><Menu aria-hidden="true" /></button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Content className="mobile-menu" aria-describedby={undefined}>
                  <Dialog.Title className="sr-only">Menú de navegación</Dialog.Title>
                  <div className="mobile-menu-top">
                    <SistoleLogo className="mobile-menu-logo" descriptor={false} title="SÍSTOLE" />
                    <Dialog.Close asChild>
                      <button type="button" className="icon-button" aria-label="Cerrar menú"><X aria-hidden="true" /></button>
                    </Dialog.Close>
                  </div>
                  <nav aria-label="Navegación móvil" className="mobile-menu-nav">
                    {navigation.map((item, index) => (
                      <a key={item.id} href={`/#${item.id}`} onClick={() => setOpen(false)} style={{ "--i": index } as CSSProperties}>
                        <span className="mobile-menu-index">0{index + 1}</span>
                        <span>{item.label}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ))}
                  </nav>
                  <div className="mobile-menu-footer">
                    <ContactButton />
                    <CallButton label={site.phone.value} />
                    <p className="mobile-menu-meta">{site.address.value}</p>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
    </>
  );
}
