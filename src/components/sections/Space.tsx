import { useEffect, useRef, useState, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { MapsButton } from "@/components/ContactButton";
import { SectionLabel } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { getImage } from "@/content/images";
import { site } from "@/content/site";
import { sectionNumber } from "@/content/sections";
import { visibleImageIds } from "@/content/visibility";

/** Orden de la galería; las áreas de la retícula están en styles.css (.gallery-tile-1…5). */
const GALLERY = ["racks", "equipment", "reception", "exterior", "training"] as const;

export function Space() {
  const gallery = visibleImageIds(GALLERY);
  const [selected, setSelected] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);

  const move = (delta: number) => setSelected(current => (current === null ? 0 : (current + delta + gallery.length) % gallery.length));

  // Precarga las fotos vecinas del visor.
  useEffect(() => {
    if (selected === null) return;
    [selected - 1, selected + 1].forEach(index => {
      const image = getImage(gallery[(index + gallery.length) % gallery.length] ?? "");
      if (image) new Image().src = image.src;
    });
  }, [selected, gallery]);

  if (!gallery.length) return null;
  const current = selected !== null ? getImage(gallery[selected] ?? "") : undefined;

  return (
    <section className="space section section-graphite" id="espacio" aria-labelledby="space-title">
      <div className="container">
        <div className="space-head">
          <div>
            <SectionLabel index={sectionNumber("espacio")}>{site.space.label}</SectionLabel>
            <h2 id="space-title" className="section-title" data-reveal>
              {site.space.title} <span>{site.space.emphasis}</span>
            </h2>
          </div>
          <div className="space-intro" data-reveal>
            <p>{site.space.text}</p>
            <MapsButton label={site.space.cta} />
          </div>
        </div>

        <Dialog.Root open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
          <ul className="gallery">
            {gallery.map((id, index) => {
              const image = getImage(id);
              if (!image) return null;
              return (
                <li key={id} className={`gallery-tile gallery-tile-${index + 1}`} data-reveal style={{ "--d": index } as CSSProperties}>
                  <button type="button" className="gallery-button" onClick={() => setSelected(index)} aria-label={`Ampliar fotografía: ${image.caption}`}>
                    <SiteImage id={id} sizes="(max-width: 767px) 50vw, 360px" />
                    <span className="gallery-caption">
                      <span>{image.caption}</span>
                      <Plus aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <Dialog.Portal>
            <Dialog.Overlay className="lightbox-overlay" />
            <Dialog.Content
              className="lightbox"
              aria-describedby={undefined}
              onKeyDown={event => {
                if (event.key === "ArrowLeft") move(-1);
                if (event.key === "ArrowRight") move(1);
              }}
            >
              <Dialog.Title className="sr-only">Fotografías de las instalaciones de SÍSTOLE</Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" className="icon-button lightbox-close" aria-label="Cerrar visor"><X aria-hidden="true" /></button>
              </Dialog.Close>
              {current && selected !== null && (
                <>
                  <div
                    className="lightbox-stage"
                    onTouchStart={event => { touchStart.current = event.touches[0]?.clientX ?? null; }}
                    onTouchEnd={event => {
                      const start = touchStart.current;
                      const end = event.changedTouches[0]?.clientX;
                      touchStart.current = null;
                      if (start === null || end === undefined || Math.abs(end - start) < 40) return;
                      move(end < start ? 1 : -1);
                    }}
                  >
                    <SiteImage key={current.id} id={current.id} className="lightbox-image" sizes="(max-width: 767px) 92vw, 620px" />
                  </div>
                  <div className="lightbox-bar">
                    <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Fotografía anterior"><ArrowLeft aria-hidden="true" /></button>
                    <p aria-live="polite">
                      <span className="lightbox-caption">{current.caption}</span>
                      <span className="lightbox-count">{String(selected + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
                    </p>
                    <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Fotografía siguiente"><ArrowRight aria-hidden="true" /></button>
                  </div>
                </>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
}
