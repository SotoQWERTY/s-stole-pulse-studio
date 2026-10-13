import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
export const Route = createFileRoute("/aviso-legal")({
 head: () => ({ meta: [{ title: "Aviso legal | SÍSTOLE Córdoba" }, { name: "description", content: "Aviso legal de SÍSTOLE Entrenamiento Funcional. Pendiente de confirmación." }, { property: "og:title", content: "Aviso legal | SÍSTOLE Córdoba" }, { property: "og:description", content: "Aviso legal de SÍSTOLE, pendiente de confirmación." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex, nofollow" }] }),
 component: () => <LegalPage pageIndex={0} />,
});
