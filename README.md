# SÍSTOLE Entrenamiento Funcional

Web editorial en español. React, TanStack Start y Tailwind CSS v4. Sin backend, formularios, autenticación, analítica ni cookies añadidas.

## Desarrollo

`bun install`, `bun run dev`, `bun run test` y `bun run build` para producción. Secciones en `src/components/sections/`, diseño centralizado en `src/styles.css`.

## Datos e imágenes

Textos y datos en `src/content/site.ts`. No rellenar campos sin confirmación. Los campos vacíos no aparecen. WhatsApp visible y rellenado pasa a ser el CTA principal. Maps no se muestra en ningún entorno mientras `maps.verified` sea false.

Fotos provisionales en `public/images/provisional/`. Registro único en `src/content/images.ts`: cambiar `src`, dimensiones, `alt`, `notes` y `status` al sustituirlas. Añadir `srcSet` y `sizes` para imágenes HD. `SiteImage` mantiene proporciones y carga lazy salvo portada. No identificar a las personas de la foto de equipo.

## Visibilidad

`isVisible` es el único helper: desarrollo muestra provisionales con marcadores; producción oculta `confirmed: false` y `status: "provisional"`. `verified: false` siempre invisible. La portada se recompone sin foto, el espacio se oculta sin fotografías visibles y el equipo hasta confirmar su sección y cada persona. Los enlaces y textos legales provisionales solo aparecen en desarrollo; mantienen noindex. Para activarlos, redactar y revisar los textos definitivos y actualizar estado y metadatos, no solo rellenar el titular.

## Antes de publicar — obligatorio

- [ ] Completar datos legales del titular y revisar los textos legales definitivos.
- [ ] Confirmar derechos de uso de marca y logos.
- [ ] Confirmar derechos de fotografías y autorización de personas retratadas.
- [ ] Confirmar datos del equipo y su identificación, sin asociar nombres a la foto provisional.
- [ ] Verificar contactos y Maps antes de activarlos.
- [ ] Revisar producción sin imágenes, datos, marcadores ni enlaces legales provisionales.

**No publicar hasta cumplir los requisitos legales y permisos.** El favicon es el original oficial. Open Graph no usa URLs de imagen inventadas: activar og:image y twitter:image cuando el logo disponga de URL HTTPS absoluta confirmada.
