export type Visibility = { confirmed?: boolean; status?: "provisional" | "confirmed"; verified?: boolean };
export function isVisible(item: Visibility, development = import.meta.env.DEV): boolean {
  if (item.verified === false) return false;
  return development || (item.confirmed !== false && item.status !== "provisional");
}