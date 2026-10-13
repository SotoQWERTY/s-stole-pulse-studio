import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function Footer() {
  return <footer className="site-footer" id="pie"><div className="footer-main"><a href="/#contenido" aria-label="SÍSTOLE, volver al inicio"><img src={site.logo} alt="SÍSTOLE Entrenamiento Funcional" width="225" height="225" /></a><span className="micro">{site.location}</span><a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}<ArrowUpRight size={17} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SÍSTOLE</span>{isVisible(site.legal) && <nav aria-label="Información legal">{site.legal.pages.map(page => <Link key={page.path} to={page.path}>{page.title}</Link>)}<span className="pending">Por confirmar</span></nav>}<a href="/#contenido">Volver arriba ↑</a></div></footer>;
}