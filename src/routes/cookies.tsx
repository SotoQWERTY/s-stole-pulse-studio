import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
export const Route = createFileRoute("/cookies")({
 head: () => ({ meta: [{ title: "Cookies | SÍSTOLE Córdoba" }, { name: "description", content: "Cookies de SÍSTOLE Entrenamiento Funcional. Pendiente de confirmación." }, { property: "og:title", content: "Cookies | SÍSTOLE Córdoba" }, { property: "og:description", content: "Cookies de SÍSTOLE, pendiente de confirmación." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex, nofollow" }] }),
 component: () => <LegalPage pageIndex={2} />,
});
