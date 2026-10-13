// Registro único de fotografías. Para sustituir una foto provisional por el original:
// cambia `src` (y `srcSet` si hay varias resoluciones), `width`/`height`, y pon `status: "confirmed"`.
// Las fotos provisionales son recortes de capturas de Instagram (≈300 px), limpiados de iconos
// y reescalados 2×; solo se muestran en desarrollo. Ver MAPA_DE_FOTOS.md.

export type SiteImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  section: "hero" | "space" | "training" | "team" | "contact";
  status: "provisional" | "confirmed";
  width: number;
  height: number;
  /** Encuadre recomendado al recortar con object-fit: cover. */
  position?: string;
  notes: string;
  srcSet?: string;
  sizes?: string;
};

export const images: SiteImage[] = [
  { id: "training", src: "/images/provisional/01-entrenamiento.webp", alt: "Clientas entrenando zancadas sobre BOSU en la sala de SÍSTOLE", caption: "Sala de entrenamiento", section: "hero", status: "provisional", width: 618, height: 676, position: "50% 40%", notes: "Pedir foto horizontal HD de una sesión real (≥2000 px), sin texto, con permiso de las personas." },
  { id: "racks", src: "/images/provisional/02-sala-racks.webp", alt: "Racks, balones medicinales y kettlebells en la sala", caption: "Zona de racks", section: "space", status: "provisional", width: 638, height: 482, position: "50% 50%", notes: "Pedir original HD de la zona de racks." },
  { id: "equipment", src: "/images/provisional/04-zona-material.webp", alt: "Zona de mancuernas y material junto a los listones de madera", caption: "Material de primer nivel", section: "space", status: "provisional", width: 636, height: 726, position: "60% 50%", notes: "Pedir original HD de la zona de material." },
  { id: "reception", src: "/images/provisional/03-recepcion.webp", alt: "Entrada y recepción con el logotipo de SÍSTOLE en la pared", caption: "Recepción", section: "space", status: "provisional", width: 614, height: 750, position: "30% 50%", notes: "Pedir foto HD de recepción sin la decoración de inauguración." },
  { id: "exterior", src: "/images/provisional/07-exterior.webp", alt: "Fachada de SÍSTOLE con el rótulo iluminado de noche", caption: "Av. de la Arruzafa, 2", section: "space", status: "provisional", width: 636, height: 614, position: "50% 35%", notes: "Pedir foto HD de fachada (de día y de noche)." },
  { id: "bosu", src: "/images/provisional/05-ejercicio-bosu.webp", alt: "Detalle de un ejercicio de equilibrio sobre BOSU junto a una kettlebell", caption: "Trabajo de equilibrio", section: "training", status: "provisional", width: 610, height: 718, position: "50% 60%", notes: "Pedir foto HD de una sesión de entrenamiento personal, con permiso." },
  { id: "team", src: "/images/provisional/06-equipo-centro.webp", alt: "Dos personas en la entrada del centro junto al logotipo", caption: "El equipo", section: "team", status: "provisional", width: 616, height: 818, position: "50% 45%", notes: "Pedir retratos reales y actuales del equipo con autorización. No identificar a quienes aparecen en esta foto." },
];

export const getImage = (id: string) => images.find(image => image.id === id);
