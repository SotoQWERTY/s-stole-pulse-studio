import { describe, it, expect, vi, afterEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { isVisible } from "@/content/visibility";
import { Hero } from "@/components/sections/Hero";
import { Essence } from "@/components/sections/Essence";
import { Trainings } from "@/components/sections/Trainings";
import { Space } from "@/components/sections/Space";
import { Team } from "@/components/sections/Team";
import { GettingStarted } from "@/components/sections/GettingStarted";
import { Contact } from "@/components/sections/Contact";
import { Closing } from "@/components/sections/Closing";
import { images } from "@/content/images";
import { site } from "@/content/site";

afterEach(() => vi.unstubAllEnvs());

const renderPage = () =>
  renderToStaticMarkup(<><Hero /><Essence /><Trainings /><Space /><Team /><GettingStarted /><Contact /><Closing /></>);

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
    expect(images.every(image => image.status === "confirmed" || !isVisible(image, false))).toBe(true);
    expect(isVisible(site.legal, false)).toBe(false);
  });

  it("renders a complete production page without provisional material", () => {
    vi.stubEnv("DEV", false);
    const html = renderPage();
    expect(html).toContain("hero-type-only");
    expect(html).toContain("Entrenamiento personal");
    expect(html).toContain("Entrenamiento funcional");
    expect(html).toContain("impulso");
    expect(html).toContain(site.instagram);
    // Datos confirmados por el centro
    expect(html).toContain(site.address.street);
    expect(html).toContain(site.phone.href);
    expect(html).toContain("https://www.google.com/maps/search/");
    for (const forbidden of ["/images/provisional/", "Foto provisional", "Por confirmar", "Retrato pendiente", "Enrique", "José Carlos", 'id="espacio"', 'id="equipo"', "share.google"]) {
      expect(html).not.toContain(forbidden);
    }
  });

  it("never links to placeholder destinations", () => {
    const html = renderPage();
    expect(html).not.toMatch(/href="#"/);
    expect(html).not.toMatch(/href=""/);
  });

  it("shows provisional photos with markers in development", () => {
    vi.stubEnv("DEV", true);
    const html = renderPage();
    expect(html).toContain("/images/provisional/01-entrenamiento.webp");
    expect(html).toContain("Foto provisional");
    expect(html).toContain('id="espacio"');
  });
});
