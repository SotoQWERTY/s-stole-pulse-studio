import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Method } from "@/components/sections/Method";
import { Trainings } from "@/components/sections/Trainings";
import { Space } from "@/components/sections/Space";
import { Team } from "@/components/sections/Team";
import { GettingStarted } from "@/components/sections/GettingStarted";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { MobileContact } from "@/components/sections/MobileContact";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";
export const Route = createFileRoute("/")({
 component: Index,
 head: () => ({
 meta: [
 { title: "SÍSTOLE | Entrenamiento personal y funcional en Córdoba" },
 { name: "description", content: "Entrenamiento personal y funcional en Córdoba. Formación universitaria, criterio y trato cercano. SÍSTOLE: queremos ser tu impulso. Escríbenos por Instagram." },
 { property: "og:title", content: "SÍSTOLE | Entrenamiento personal y funcional en Córdoba" },
 { property: "og:description", content: "Queremos ser tu impulso. Entrenamiento personal y funcional con criterio, rigor y cercanía en Córdoba." },
 { property: "og:type", content: "website" }, { property: "og:url", content: "/" }, { name: "twitter:card", content: "summary_large_image" }
 ], links: [{ rel: "canonical", href: "/" }],
 scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "SportsActivityLocation", name: `${site.name} ${site.descriptor}`, areaServed: { "@type": "City", name: "Córdoba, España" }, sameAs: [site.instagram] }) }]
 })
});
function Index() {
 return <><Header /><main id="contenido"><Hero /><Manifesto /><Method /><Trainings /><Space /><Team /><GettingStarted /><Contact /></main><Footer /><MobileContact /><Reveal /></>;
}
