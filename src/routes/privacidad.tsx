import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
export const Route = createFileRoute("/privacidad")({
 head: () => ({ meta: [{ title: "Privacidad | SÍSTOLE Córdoba" }, { name: "description", content: "Privacidad de SÍSTOLE Entrenamiento Funcional. Pendiente de confirmación." }, { property: "og:title", content: "Privacidad | SÍSTOLE Córdoba" }, { property: "og:description", content: "Privacidad de SÍSTOLE, pendiente de confirmación." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex, nofollow" }] }),
 component: () => <LegalPage pageIndex={1} />,
});
