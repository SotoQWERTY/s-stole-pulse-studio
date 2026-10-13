// Contenido editorial de SÍSTOLE. Única fuente de textos y datos de contacto.
// Regla: solo datos confirmados por el centro o por sus canales oficiales
// (Instagram @sistole.cordoba y su ficha de Google). Ver INVESTIGACION_FUENTES.md.
// Lo marcado `confirmed: false` / `status: "provisional"` solo se ve en desarrollo.

/** "session": la intro se ve una vez por sesión · "always": en cada carga · "off": nunca. */
export type IntroMode = "session" | "always" | "off";

const street = "Av. de la Arruzafa, 2";
const postalCode = "14012";
const city = "Córdoba";

export const site = {
  confirmed: true,
  name: "SÍSTOLE",
  descriptor: "ENTRENAMIENTO FUNCIONAL",
  slogan: "Queremos ser tu impulso",
  tagline: ["Fuerza", "Salud", "Vida"], // biografía de Instagram
  location: "Córdoba, España",
  instagram: "https://www.instagram.com/sistole.cordoba/",
  instagramHandle: "@sistole.cordoba",

  intro: { mode: "session" as IntroMode, storageKey: "sistole-intro-seen" },

  // Teléfono de la ficha de Google, confirmado por el cliente el 13/10/2026.
  phone: { value: "624 46 40 70", href: "tel:+34624464070", confirmed: true },
  whatsapp: { value: "", confirmed: false }, // TODO: confirmar con el centro
  email: { value: "", confirmed: false }, // TODO: confirmar con el centro
  openingHours: { value: "", confirmed: false }, // TODO: confirmar con el centro
  address: { street, postalCode, city, value: `${street}, ${postalCode} ${city}`, confirmed: true },
  maps: {
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`SISTOLE ${street} ${postalCode} ${city}`)}`,
    verified: true, // Comprobado: apunta a la ficha «SISTOLE» de Av. de la Arruzafa, 2
  },

  navigation: [
    { label: "Esencia", id: "esencia", confirmed: true },
    { label: "Entrenamientos", id: "entrenamientos", confirmed: true },
    { label: "El espacio", id: "espacio", section: "space" },
    { label: "Equipo", id: "equipo", section: "team" },
    { label: "Contacto", id: "contacto", confirmed: true },
  ],

  hero: {
    confirmed: true,
    eyebrow: "Entrenamiento personal y funcional en Córdoba",
    titleTop: "Queremos ser tu",
    titleBottom: "impulso",
    // Texto propio del centro (publicación de Instagram, 05/03/2026)
    lead: "Ejercicios adaptados a tu nivel y objetivos. Progresión individualizada. Acompañamiento durante todo el proceso.",
    caption: "Sala SÍSTOLE · Av. de la Arruzafa",
  },

  essence: {
    confirmed: true,
    label: "Nuestra esencia",
    title: ["Fuerza.", "Salud.", "Vida."],
    intro: "La sístole es el instante en el que el corazón se contrae e impulsa. Así entendemos el entrenamiento: un impulso con criterio, a tu medida y acompañado.",
    pillars: [
      { confirmed: true, title: "Formación", text: "Profesionales con formación universitaria en Ciencias de la Actividad Física y del Deporte. Entrenar bien empieza por saber por qué." },
      { confirmed: true, title: "Cercanía", text: "Te escuchamos, conocemos tus objetivos y te acompañamos durante todo el proceso." },
      { confirmed: true, title: "Rigor", text: "Ejercicios adaptados a tu nivel y una progresión individualizada. Sin fórmulas genéricas." },
    ],
  },

  training: {
    confirmed: true,
    label: "Entrenamientos",
    title: "Dos formas de entrenar.",
    emphasis: "Un mismo criterio.",
    intro: "Personal o funcional, el punto de partida es siempre el mismo: tu nivel, tus objetivos y el acompañamiento de profesionales formados.",
    items: [
      {
        confirmed: true,
        id: "personal",
        number: "01",
        kicker: "Enfoque individual",
        name: "Entrenamiento personal",
        text: "Un entrenamiento construido alrededor de ti: tu nivel, tus objetivos y tu ritmo, con un profesional a tu lado.",
        benefits: ["Ejercicios adaptados a tu nivel y objetivos", "Progresión individualizada", "Acompañamiento durante todo el proceso"],
        images: ["bosu", "equipment"],
        cta: "Pregúntanos por el entrenamiento personal",
      },
      {
        confirmed: true,
        id: "funcional",
        number: "02",
        kicker: "Fuerza y movimiento",
        name: "Entrenamiento funcional",
        text: "Trabajo de fuerza y movimiento con material de primer nivel, guiado por profesionales formados en Ciencias de la Actividad Física y del Deporte.",
        benefits: ["Entrenamiento de fuerza", "Material de primer nivel", "Supervisión profesional"],
        images: ["training", "racks"],
        cta: "Pregúntanos por el entrenamiento funcional",
      },
    ],
  },

  space: {
    label: "El espacio",
    title: "Un espacio",
    emphasis: "para moverte.",
    // «Puedes visitar nuestras instalaciones cuando quieras» — texto propio (Instagram, 14/03/2026)
    text: "Racks, material de primer nivel y una sala luminosa en plena Arruzafa. Puedes visitar nuestras instalaciones cuando quieras.",
    cta: "Ven a conocerlo",
  },

  team: {
    label: "Equipo",
    title: "Detrás de cada progreso,",
    emphasis: "personas.",
    text: "SÍSTOLE apuesta por profesionales formados y por el trato cercano.",
    people: [
      // TODO: confirmar continuidad, titulación exacta, retrato y permiso de publicación.
      { confirmed: false, name: "Enrique", initials: "E", qualification: "Graduado en CAFYD", bio: "", photo: "" },
      { confirmed: false, name: "José Carlos", initials: "JC", qualification: "Graduado en CAFYD · Máster en Biomecánica Deportiva", bio: "", photo: "" },
    ],
  },

  start: {
    confirmed: true,
    label: "Cómo empezar",
    title: "Empezar",
    emphasis: "es sencillo.",
    steps: [
      { title: "Escríbenos o llámanos", text: "Por Instagram o por teléfono, como te resulte más cómodo.", action: "contact" as const },
      { title: "Cuéntanos qué buscas", text: "Tu punto de partida, tus objetivos y lo que esperas del entrenamiento.", action: null },
      { title: "Ven a conocernos", text: "Puedes visitar nuestras instalaciones cuando quieras.", action: "maps" as const },
    ],
  },

  contact: {
    confirmed: true,
    label: "Contacto",
    title: "Estamos en",
    emphasis: "Córdoba.",
    text: "Cuéntanos qué buscas. Te respondemos y te orientamos sobre cómo podemos ayudarte.",
    cta: "Escríbenos por Instagram",
    whatsappCta: "Escríbenos por WhatsApp",
    callCta: "Llamar",
    mapsCta: "Cómo llegar",
  },

  closing: {
    confirmed: true,
    title: "Tu impulso",
    emphasis: "empieza aquí.",
    text: "Escríbenos y cuéntanos qué buscas. Daremos juntos el primer paso.",
  },

  legal: {
    confirmed: false,
    owner: "", // TODO: datos del titular (razón social, NIF, domicilio)
    pages: [
      { path: "/aviso-legal" as const, title: "Aviso legal", sections: ["Titular del sitio web", "Objeto y condiciones de uso", "Propiedad intelectual"] },
      { path: "/privacidad" as const, title: "Privacidad", sections: ["Responsable del tratamiento", "Finalidades y derechos", "Contacto del responsable"] },
      { path: "/cookies" as const, title: "Cookies", sections: ["Uso de cookies", "Servicios externos"] },
    ],
  },
};

export type Site = typeof site;
