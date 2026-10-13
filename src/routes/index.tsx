import { createFileRoute } from "@tanstack/react-router";
import { BrandIntro } from "@/components/intro/BrandIntro";
import { Reveal } from "@/components/Reveal";
import { Closing } from "@/components/sections/Closing";
import { Contact } from "@/components/sections/Contact";
import { Essence } from "@/components/sections/Essence";
import { Footer } from "@/components/sections/Footer";
import { GettingStarted } from "@/components/sections/GettingStarted";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { MobileContact } from "@/components/sections/MobileContact";
import { Space } from "@/components/sections/Space";
import { Team } from "@/components/sections/Team";
import { Trainings } from "@/components/sections/Trainings";
import { getImage } from "@/content/images";
import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";

const title = "SÍSTOLE | Entrenamiento personal y funcional en Córdoba";
const description = "Entrenamiento personal y funcional en Córdoba, en Av. de la Arruzafa, 2. Ejercicios adaptados a tu nivel y objetivos, progresión individualizada y acompañamiento. Queremos ser tu impulso.";

/** Datos estructurados solo con información confirmada. */
function structuredData() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: "SÍSTOLE Entrenamiento Funcional",
    description,
    slogan: site.slogan,
    areaServed: { "@type": "City", name: "Córdoba" },
    sameAs: [site.instagram],
  };
  if (isVisible(site.address)) data["address"] = { "@type": "PostalAddress", streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressRegion: "Córdoba", addressCountry: "ES" };
  if (isVisible(site.phone) && site.phone.value) data["telephone"] = "+34 " + site.phone.value;
  if (isVisible(site.maps)) data["hasMap"] = site.maps.url;
  return JSON.stringify(data);
}

export const Route = createFileRoute("/")({
  component: Index,
  head: () => {
    const heroImage = getImage("training");
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: "Queremos ser tu impulso. Entrenamiento personal y funcional con criterio, rigor y cercanía en Córdoba." },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "/" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "geo.region", content: "ES-CO" },
        { name: "geo.placename", content: "Córdoba" },
      ],
      links: [
        { rel: "canonical", href: "/" },
        ...(heroImage && isVisible(heroImage) ? [{ rel: "preload", as: "image", href: heroImage.src, fetchPriority: "high" as const }] : []),
      ],
      scripts: [{ type: "application/ld+json", children: structuredData() }],
    };
  },
});

function Index() {
  return (
    <>
      <BrandIntro />
      <Header />
      <main id="contenido">
        <Hero />
        <Essence />
        <Trainings />
        <Space />
        <Team />
        <GettingStarted />
        <Contact />
        <Closing />
      </main>
      <Footer />
      <MobileContact />
      <Reveal />
    </>
  );
}
