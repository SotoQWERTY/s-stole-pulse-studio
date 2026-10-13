import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SistoleLogo } from "@/components/brand/SistoleLogo";
import { DraftNote } from "@/components/Reveal";
import { visibleNavigation } from "@/components/sections/Header";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";

export function Footer() {
  return (
    <footer className="site-footer" id="pie">
      <div className="container footer-grid">
        <a className="footer-logo" href="/#portada" aria-label="SÍSTOLE, volver al inicio">
          <SistoleLogo title="" />
        </a>
        <div className="footer-col">
          <p className="footer-heading">Visítanos</p>
          {isVisible(site.address) && <p>{site.address.street}<br />{site.address.postalCode} {site.address.city}</p>}
          {isVisible(site.maps) && <a className="footer-link" href={site.maps.url} target="_blank" rel="noopener noreferrer">Cómo llegar<ArrowUpRight aria-hidden="true" /></a>}
        </div>
        <div className="footer-col">
          <p className="footer-heading">Contacto</p>
          {isVisible(site.phone) && site.phone.value && <a className="footer-link" href={site.phone.href}>{site.phone.value}</a>}
          <a className="footer-link" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}<ArrowUpRight aria-hidden="true" /></a>
        </div>
        <nav className="footer-col" aria-label="Secciones">
          <p className="footer-heading">Secciones</p>
          {visibleNavigation().map(item => <a key={item.id} className="footer-link" href={`/#${item.id}`}>{item.label}</a>)}
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SÍSTOLE · {site.tagline.join(" · ")}</span>
        {isVisible(site.legal) && (
          <nav aria-label="Información legal" className="footer-legal">
            {site.legal.pages.map(page => <Link key={page.path} to={page.path}>{page.title}</Link>)}
            <DraftNote />
          </nav>
        )}
        <a href="/#portada" className="footer-top">Volver arriba <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
