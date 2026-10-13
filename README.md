# SÍSTOLE Entrenamiento Funcional

Web editorial de una sola página para SÍSTOLE (Av. de la Arruzafa, 2 · Córdoba). React 19, TanStack Start y Tailwind CSS v4. Sin backend, formularios, autenticación, analítica ni cookies propias.

Proyecto creado en Lovable y sincronizado con GitHub: lo que se sube a `main` aparece en el editor de Lovable y viceversa.

## Desarrollo

```bash
bun install        # o: npm install (no subir package-lock.json)
bun run dev        # http://localhost:5173 (o el puerto libre que indique Vite)
bun run test       # tests de visibilidad y rutas
bun run build      # compilación de producción
```

- Secciones: `src/components/sections/` (Header, Hero, Essence, Trainings, Space, Team, GettingStarted, Contact, Closing, Footer, MobileContact).
- Diseño: `src/styles.css`, con tokens de marca en `:root` y bloques comentados por sección.
- Logotipo vectorial: `src/components/brand/`.
- Intro: `src/components/intro/`.

## Intro de marca

Al entrar en la portada, el logotipo aparece sobre negro y una señal recorre el latido de la «Í» como en un electrocardiograma. Después el logo late dos veces y el impulso abre la página desde el propio latido, con una onda amarilla. Dura unos 2,9 s.

- **Frecuencia:** se configura en `site.intro.mode`, dentro de `src/content/site.ts`.
  - `"session"`: una vez por sesión (opción por defecto).
  - `"always"`: en cada carga.
  - `"off"`: nunca.
- **Volver a verla:** añade `?intro` a la URL. Solo en desarrollo, `?intro=hold` la congela para revisarla fotograma a fotograma.
- **Saltar:** con el botón «Saltar intro» o con Escape.
- **Movimiento reducido:** si el usuario tiene activado `prefers-reduced-motion`, se muestra un fundido breve.
- **Funcionamiento técnico:**
  - Es CSS puro.
  - La decisión se toma en un script inline de `<head>`, antes del primer pintado, así que nunca se ve la portada antes de la intro.
  - Si el JavaScript falla, la capa desaparece sola a los 2,85 s, de modo que no puede quedar una pantalla negra.
- **Logotipo:** es una reconstrucción vectorial trazada desde el PNG original de 225 px, que es el único archivo disponible. Al recibir el SVG oficial, sustituye los trazados de `logo-paths.ts`.

## Datos

Todos los textos y datos están en `src/content/site.ts`.

- **Confirmados** (Instagram oficial y ficha de Google, validados por el cliente):
  - Dirección: Av. de la Arruzafa, 2, 14012 Córdoba.
  - Teléfono: 624 46 40 70.
  - Instagram: @sistole.cordoba.
  - Lema y «Fuerza · Salud · Vida».
  - Textos propios del centro: progresión individualizada, acompañamiento y material de primer nivel.
- **Pendientes** (no se renderizan si están vacíos): WhatsApp, email y horario. Si se rellena `whatsapp`, pasa a ser el botón principal.
- **No inventar** precios, reseñas, horarios, servicios ni titulaciones.

## Visibilidad

`isVisible` (`src/content/visibility.ts`) es la única regla:

- **Desarrollo** (incluida la vista previa de Lovable): se muestra todo, y lo provisional lleva los marcadores «Foto provisional», «Por confirmar» o «Retrato pendiente».
- **Producción:** se oculta todo lo que tenga `confirmed: false` o `status: "provisional"`.
  - La portada pasa a ser tipográfica, con el latido como fondo.
  - «El espacio» y «Equipo» desaparecen.
  - La numeración de secciones se recalcula sola.
- `verified: false` no se muestra nunca.

## Fotografías que hay que sustituir

Todas las fotos actuales son **provisionales**. Son recortes de capturas de Instagram de unos 300 px, limpiados de iconos y reescalados a 2×. Por eso **no aparecen en producción**. Para sustituir una, cambia `src`, `width`, `height` y `status: "confirmed"` en `src/content/images.ts` (puedes añadir `srcSet`/`sizes`); no hay que tocar la estructura.

| id | Archivo actual | Dónde aparece | Original a pedir |
|---|---|---|---|
| `training` | 01-entrenamiento.webp | Portada, entrenamiento funcional, galería | Sesión real en horizontal, de 2000 px o más, sin texto (ahora se ve «6:45 am») |
| `racks` | 02-sala-racks.webp | Funcional, galería | Zona de racks en HD |
| `reception` | 03-recepcion.webp | Galería | Recepción sin los globos de la inauguración |
| `equipment` | 04-zona-material.webp | Entrenamiento personal, galería | Zona de mancuernas en HD |
| `exterior` | 07-exterior.webp | Galería, contacto | Fachada de día y de noche |
| `bosu` | 05-ejercicio-bosu.webp | Portada, entrenamiento personal | Sesión de entrenamiento personal, con permiso de quien aparezca |
| `team` | 06-equipo-centro.webp | Equipo (ambiente) | Retratos reales y actuales de Enrique y José Carlos, con autorización |

No se usan, y no deben usarse, los carteles de los entrenadores que Instagram etiqueta como generados con IA ni capturas con texto sobreimpreso.

## Antes de publicar (obligatorio)

- [ ] Datos legales del titular y textos definitivos de aviso legal, privacidad y cookies. Hoy esas rutas solo existen en desarrollo y tienen `noindex`.
- [ ] Permiso de uso de la marca y el logotipo, y a ser posible el SVG oficial.
- [ ] Fotografías originales con derechos de uso y autorización de las personas retratadas.
- [ ] Confirmar el equipo (continuidad, titulaciones, retratos) antes de marcarlo como `confirmed: true`.
- [ ] Confirmar WhatsApp, email y horario si se quieren mostrar.
- [ ] Revisar la versión de producción, que no debe mostrar marcadores, fotos provisionales ni enlaces legales pendientes.
- [ ] `og:image` y `twitter:image`: activarlos cuando haya una imagen con URL HTTPS absoluta definitiva.

**No publicar hasta cumplir los requisitos legales y de permisos.**
