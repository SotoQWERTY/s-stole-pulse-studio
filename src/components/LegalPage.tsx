import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function LegalPage({ pageIndex }: { pageIndex: number }) {
 const page = site.legal.pages[pageIndex];
 if (!page) return null;
 return <><Header /><main id="contenido" className="legal-page">{isVisible(site.legal) ? <><span className="micro">SÍSTOLE / INFORMACIÓN LEGAL<span className="pending">Por confirmar</span></span><h1>{page.title}</h1><p>Contenido pendiente de completar y revisar con los datos del titular del centro. Esta página no constituye un texto legal definitivo.</p>{page.sections.map(title => <section key={title}><h2>{title}</h2><p>Por confirmar con el centro.</p></section>)}</> : <><h1>Información no disponible</h1><a className="text-link" href="/">Volver a SÍSTOLE</a></>}</main><Footer /></>;
}
