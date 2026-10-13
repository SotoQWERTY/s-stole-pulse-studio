import { getImage } from "@/content/images";
import { isVisible } from "@/content/visibility";

type Props = {
  id: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Muestra el pie de foto del registro. */
  caption?: boolean;
};

/** Imagen del registro `images.ts`. No renderiza nada si la foto no es visible en este entorno. */
export function SiteImage({ id, className = "", priority = false, sizes, caption = false }: Props) {
  const image = getImage(id);
  if (!image || !isVisible(image)) return null;
  const provisional = image.status === "provisional";
  return (
    <figure className={`site-image ${className}`} data-provisional={provisional || undefined}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes ?? image.sizes ?? "(max-width: 767px) 90vw, 420px"}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      {caption && <figcaption className="image-caption">{image.caption}</figcaption>}
      {import.meta.env.DEV && provisional && <span className="draft-badge">Foto provisional</span>}
    </figure>
  );
}
