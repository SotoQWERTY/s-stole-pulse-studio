import { describe, it, expect, vi, afterEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { isVisible } from "@/content/visibility";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Method } from "@/components/sections/Method";
import { Trainings } from "@/components/sections/Trainings";
import { Space } from "@/components/sections/Space";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";
import { images } from "@/content/images";
import { site } from "@/content/site";
afterEach(() => vi.unstubAllEnvs());
describe("Confirmed content only in production", () => {
  it("never exposes unverified destinations", () => {
    expect(isVisible({ verified: false }, true)).toBe(false);
    expect(isVisible({ verified: false }, false)).toBe(false);
  });
  it("shows provisional content only in development", () => {
    expect(isVisible({ status: "provisional" }, true)).toBe(true);
    expect(isVisible({ status: "provisional" }, false)).toBe(false);
    expect(isVisible({ confirmed: false }, false)).toBe(false);
    expect(isVisible({ confirmed: true }, false)).toBe(true);
    expect(images.every(image => !isVisible(image, false))).toBe(true);
    expect(isVisible(site.legal, false)).toBe(false);
  });
  it("renders a complete photographic-free production page", () => {
    vi.stubEnv("DEV", false);
    const html = renderToStaticMarkup(<><Hero /><Manifesto /><Method /><Trainings /><Space /><Team /><Contact /></>);
    expect(html).toContain("hero-type-only");
    expect(html).toContain("Entrenamiento personal");
    expect(html).toContain("Entrenamiento funcional");
    expect(html).toContain("tu impulso.");
    expect(html).toContain(site.instagram);
    for (const forbidden of ["/images/provisional/", "Provisional", "Por confirmar", "Enrique", "José Carlos", 'id="espacio"', site.mapsUrl]) expect(html).not.toContain(forbidden);
  });
});