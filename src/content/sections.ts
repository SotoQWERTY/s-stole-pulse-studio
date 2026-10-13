import { site } from "./site";
import { hasVisibleImages, isVisible } from "./visibility";

/** Orden de las secciones numeradas de la portada. */
const ORDER = ["esencia", "entrenamientos", "espacio", "equipo", "empezar", "contacto"] as const;
export type SectionId = (typeof ORDER)[number];

function sectionVisible(id: SectionId, development: boolean) {
  if (id === "espacio") return hasVisibleImages("space", development);
  if (id === "equipo") return site.team.people.some(person => isVisible(person, development));
  return true;
}

/** Número correlativo («01», «02»…) según las secciones visibles en este entorno. */
export function sectionNumber(id: SectionId, development = import.meta.env.DEV): string {
  const visible = ORDER.filter(section => sectionVisible(section, development));
  return String(visible.indexOf(id) + 1).padStart(2, "0");
}
