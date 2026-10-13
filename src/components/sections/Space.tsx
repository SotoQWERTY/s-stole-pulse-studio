import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteImage } from "@/components/SiteImage";
import { images } from "@/content/images";
import { isVisible } from "@/content/visibility";
import { site } from "@/content/site";
export function Space() {
  const gallery = images.filter(image => image.section === "space" && isVisible(image));
  const [selected, setSelected] = useState<number | null>(null);
  if (!gallery.length) return null;
  const move = (delta: number) => setSelected(current => current === null ? 0 : (current + delta + gallery.length) % gallery.length);
  return <section className="space section-pad" id="espacio"><div className="space-heading"><div><span className="micro">{site.space.label}{import.meta.env.DEV && site.space.status === "provisional" && <span className="pending">Por confirmar</span>}</span><h2>{site.space.title}<br /><span>{site.space.emphasis}</span></h2></div><p>{site.space.text}</p></div><Dialog.Root open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><div className="space-gallery">{gallery.map((image, index) => <Button key={image.id} variant="editorial" className={`gallery-trigger gallery-${index}`} onClick={() => setSelected(index)} aria-label={`Ampliar: ${image.alt}`}><SiteImage id={image.id} /><span className="gallery-expand"><Expand size={18} /></span></Button>)}</div><Dialog.Portal><Dialog.Overlay className="modal-overlay" /><Dialog.Content className="gallery-dialog" aria-describedby={undefined} onKeyDown={event => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }}><Dialog.Title className="sr-only">Fotografías del centro SÍSTOLE</Dialog.Title><Dialog.Close asChild><Button variant="tool" className="gallery-close" aria-label="Cerrar fotografía"><X /></Button></Dialog.Close>{selected !== null && gallery[selected] && <><SiteImage id={gallery[selected].id} className="lightbox-image" /><div className="lightbox-bottom"><Button variant="tool" onClick={() => move(-1)} aria-label="Fotografía anterior"><ArrowLeft /></Button><p>{gallery[selected].alt}<span className="micro">{selected + 1} / {gallery.length}</span></p><Button variant="tool" onClick={() => move(1)} aria-label="Fotografía siguiente"><ArrowRight /></Button></div></>}</Dialog.Content></Dialog.Portal></Dialog.Root></section>;
}