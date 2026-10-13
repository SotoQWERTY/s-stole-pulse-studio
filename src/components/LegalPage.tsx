import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { DraftNote } from "@/components/Reveal";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";

export function LegalPage({ pageIndex }: { pageIndex: number }) {
  const page = site.legal.pages[pageIndex];
  if (!page) return null;
  return (
    <>
      <Header />
      <main id="contenido" className="legal-page container">
        {isVisible(site.legal) ? (
          <>
            <p className="section-label section-label-dark"><span>SÍSTOLE · Información legal</span><DraftNote /></p>
            <h1>{page.title}</h1>
            <p className="legal-lead">Contenido pendiente de completar y revisar con los datos del titular del centro. Esta página no constituye un texto legal definitivo.</p>
            {page.sections.map(title => (
              <section key={title}>
                <h2>{title}</h2>
                <p>Por confirmar con el centro.</p>
              </section>
            ))}
          </>
        ) : (
          <>
            <h1>Información no disponible</h1>
            <a className="text-link" href="/">Volver a SÍSTOLE</a>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
