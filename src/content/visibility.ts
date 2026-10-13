import { images } from "./images";

export type Visibility = { confirmed?: boolean; status?: "provisional" | "confirmed"; verified?: boolean };

/** Desarrollo muestra todo; producción solo lo confirmado. `verified: false` nunca se muestra. */
export function isVisible(item: Visibility, development = import.meta.env.DEV): boolean {
  if (item.verified === false) return false;
  return development || (item.confirmed !== false && item.status !== "provisional");
}

/** IDs de imagen visibles en el entorno actual, en el orden pedido. */
export function visibleImageIds(ids: readonly string[], development = import.meta.env.DEV): string[] {
  return ids.filter(id => {
    const image = images.find(candidate => candidate.id === id);
    return Boolean(image && isVisible(image, development));
  });
}

export function hasVisibleImages(section: string, development = import.meta.env.DEV): boolean {
  return images.some(image => image.section === section && isVisible(image, development));
}
