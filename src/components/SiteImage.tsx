import { getImage } from "@/content/images";
import { isVisible } from "@/content/visibility";
export function SiteImage({ id, className = "", priority = false }: { id: string; className?: string; priority?: boolean }) {
  const image = getImage(id);
  if (!image || !isVisible(image)) return null;
  return <figure className={`site-image ${className}`}><img src={image.src} srcSet={image.srcSet} sizes={image.sizes ?? "(max-width: 767px) 80vw, 320px"} alt={image.alt} width={image.width} height={image.height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />{import.meta.env.DEV && image.status === "provisional" && <figcaption className="provisional">Provisional</figcaption>}</figure>;
}