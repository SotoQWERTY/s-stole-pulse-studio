import whiteLogo from "@/assets/sistole-logo-blanco-transparente.png.asset.json";
import originalLogo from "@/assets/sistole-logo-original.png.asset.json";

export const site = {
  confirmed: true,
  name: "SÍSTOLE", descriptor: "ENTRENAMIENTO FUNCIONAL", slogan: "Queremos ser tu impulso",
  logo: whiteLogo.url, originalLogo: originalLogo.url,
  location: "Córdoba, España", instagram: "https://www.instagram.com/sistole.cordoba/", instagramHandle: "@sistole.cordoba",
  phone: { value: "", confirmed: false }, // TODO: confirmar con el centro
  whatsapp: { value: "", confirmed: false }, // TODO: confirmar con el centro
  email: { value: "", confirmed: false }, // TODO: confirmar con el centro
  address: { value: "", confirmed: false }, // TODO: confirmar con el centro
  openingHours: { value: "", confirmed: false }, // TODO: confirmar con el centro
  mapsUrl: "https://share.google/WamNkLXR183X58iRU", maps: { verified: false },
  navigation: [{ label: "Nuestra esencia", id: "esencia", confirmed: true }, { label: "Entrenamientos", id: "entrenamientos", confirmed: true }, { label: "El espacio", id: "espacio", status: "provisional" as const }, { label: "Contacto", id: "contacto", confirmed: true }],
  hero: { confirmed: true, eyebrow: "ENTRENAMIENTO CON CRITERIO", subtitle: "Entrenamiento personal y funcional en Córdoba", text: "Formación, cercanía y rigor. Una forma de entrenar que empieza por ti.", discover: "Descubre SÍSTOLE", footnote: "PERSONAL · FUNCIONAL · CÓRDOBA" },
  manifesto: { confirmed: true, label: "01 / NUESTRA ESENCIA", title: "Queremos ser", emphasis: "tu impulso.", text: "Creemos en el movimiento con sentido. En entrenar con criterio, en el trato cercano y en la confianza de estar en buenas manos." },
  method: { confirmed: true, label: "EL CRITERIO DETRÁS DEL MOVIMIENTO", items: [
    { confirmed: true, title: "Formación", text: "Profesionales con formación universitaria en Ciencias de la Actividad Física y del Deporte." },
    { confirmed: true, title: "Cercanía", text: "Escucharte y conocer qué buscas es el punto de partida. El trato personal forma parte de nuestra manera de entrenar." },
    { confirmed: true, title: "Rigor", text: "Entrenamiento con criterio. La formación y el cuidado del movimiento están detrás de lo que hacemos." },
  ] },
  training: { confirmed: true, label: "02 / ENTRENAMIENTOS", title: "Tu manera de", emphasis: "moverte.", items: [
    { confirmed: true, number: "01", name: "Entrenamiento personal", text: "Tú, en el centro del entrenamiento. Un enfoque personal, con criterio y trato cercano.", tag: "EL FOCO ESTÁ EN TI" },
    { confirmed: true, number: "02", name: "Entrenamiento funcional", text: "Movimiento con sentido. Entrena con el rigor de profesionales formados en Ciencias de la Actividad Física y del Deporte.", tag: "MOVIMIENTO CON SENTIDO" },
  ] },
  space: { status: "provisional" as const, label: "03 / EL ESPACIO", title: "Aquí se mueve", emphasis: "algo más.", text: "Un vistazo al centro. El espacio donde SÍSTOLE cobra vida." },
  team: { status: "provisional" as const, label: "04 / EL EQUIPO", title: "Personas detrás", emphasis: "del impulso.", people: [
    { confirmed: false, name: "Enrique", qualification: "Graduado en CAFYD" },
    { confirmed: false, name: "José Carlos", qualification: "Graduado en CAFYD · Máster en Biomecánica Deportiva" },
  ] },
  start: { confirmed: true, label: "EL PRIMER MOVIMIENTO", title: "Empezamos hablando.", steps: [
    { confirmed: true, title: "Escríbenos", text: "Nos encontrarás en Instagram, en @sistole.cordoba." },
    { confirmed: true, title: "Cuéntanos qué buscas", text: "Queremos conocer qué te mueve y qué esperas del entrenamiento." },
    { confirmed: true, title: "Te orientamos", text: "Hablamos sobre cómo podemos ayudarte desde el entrenamiento personal o funcional." },
  ] },
  contact: { confirmed: true, label: "TU IMPULSO EMPIEZA AQUÍ", title: "¿Nos movemos?", text: "Cuéntanos qué buscas. Nos encantará escucharte.", cta: "Escríbenos por Instagram", whatsappCta: "Escríbenos por WhatsApp" },
  legal: { confirmed: false, owner: "", pages: [
    { path: "/aviso-legal" as const, title: "Aviso legal", sections: ["Titular del sitio web", "Objeto y condiciones de uso", "Propiedad intelectual"] },
    { path: "/privacidad" as const, title: "Privacidad", sections: ["Responsable del tratamiento", "Finalidades y derechos", "Contacto del responsable"] },
    { path: "/cookies" as const, title: "Cookies", sections: ["Uso de cookies", "Servicios externos"] },
  ] },
};