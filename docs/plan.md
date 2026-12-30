# Plan de implementación por fases — Portafolio de Ottoniel Menéndez

## Contexto

El repo (`portafolio/`, remoto `ottooniel/portafolio`) solo tiene la plantilla de create-next-app (Next 16.4.6, React 19.3, Tailwind 4.3, fuentes Geist, `lang="en"`), los docs y los assets en `public/`. No hay `src/components`, `src/content`, `.github/`, script `typecheck`, ni `output: 'export'`. Este plan convierte `docs/contenido.md` + `docs/diseno.md` en el sitio, una rama y un PR por fase, según el flujo de `CLAUDE.md`.

Aprobado por Ottoniel el 2026-11-13. Si hay que cambiar el orden o el alcance de una fase, se propone antes y se actualiza este archivo en el mismo PR.

## Avance

- [x] Fase 0 — Base
- [x] Fase 1 — CI y Dependabot
- [x] Fase 2 — Nav + hero
- [x] Fase 3 — Sobre mí + Cómo trabajo
- [x] Fase 4 — Proyectos
- [x] Fase 5 — Experiencia + Stack
- [x] Fase 6 — Contacto + pie
- [x] Fase 7 — SEO, accesibilidad, og, 404 y pulido
- [x] Fase 7.1 — Animaciones al hacer scroll
- [x] Fase 7.2 — Contenido v6
- [x] Fase 7.3 — Rediseño editorial v6
- [x] Fase 7.4 — Base v7 y encabezado
- [x] Fase 7.5 — Hero v7
- [x] Fase 7.6 — Proyectos insignia
- [x] Fase 7.7 — Bento y modal
- [x] Fase 7.8 — Experiencia y Sobre mí
- [x] Fase 7.9 — Contacto, 404 y limpieza
- [x] Fase 7.10 — Fichas de los portales
- [x] Fase 7.11 — Tabla de certificaciones
- [x] Fase 7.12 — Casos de proyecto
- [ ] Fase 8 — Despliegue y release v1.0.0

Las fases 0 a 7.3 están cerradas y describen el sitio hasta la v6. Se conservan como historial: donde contradigan a las fases 7.4 a 7.12, a `diseno.md` v7 o a `contenido.md`, mandan estos últimos.

## Reglas comunes a todas las fases

- Arranque: `git switch main && git pull --prune && git switch -c <rama>`.
- Antes de cada commit y del PR: `npm run lint && npm run typecheck && npm run build` (los tres en verde).
- Antes de tocar una API de Next, leer su guía en `node_modules/next/dist/docs/` (AGENTS.md: esta versión tiene cambios incompatibles).
- Fases visuales: `npm run dev`, revisar a 1440 px y 390 px contra `docs/diseno.md`, navegar todo con teclado (foco visible) y describir en el PR lo verificado.
- Textos solo desde `docs/contenido.md`, vía `src/content/`. Colores solo por tokens.
- Al cerrar la fase: marcar la casilla en `docs/plan.md` dentro del mismo PR y detenerse a esperar revisión.
- Sin dependencias nuevas salvo las indicadas (se justifican en el PR): `@next/mdx` + `@mdx-js/loader` + `@mdx-js/react` + `@types/mdx` (fase 4). Nada más.
- Sin tests unitarios: el sitio no tiene lógica que los justifique; las barreras son lint, typecheck, build y Lighthouse.

- Puntos de quiebre (`diseno.md`): navegación móvil < 768 px; dos columnas desde 1024 px.

## Cambio al orden sugerido

Se mantiene el orden 0–8 con **un ajuste**: la *conexión* del repo a Vercel (solo vistas previas) pasa a la fase 1; la fase 8 queda como producción + release.

Razón: `CLAUDE.md` exige "vista previa por PR" y revisión visual en cada fase; si Vercel se conecta en la fase 8, las fases 2–7 se revisan sin vista previa y el punto "CI en cada cambio / vista previa por PR" no es verdad durante casi todo el proyecto. El riesgo es nulo porque el `noindex` entra en la fase 0. Es un paso manual de Ottoniel (confirmado).

---

## Fase 0 — Base

- **Objetivo:** dejar el esqueleto técnico y visual sobre el que se montan las secciones.
- **Entra:** tokens de color en `@theme`; tres fuentes con `next/font/google`; layout raíz (`lang="es"`, metadata de título/descripción, `robots: noindex, nofollow`); exportación estática; script `typecheck`; estilos base (fondo `bg`, foco visible global de 2 px blanco con offset 4 px, utilidad de contenedor 1200 px, `scroll-behavior` suave solo sin `prefers-reduced-motion`); página con un `<main>` y un `h1` mínimo; limpieza de la plantilla.
- **No entra:** ninguna sección, nav, componentes, og, CI.
- **Rama / PR:** `chore/base-del-proyecto` · `chore: configurar base del proyecto (tokens, fuentes, exportación estática)`
- **Archivos:**
  - `next.config.ts`: `output: 'export'`, `images.unoptimized: true`. Quitar `cacheComponents` y `partialPrefetching` (PPR no aporta en un export estático de una página; se confirma con el build y se documenta en el PR). Se conserva la regla de Turbopack para Tailwind.
  - `package.json`: `"typecheck": "tsc --noEmit"`.
  - `src/app/globals.css`: tokens (`--color-bg`, `bg-alt`, `text`, `text-body`, `text-muted`, `accent` ← `--accent`, `line`, `line-strong`, `outline-num`, `danger`), `--font-display/sans/mono`, foco, contenedor. Se elimina el tema claro/oscuro de la plantilla.
  - `src/app/layout.tsx`: Space Grotesk (500/600/700), Inter (400/500/600), JetBrains Mono (500); metadata.
  - `src/app/page.tsx`: placeholder mínimo.
  - `src/app/icon.svg`: favicon "OM" (`contenido.md` → Assets); se borra `src/app/favicon.ico` de la plantilla.
  - `.gitignore`: `!.env.example`.
- **Criterios de aceptación:**
  - `npm run build` genera `out/index.html` sin advertencias de config.
  - `out/index.html` contiene `<html lang="es">`, el título y la descripción de `contenido.md` y `<meta name="robots" content="noindex, nofollow">`.
  - Las clases `bg-bg`, `text-text-muted`, `text-accent`, `border-line`, `font-display`, `font-mono` existen y resuelven a los valores de `diseno.md`; cambiar `--accent` cambia el acento en todo el sitio.
  - No queda ningún color suelto, ni Geist, ni assets de la plantilla.
  - Tab sobre un enlace muestra el contorno blanco de 2 px.
- **Verificación:** `npm run lint`, `npm run typecheck`, `npm run build`; `grep -c noindex out/index.html`; `npm run dev` y revisar en el navegador fondo `#030a1a`, las tres familias cargadas (DevTools → Computed) y el foco.

## Fase 1 — CI y Dependabot

- **Objetivo:** que ningún PR entre sin lint, typecheck, build y Lighthouse.
- **Entra:** workflow de CI en `pull_request` y `push` a `main`; Lighthouse CI sobre `out/`; Dependabot (npm y github-actions, semanal, commits con prefijo `chore`). Pasos manuales de Ottoniel: conectar el repo a Vercel (solo vistas previas) y, después del merge, marcar el check `ci` como requerido en el ruleset.
- **No entra:** despliegue a producción, dominio, release, cambios de ajustes del repo por mi parte.
- **Rama / PR:** `chore/ci-y-dependabot` · `chore: agregar CI con GitHub Actions y Dependabot`
- **Archivos:**
  - `.github/workflows/ci.yml`: un job — checkout, `setup-node` (versión fijada en `.nvmrc`, caché npm), `npm ci`, `lint`, `typecheck`, `build`, Lighthouse con `treosh/lighthouse-ci-action` (acciones fijadas por versión; `permissions: contents: read`).
  - `lighthouserc.json`: `staticDistDir: ./out`, aserciones `error` con `minScore: 0.9` en performance, accessibility, best-practices y seo; `skipAudits: ["is-crawlable"]` mientras el sitio lleve `noindex` (sin esto SEO no puede llegar a 90).
  - `.github/dependabot.yml`, `.nvmrc`.
- **Criterios de aceptación:**
  - El PR de esta fase muestra el check en verde con los cuatro pasos y las cuatro puntuaciones ≥ 90.
  - Un error de tipos o de lint introducido a propósito en una rama de prueba hace fallar el check (se prueba y se descarta, sin mergear).
  - Dependabot aparece activo en Insights → Dependency graph tras el merge.
- **Verificación:** local `npm ci && npm run lint && npm run typecheck && npm run build`; `npx @lhci/cli autorun` local opcional; en GitHub, `gh pr checks <n>` y revisar el reporte de Lighthouse enlazado en el log.

## Fase 2 — Nav + hero

- **Objetivo:** primera pantalla completa, con menú móvil.
- **Entra:** barra fija superpuesta (80/64 px) cuyo nombre aparece solo cuando el hero sale de la pantalla (`diseno.md` v5 → "Comportamiento de la barra"), enlaces de ancla, hamburguesa y menú a pantalla completa; hero con video, póster, capas de legibilidad, H1 en dos líneas, subtítulo, frase con tecnologías en `text`, botones y fila GitHub + "Guatemala". Anclas `#sobre-mi`, `#proyectos`, `#experiencia`, `#stack`, `#contacto` (las secciones destino llegan en fases siguientes).
- **No entra:** el contenido de las secciones, pie.
- **Rama / PR:** `feat/nav-y-hero` · `feat: agregar navegación y hero`
- **Archivos:**
  - `src/content/site.ts` (nuevo, crece por fase): nav, hero, enlaces sociales.
  - `src/components/Nav.tsx` (server) y `MobileMenu.tsx` (`"use client"`): menú sobre `<dialog>` nativo con `showModal()` — da atrapado de foco, `Esc` y devolución del foco sin librería ni código propio; solo se añade cerrar al elegir enlace y sincronizar `aria-expanded` / `aria-label`.
  - `src/components/NavBrand.tsx` (`"use client"`, pequeño): un `IntersectionObserver` sobre el hero que marca la barra como "sobre el hero" (nombre oculto, fondo transparente). Sin hero (404) no marca nada y el nombre queda visible.
  - `src/components/Hero.tsx`, `Button.tsx` (primario, reutilizado en contacto), `TextLink.tsx` (subrayado fino, variante con ↗).
  - `src/app/page.tsx`.
- **Criterios de aceptación:**
  - Un solo `h1` ("Ottoniel" / "Menéndez" en dos líneas), tamaños de la tabla de escala en 1440 y 390.
  - En la frase, solo React, Node.js, MongoDB y MySQL van en `text`.
  - Los enlaces de la nav usan `/#seccion` (sirven igual en la home y en la 404 de la fase 7).
  - Barra `position: fixed`. Sobre el hero: fondo transparente con hairline y el nombre oculto con `visibility: hidden` (conserva su espacio, no recibe foco con Tab ni lo lee un lector de pantalla). Al salir el hero de la pantalla: fondo `bg` sólido y el nombre aparece con fundido de 200 ms (inmediato con `prefers-reduced-motion: reduce`); al volver, se invierte.
  - Sin JavaScript, el nombre queda visible y la barra con fondo `bg`.
  - Las anclas llevan `scroll-margin-top` igual al alto de la barra: 80 px (móvil 64 px).
  - La barra del menú móvil abierto muestra siempre el nombre.
  - La 404 de la fase 7 muestra el nombre siempre (no hay hero que observar).
  - Menú abierto con las medidas de `diseno.md` → Navegación (barra de 64 px, padding de lista, filas y bloque inferior).
  - Hover del botón circular: borde a `accent`.
  - `<video muted autoplay loop playsinline poster="/hero_poster.webp">`; `object-position: right center` en escritorio y `78% center` en móvil; con `prefers-reduced-motion: reduce` solo se ve el póster y el video no se reproduce.
  - Móvil: degradado vertical de legibilidad y contenido anclado abajo; escritorio: desvanecido inferior de 160 px. Altura mínima 810 / 760 px.
  - Botón primario 48 px de alto con texto `bg` sobre `text`; "Contactar" con subrayado que pasa a `accent`; botón circular de 44 px con `aria-label` que incluye "abre en una pestaña nueva" y `rel="noopener noreferrer"`.
  - < 768 px: hamburguesa de 44 px con `aria-label="Abrir menú"` y `aria-expanded`; abierto muestra 5 enlaces numerados 01–05, correo y "GITHUB ↗ · LINKEDIN ↗"; se cierra con X, `Esc` y al elegir enlace; el foco no sale del panel y vuelve a la hamburguesa al cerrar.
  - ≥ 768 px: cinco enlaces `text-muted` → hover `text`, sin hamburguesa.
  - Sin chips de tecnologías; ningún color suelto.
- **Verificación:** comandos comunes; navegador a 1440 y 390 (barra transparente sin nombre sobre el hero; nombre y fondo sólido al bajar; con Tab el nombre oculto no recibe foco); recorrido completo con Tab/Shift+Tab/Enter/Esc; DevTools → Rendering → emular `prefers-reduced-motion`; revisar que el video no bloquea el LCP (póster visible de inmediato); Lighthouse del CI ≥ 90.

## Fase 3 — Sobre mí + Cómo trabajo

- **Objetivo:** sección `[ 01 ] Perfil`.
- **Entra:** rótulo de sección + H2, foto, dos párrafos, lista de definiciones (UBICACIÓN, ESTUDIOS, TRABAJO), bloque "CÓMO TRABAJO" con cuatro puntos.
- **No entra:** `bg.webp`, iconos.
- **Rama / PR:** `feat/sobre-mi` · `feat: agregar sección Sobre mí y Cómo trabajo`
- **Archivos:** `src/components/SectionHeader.tsx` (rótulo `[ 0N ] Nombre` + H2, reutilizado en todas las secciones), `Section.tsx` (borde superior, padding 112/72, fondo `bg`/`bg-alt`, `id`), `About.tsx`, `HowIWork.tsx`; `src/content/site.ts`; `page.tsx`.
- **Criterios de aceptación:**
  - Escritorio: foto 400 px en 4:5 a la izquierda (`object-position: top`, radio 6, borde, sin brillo), texto a la derecha con 96 px de separación. Móvil: título → foto a todo el ancho → texto.
  - Foto con `alt="Retrato de Ottoniel Menéndez"`, `width`/`height` y `loading="lazy"` (sin salto de layout).
  - Dos columnas desde 1024 px. En los párrafos, solo "NIU Solutions" va en `text`.
  - Datos en `<dl>` con hairlines y etiqueta mono de 140 px, con los valores tal cual de `contenido.md` (Guatemala · UMG (en curso) · NIU Solutions desde dic. 2024).
  - "CÓMO TRABAJO" es un `h3`; cuatro puntos con número `01`–`04` en `accent`; cuadrícula `repeat(auto-fit, minmax(240px, 1fr))` en escritorio y lista vertical con hairlines en móvil.
  - Textos idénticos a `contenido.md`; jerarquía h1 → h2 → h3 sin saltos.
- **Verificación:** comandos comunes; navegador 1440/390; comparar textos contra `contenido.md`; árbol de accesibilidad de DevTools para encabezados y `dl`.

## Fase 4 — Proyectos

- **Objetivo:** sección `[ 02 ] Trabajo seleccionado` con las cuatro filas.
- **Entra:** contenido de proyectos en MDX; fila editorial en sus dos variantes (pública / caso de estudio); tráiler de Echo; miniatura de Este portafolio; diagramas en HTML/CSS de Portal 360 y Portal de campo.
- **No entra:** páginas de detalle por proyecto, captura real del portafolio (fase 7), imágenes de los portales.
- **Rama / PR:** `feat/proyectos` · `feat: agregar sección de proyectos con tráiler y diagramas`
- **Archivos:**
  - `next.config.ts` (envolver con `@next/mdx`, sin plugins de remark: los metadatos van como `export const meta` en cada MDX, así no hacen falta dependencias de frontmatter), `mdx-components.tsx`.
  - `src/content/projects/{echo,portafolio,portal-360,portal-campo}.mdx` + `index.ts` (orden y tipo `ProjectMeta`).
  - `src/components/Projects.tsx`, `ProjectRow.tsx`, `EchoTrailer.tsx` (`"use client"`: IntersectionObserver + `matchMedia`), `FlowDiagram.tsx` (un componente, dos usos, datos por props), `Fact.tsx` (fila de la lista de definiciones, usada desde el MDX de los casos); `src/mdx.d.ts` (tipo del `meta` exportado por cada MDX).
- **Criterios de aceptación:**
  - Orden 01 Echo, 02 Este portafolio, 03 Portal 360, 04 Portal para agentes de campo; cada fila es un `<article>` con `h3`, hairline y 72 px de padding.
  - Desde 1024 px: medio ≈ 55 % a la izquierda y texto ≈ 45 % a la derecha, separación 72 px (48 px entre 1024 y 1279 px). Debajo: una columna, medio arriba.
  - Etiquetas sobre el medio: `01 / ECHO`, `02 / PORTAFOLIO`, `03 / PORTAL 360`, `04 / AGENTES DE CAMPO`. Etiqueta de Este portafolio: "Sitio web".
  - Número grande solo trazo (`aria-hidden`), pasa a `accent` en hover de la fila en 250 ms.
  - Echo: `<video muted loop playsinline preload="none" poster="/echo_poster.webp" aria-hidden="true">` sin controles; marco 16:10 con fondo negro (4:5 en móvil); reproduce solo en pantalla y se pausa al salir; con movimiento reducido queda en póster. En Network no se descarga `echo_preview.mp4` hasta acercarse a la fila.
  - Públicos: descripción, "Arquitectura" y "Stack", enlaces "Jugar ↗" / "Repositorio ↗" a las URLs de `contenido.md`. Casos: `<dl>` en 2 columnas (Contexto, Mi rol, Qué construí o Integraciones, Decisión clave con etiqueta `accent`, Resultado solo en Portal 360), línea de stack mono, **sin enlaces**.
  - Diagramas: tres nodos en fila también en móvil, nodo HubDB con borde `accent`, nodo central del portal de campo con borde `.55`, contenedor `role="img"` con `aria-label` que describe el flujo, pie "Diagrama simplificado, sin datos del cliente".
  - Confidencialidad: `grep` del repo sin el nombre del cliente; solo "sector financiero". Sin etiquetas de estado.
- **Verificación:** comandos comunes; navegador 1440/390; pestaña Network para la carga diferida; emular movimiento reducido; lector de pantalla o árbol de accesibilidad para los diagramas; Lighthouse del CI ≥ 90 (el peso del video no debe afectar por `preload="none"`).

## Fase 5 — Experiencia + Stack

- **Objetivo:** secciones `[ 03 ] Trayectoria` y `[ 04 ] Herramientas`.
- **Entra:** puesto en NIU Solutions, educación, seis certificaciones (sin enlaces), cinco filas de stack.
- **No entra:** logos, chips, enlaces a credenciales.
- **Rama / PR:** `feat/experiencia-y-stack` · `feat: agregar secciones de experiencia y stack`
- **Archivos:** `src/components/Experience.tsx`, `Stack.tsx`; `src/content/site.ts`; `page.tsx`. Reutilizan `Section` y `SectionHeader`.
- **Criterios de aceptación:**
  - Experiencia en `bg`: columna izquierda de 240 px desde 1024 px (fechas mono `DIC. 2024 — ACTUALIDAD`, `HÍBRIDO`), cargo "Ingeniero de software" como `h3` de 28/24 px, viñetas a máx. 720 px. Móvil: una columna con la etiqueta arriba.
  - Certificaciones: nombre a la izquierda y emisor mono a la derecha (debajo en móvil), separadores `.07`, como lista `<ul>`.
  - Stack en `bg-alt`: `<dl>` de cinco filas, tecnologías en Space Grotesk 500 de 24/19 px con ` · ` en `text-muted`.
  - Cargo del hero "Full Stack Developer" y de experiencia "Ingeniero de software" (regla de `contenido.md`).
- **Verificación:** comandos comunes; navegador 1440/390; cotejo de textos con `contenido.md`.

## Fase 6 — Contacto + pie

- **Objetivo:** sección `[ 05 ] Contacto` funcional y pie.
- **Entra:** columna de texto con `mailto:` y enlaces; formulario (Nombre, Correo, Mensaje) enviado por `fetch` a **Formspree**; estados enviando / enviado / error con loader; pie con año calculado en el build.
- **No entra:** CV descargable, backend propio, captcha de terceros.
- **Rama / PR:** `feat/contacto-y-pie` · `feat: agregar formulario de contacto y pie de página`
- **Decisión:** Formspree y no Resend. Resend necesita una clave secreta en un servidor y el sitio es un export estático sin API routes; Formspree recibe el POST directo desde el navegador y su ID de formulario es público por diseño. Sin SDK: `fetch` con `Accept: application/json`.
- **Archivos:** `src/components/Contact.tsx`, `ContactForm.tsx` (`"use client"`), `Footer.tsx`; `.env.example` (`NEXT_PUBLIC_FORMSPREE_ID=`); `src/content/site.ts`; `page.tsx`.
- **Criterios de aceptación:**
  - Cada campo con `<label>` asociado, `required`, `type="email"` y `autocomplete` (`name`, `email`); validación nativa del navegador; campo trampa oculto (`_gotcha`) contra spam.
  - Campos sin caja: solo línea inferior `line-strong`, 52 px de alto (mensaje ≥ 128 px), línea `accent` con foco (es el indicador de foco del campo; sin otro contorno).
  - Enviando: `aria-busy="true"`, campos de solo lectura al 60 %, botón deshabilitado (`cursor: progress`) con el texto `Enviando` y el anillo SVG de 16 px en lugar de la flecha (no gira con `prefers-reduced-motion`); `min-width: 196px` para que el botón no cambie de ancho. Sin doble envío.
  - Enviado: campos vacíos y región `role="status"` `aria-live="polite"` con hairline, etiqueta `MENSAJE ENVIADO` en `accent` y el texto de éxito.
  - Error (fallo de red o respuesta no-OK): los campos conservan lo escrito, el botón dice `Reintentar →`, y la misma región muestra `NO SE ENVIÓ` en `danger` con el correo como enlace `mailto:`. Sin cajas ni iconos; el estado no depende solo del color.
  - Si falta `NEXT_PUBLIC_FORMSPREE_ID`, el build no se rompe y el envío cae al mensaje de error.
  - Ningún ID ni clave en el repo. Escritorio dos columnas (96 px); móvil una columna y botón a todo el ancho.
  - Pie: "© {año} Ottoniel Menéndez" (`new Date().getFullYear()` en el build) + GitHub, LinkedIn y "Volver arriba ↑" (ancla al inicio); en móvil los enlaces arriba.
- **Verificación:** comandos comunes; con el ID en `.env.local`, enviar un mensaje real y confirmar que llega; ver el estado "enviando" con la red limitada (DevTools → Network → Slow 3G); forzar el error (DevTools → Network → Offline) y reintentar; recorrer el formulario solo con teclado; comprobar el anuncio de la región `status` en el árbol de accesibilidad; navegador 1440/390.
- **Requiere de Ottoniel:** crear el formulario en Formspree y cargar el ID como variable de entorno en Vercel (Preview y Production).

## Fase 7 — SEO, accesibilidad, og, 404 y pulido

- **Objetivo:** cerrar calidad antes de publicar.
- **Entra:** metadata completa (Open Graph, Twitter y `metadataBase`); imagen `og` 1200×630 (fondo `hero_poster.webp`, "Ottoniel Menéndez" y "Full Stack Developer" en Space Grotesk, sin "Portafolio"); captura real del hero a 1440 px en 16:10, tomada del build estático (`npx serve out`), para la fila "Este portafolio"; página 404 con su diseño (`diseno.md` → Página 404); auditoría de accesibilidad y repaso visual fino sección por sección; dos pulidos del formulario de la fase 6: el loader del botón va antes del texto ("◌ Enviando", separación 12 px) y, mientras se envía, cada campo se atenúa al 60 % completo, etiqueta incluida.
- **`metadataBase`:** usa `NEXT_PUBLIC_SITE_URL` si existe; si no, `https://${VERCEL_PROJECT_PRODUCTION_URL}` cuando Vercel define esa variable; si no, `http://localhost:3000`. `NEXT_PUBLIC_SITE_URL` queda documentada en `.env.example` (sin valor) y en el README.
- **No entra:** quitar el `noindex`, `sitemap.xml`, analítica, versión en inglés.
- **Rama / PR:** `feat/seo-y-accesibilidad` · `feat: completar SEO, accesibilidad, imagen og y página 404`
- **Imagen og:** JPG estático `public/og.jpg` (1200×630). Se probó primero `src/app/opengraph-image.tsx`: compila con `output: 'export'`, pero `ImageResponse` no pinta el fondo WebP, necesita descargar las fuentes en TTF durante el build y el archivo exportado sale sin extensión.
- **Archivos:** `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/components/NotFoundPath.tsx` (`"use client"`: lee `window.location.pathname`), `public/og.jpg`, `public/portafolio.webp`, `src/content/projects/portafolio.mdx`, `src/content/site.ts` (textos de la 404), `.env.example` (`NEXT_PUBLIC_SITE_URL=`), `README.md`, `src/components/ContactForm.tsx` (pulidos del formulario), ajustes puntuales en componentes; `docs/diseno.md` y `docs/contenido.md` (quitar los "pendiente" ya resueltos).
- **Criterios de aceptación:**
  - `out/404.html` existe: misma nav (con el nombre siempre visible y fondo `bg`), pie mínimo, un solo `h1` "Página no encontrada", título de pestaña propio, "404" decorativo solo trazo con `aria-hidden`, fondo fijo `hero_poster.webp` (sin video) con su degradado, botón "← Volver al inicio" a `/` y enlaces a `/#proyectos` y `/#contacto`. La línea `GET {ruta} → 404` aparece solo cuando hay ruta y no desborda con rutas largas. Revisada a 1440 y 390 (botón a todo el ancho en móvil).
  - `out/index.html` con `og:title`, `og:description`, `og:image` (URL absoluta), `twitter:card=summary_large_image` y sigue con `noindex`.
  - No hay `robots.txt` con `Disallow` (bloquearía que los buscadores lean el `noindex`).
  - Lighthouse ≥ 90 en las cuatro categorías en el CI; cero fallos automáticos de accesibilidad, salvo falsos positivos documentados por estados transitorios de animación (fase 7.1).
  - Pasada manual: un solo `h1`, orden de encabezados, todo alcanzable y operable con teclado, foco siempre visible, áreas táctiles ≥ 44 px, contraste según `diseno.md`, sin scroll horizontal a 320 px, zoom al 200 % usable, ningún movimiento con `prefers-reduced-motion` salvo transiciones ≤ 250 ms.
  - Imágenes con `width`/`height` (CLS ≈ 0); ningún asset nuevo fuera de WebP salvo la `og`.
  - Los cuatro puntos de "Cómo trabajo" son verdad en el repo (ramas + PR, commits convencionales, CI activo).
- **Verificación:** comandos comunes; `npx serve out` y revisar el build estático real (no solo `dev`); abrir una ruta inexistente en la vista previa de Vercel y comprobar la 404; Lighthouse en DevTools móvil y escritorio; inspección de `<head>`; recorrido con teclado y lector de pantalla (NVDA) de punta a punta; vista previa de Vercel en un teléfono real.

## Fase 7.1 — Animaciones al hacer scroll

- **Objetivo:** dar movimiento sobrio al recorrer la página, sin JS ni dependencias.
- **Entra:** tres utilidades CSS de scroll-driven animations en `globals.css` (`reveal`, `reveal-stagger`, `section-line`) aplicadas según `diseno.md` → "Movimiento al hacer scroll"; el `border-top` de `Section` pasa a `.section-line`.
- **No entra:** hero, nav, pie, 404, formulario de contacto; parallax, barra de progreso, scroll-snap, JS de animación.
- **Rama / PR:** `feat/animaciones-scroll` · `feat: agregar animaciones al hacer scroll`
- **Archivos:** `src/app/globals.css`, `Section.tsx`, `SectionHeader.tsx`, `ProjectRow.tsx`, `HowIWork.tsx`, `Experience.tsx`, `Stack.tsx`; `docs/diseno.md`, `docs/plan.md`.
- **Criterios de aceptación:**
  - Con soporte: revelado, escalonado (solo ≥ 1280 px) y hairline que se dibuja.
  - Al usar cada ancla de la nav, el encabezado y el hairline de la sección destino se ven completos.
  - Con `prefers-reduced-motion: reduce` o sin soporte: todo estático y completo.
  - CLS sin cambio y LCP igual o mejor; Lighthouse ≥ 90 en las cuatro categorías. El único fallo automático admitido es el contraste del encabezado de Sobre mí medido a mitad de su revelado (falso positivo).
  - El tráiler de Echo sigue reproduciéndose solo en pantalla.
- **Verificación:** comandos comunes; navegador a 390, 768, 1024, 1280 y 1440 px; emular movimiento reducido; Lighthouse antes y después.

## Fase 7.2 — Contenido v6

- **Objetivo:** aplicar el contenido nuevo de `docs/contenido.md` (v6) sin tocar todavía el diseño, para revisar los textos por separado.
- **Entra:** frase del hero y meta descripción nuevas; primer párrafo de Sobre mí; etiquetas de datos con mayúscula inicial; fechas de Experiencia (`dic. 2024 – actualidad`); quitar "Resultado" de Portal 360; textos de Contacto (H2 "Contacto" y texto nuevo); etiquetas de estado del formulario con mayúscula inicial; datos de "Cómo está hecho" en `portafolio.mdx` (sin mostrarlos aún si el componente no existe).
- **No entra:** cambios visuales, reordenar los proyectos, quitar `HowIWork`, nueva captura `portafolio.webp` (todo en la fase 7.3).
- **Rama / PR:** `feat/contenido-v6` · `feat: actualizar contenido a la v6`
- **Archivos:** `src/content/site.ts`, `src/content/projects/*.mdx`; `docs/plan.md`.
- **Criterios de aceptación:**
  - Los textos listados en «Entra» coinciden con `contenido.md` v6 (comparación línea por línea).
  - Confidencialidad intacta: `grep` sin el nombre del cliente.
- **Verificación:** comandos comunes; navegador 1440/390; leer los textos listados en «Entra» contra `contenido.md`.

## Fase 7.3 — Rediseño editorial v6

- **Objetivo:** aplicar `docs/diseno.md` v6: quitar las marcas de plantilla y cerrar la escala tipográfica.
- **Entra:**
  - Escala de 10 estilos como utilidades del tema (`display`, `title-1`, `title-2`, `title-3`, `body-lg`, `body`, `ui`, `label`, `small`, `mono`), más las dos excepciones de `diseno.md` (subtítulo del hero y nombre en la barra), y su uso en todos los componentes.
  - Orden de proyectos: banguat-mcp, Portal 360, Portal para agentes de campo, Echo, Este portafolio.
  - `SectionHeader`: solo el H2 (sin rótulo `[ 0N ]`).
  - `ProjectRow`: sin número grande ni insignia sobre el medio; categoría en `label` `accent`; etiquetas en `label`; caja del diagrama sin alto mínimo y nota debajo.
  - Bloque "Cómo está hecho" en la fila Este portafolio (antes de mostrarlo, agregar `howItsMade` al tipo `ProjectMeta`); eliminar `HowIWork.tsx` y `.reveal-stagger`.
  - Hero: enlaces de texto GitHub ↗ · LinkedIn ↗ en lugar del botón circular `</>`.
  - Formulario con campos de borde completo (token `field-border`); menú móvil sin números; 404 sin rótulo; pie y fechas sin mono en mayúsculas.
  - Nueva captura `public/portafolio.webp` con el hero v6 (procedimiento en `diseno.md` → Assets).
- **No entra:** colores, video del hero, nuevas secciones, inglés, quitar el `noindex`.
- **Rama / PR:** `feat/rediseno-v6` · `feat: aplicar rediseño editorial v6`
- **Archivos:** `src/app/globals.css`, `src/app/not-found.tsx`, `src/mdx-components.tsx`, `src/components/{SectionHeader,Hero,About,ProjectRow,Projects,FlowDiagram,Fact,Experience,Stack,Contact,ContactForm,MobileMenu,Footer,Button,TextLink,Nav,NavBrand,NotFoundPath}.tsx`, eliminar `HowIWork.tsx`, `src/content/site.ts`, `src/content/projects/index.ts`, `src/content/projects/{banguat-mcp,echo,portafolio,portal-360,portal-campo}.mdx`, `public/portafolio.webp`; `docs/plan.md`.
- **Criterios de aceptación:**
  - No queda en el sitio ningún `[ 0N ]`, número de proyecto de trazo, insignia `0N / NOMBRE` ni texto en mono con mayúsculas forzadas (`grep` de `uppercase` y `tracking-[.1` en `src/`).
  - El orden de proyectos sale de `index.ts`, no del orden de importación.
  - Combinaciones de familia, tamaño y peso en la página principal, en escritorio, ≤ 15, mono ≤ 2 (medido con un script en DevTools sobre los nodos de texto visibles; se pega el resultado en el PR).
  - "Cómo está hecho": tres puntos con enlaces que funcionan; "Historial legible" no aparece hasta la fase 8.
  - Foco visible en los campos del formulario (borde + sombra en `accent`) y en el resto (blanco 2 px).
  - Sin scroll horizontal a 390, 768, 1024 y 1440 px; Lighthouse ≥ 90 en las cuatro categorías.
- **Verificación:** comandos comunes; navegador a 390, 768, 1024 y 1440 px; teclado de punta a punta; capturas antes/después en el PR (hero, Sobre mí, una fila de proyecto, Contacto).

## Fases 7.4 a 7.9 — Rediseño oscuro (v7)

Llevan al sitio el prototipo aprobado el 22 de diciembre de 2026, según `docs/diseno.md` v7 y `docs/contenido.md`. Una rama y un PR por fase, en este orden, con las reglas comunes de arriba y revisión de Ottoniel entre una y otra.

Para todas:

- **Durante las fases, el sitio mezcla v6 y v7.** Cada PR deja `main` compilando y desplegable, pero la página no queda coherente hasta la 7.9. Se acepta porque el sitio lleva `noindex` y no se difunde.
- **Los tokens v7 conviven con los de la v6** hasta la 7.9, que borra los viejos. Así cada fase cambia solo sus secciones.
- **Sin dependencias nuevas.** El prototipo no usa ninguna librería de animación ni de componentes, y el sitio tampoco la necesita.
- `"use client"` solo en las piezas interactivas; las secciones siguen siendo Server Components y su texto sale en el HTML exportado.
- **Verificación común:** los tres comandos; navegador a 320, 390, 768, 1024 y 1440 px, sin desborde horizontal; teclado de punta a punta; `prefers-reduced-motion` emulado; Lighthouse ≥ 90 en el CI. Capturas de escritorio y móvil en el PR, junto al prototipo.

### Fase 7.4 — Base v7 y encabezado

- **Objetivo:** dejar listos los tokens y las piezas que usan las demás fases.
- **Entra:** tokens, escala tipográfica (con JetBrains Mono 500) y grano en `globals.css`; componentes base (botones, magnético, enlace externo, chip, tarjeta, reveal, encabezado de sección); encabezado de vidrio con navegación numerada y paleta ⌘K, que reemplaza a `Nav`, `NavBrand` y `MobileMenu`; nuevo orden de secciones; textos de navegación y paleta. **Corregir LinkedIn en `src/content/site.ts`: hoy tiene tilde y debe ser `https://www.linkedin.com/in/ottoniel-menendez`.**
- **No entra:** el diseño nuevo de las secciones.
- **Rama / PR:** `feat/v7-base` · `feat: agregar base v7 y encabezado con paleta de comandos`
- **Criterios de aceptación:**
  - La paleta abre con el botón y con ⌘K / Ctrl + K, se maneja entera con teclado y devuelve el foco al cerrar.
  - Debajo de 1024 px, la paleta cubre todo lo que hacía el menú móvil.
  - El encabezado cambia de tema sobre la banda clara (se prueba con una banda temporal o en la 7.8) y marca la sección activa.
  - Sin JavaScript, el contenido se ve y los enlaces del encabezado funcionan en escritorio.
  - `grep -rn "%C3%A9" src/` no devuelve nada.

### Fase 7.5 — Hero v7

- **Objetivo:** la primera pantalla del prototipo.
- **Entra:** retícula con marcas y movimiento, H1 a gran tamaño con su entrada, frase, botones, íconos y marquee de stack. Salen `HeroVideo` y la sección Stack.
- **Rama / PR:** `feat/v7-hero` · `feat: rediseñar hero con retícula y marquee de stack`
- **Criterios de aceptación:**
  - Un solo `h1`, legible como "Ottoniel Menéndez". No se corta ni desborda a 320 px.
  - En 390 × 844 se ven el nombre, la frase y los dos botones sin desplazarse.
  - El marquee no muestra huecos a 1440 ni a 2560 px, se detiene con hover y con foco, y un lector de pantalla oye cada tecnología una vez.
  - Con movimiento reducido, todo queda quieto y el marquee es una lista estática.
  - Ya no se descarga ningún video en el hero; el LCP no empeora.

### Fase 7.6 — Proyectos insignia

- **Objetivo:** Radar Guatecompras y banguat-mcp.
- **Entra:** encabezado `01 //`, panel de Radar con pestañas, terminal de banguat-mcp con copiar. El contenido sigue en MDX dentro de `src/content/projects/`, con un `radar-guatecompras.mdx` nuevo y el tipo `ProjectMeta` adaptado. Los demás proyectos siguen debajo en su formato anterior hasta la 7.7.
- **Rama / PR:** `feat/v7-proyectos-insignia` · `feat: agregar Radar Guatecompras y terminal de banguat-mcp`
- **Criterios de aceptación:**
  - Las cuatro cifras y su fecha coinciden con `contenido.md`, y la fecha se ve en el panel.
  - Las tres herramientas de la terminal existen en el paquete publicado (`npm view banguat-mcp` y su README).
  - Pestañas y opciones se recorren con flechas; el botón "Copiar" no cambia de ancho y anuncia el resultado.
  - El JSON se desplaza dentro de su panel, nunca la página.

### Fase 7.7 — Bento y modal

- **Objetivo:** Portal 360, Portal para agentes de campo y Echo.
- **Entra:** cuadrícula, los dos flujos de arquitectura, el tráiler de Echo y modal de detalle. Salen `ProjectRow`, `FlowDiagram`, `Fact` y la fila "Este portafolio".
- **Rama / PR:** `feat/v7-bento` · `feat: agregar bento de proyectos con modal de detalle`
- **Criterios de aceptación:**
  - El modal atrapa el foco, cierra con Esc, con el botón y con el velo, y devuelve el foco a "Ver detalle".
  - El video de Echo se pausa fuera de pantalla y con la pestaña oculta. Con movimiento reducido queda en el póster. Un botón permite pausarlo y reproducirlo.
  - Confidencialidad: ni el nombre del cliente, ni capturas, ni datos internos en el repo.

### Fase 7.8 — Experiencia y Sobre mí

- **Objetivo:** la banda clara.
- **Entra:** línea de tiempo, certificaciones, `public/portrait.webp`, pastilla de ubicación y la línea "Cómo trabajo" con sus tres enlaces.
- **Rama / PR:** `feat/v7-banda-clara` · `feat: rediseñar Experiencia y Sobre mí en banda clara`
- **Criterios de aceptación:**
  - Tres certificaciones con "Ver credencial" que abre la página correcta; Registered Scrum Basics, sin enlace.
  - Los tres enlaces de "Cómo trabajo" abren su prueba.
  - El encabezado cambia a su versión clara al entrar en la banda y vuelve a la oscura al salir.
  - La pastilla no causa desborde a 320 px.

### Fase 7.9 — Contacto, 404 y limpieza

- **Objetivo:** cerrar el rediseño y dejar el repo sin restos de la v6.
- **Entra:** tarjeta de contacto con copiar correo, formulario y reloj; pie; página 404; `og.jpg` y favicon nuevos; borrar tokens, estilos, componentes y assets de la v6 que ya nadie use (lista en `diseno.md`), y las animaciones `animation-timeline`.
- **Formulario:** se reutiliza el envío de `src/components/ContactForm.tsx`, que ya usa Formspree con `NEXT_PUBLIC_FORMSPREE_ID`. No se copia el del prototipo, que no envía nada.
- **Rama / PR:** `feat/v7-contacto` · `feat: rediseñar contacto y 404, y limpiar la v6`
- **Requiere de Ottoniel:** confirmar que `NEXT_PUBLIC_FORMSPREE_ID` está en Vercel, en Preview y Production.
- **Criterios de aceptación:**
  - Un mensaje de prueba llega al correo; con la red cortada aparece el error y no se pierde lo escrito.
  - Cada error de validación se anuncia y el foco va al primer campo con error.
  - El reloj muestra la hora de Guatemala desde cualquier zona horaria y no da error de hidratación.
  - `grep` de los tokens y assets viejos en `src/` sin resultados, y `public/` solo con archivos en uso.
  - La página completa coincide con el prototipo a 390 y 1440 px, salvo los ajustes listados en `diseno.md`.

### Fase 7.10 — Fichas de los portales

- **Objetivo:** que las tarjetas y los modales de Portal 360 y de Portal para agentes de campo muestren cada producto completo.
- **Entra:** textos nuevos de los dos portales, flujos con el recorrido de uso y el bloque opcional "Qué incluye" en el modal, con la misma lista de "Arquitectura". Barra de desplazamiento delgada y oscura, porque los modales ahora son más largos.
- **No entra:** capturas, dependencias ni tokens nuevos. El contenido de Echo no cambia.
- **Rama / PR:** `feat/detalle-portales` · `feat: ampliar las fichas de los portales`
- **Criterios de aceptación:**
  - "Qué incluye" va entre el resumen y "Arquitectura" en los dos portales, y no aparece en Echo.
  - Sin desborde horizontal a 320, 390, 768, 1024 y 1440 px. El modal se desplaza por dentro y su final se alcanza en móvil.
  - El modal atrapa el foco, cierra con Esc, con el botón y con el velo, y devuelve el foco a "Ver detalle". axe sin errores con el modal abierto.
  - La tarjeta y el modal de Echo se ven igual que antes.
  - Confidencialidad: solo los datos de los portales aprobados por Ottoniel.

### Fase 7.11 — Tabla de certificaciones

- **Objetivo:** cambiar las tarjetas de certificaciones por una tabla editorial.
- **Entra:** la tabla de `diseno.md` → Experiencia, el token `tinta3` y los títulos nuevos de `contenido.md`.
- **No entra:** certificaciones nuevas, dependencias ni cambios en el resto de Experiencia.
- **Rama / PR:** `feat/tabla-certificaciones` · `feat: cambiar certificaciones a tabla editorial`
- **Criterios de aceptación:**
  - Tres filas abren su credencial en otra pestaña; Registered Scrum Basics no es clicable.
  - En hover y con foco la fila se invierte y "Ver credencial" no cambia de ancho.
  - Desde 768 px, el emisor queda alineado con "NIU Solutions".
  - Sin desborde horizontal a 320, 390, 640, 768, 1024, 1200 y 1440 px. axe sin errores en reposo, en hover y con foco.

### Fase 7.12 — Casos de proyecto

- **Objetivo:** que cada proyecto se lea como un caso: problema, rol y resultado.
- **Entra:** resumen nuevo en las cuatro tarjetas, detalle completo en el modal (también en Radar y banguat-mcp) y Echo al final, como extra.
- **No entra:** cambios de paleta, tipografía o componentes visuales; quitar el `noindex` y el SEO que lo acompaña; Vercel Analytics, que va en otro PR.
- **Rama / PR:** `feat/casos-proyecto` · `feat: reescribir los casos de proyecto`
- **Criterios de aceptación:**
  - Orden: Radar Guatecompras, banguat-mcp, Portal 360, Portal para agentes de campo y Echo.
  - Los cuatro casos siguen el orden de bloques de `contenido.md`, sin datos que Ottoniel no haya dado.
  - Sin desborde horizontal a 320, 390, 768, 1024 y 1440 px, ni en la página ni en los modales. axe sin errores con cada modal abierto.

## Fase 8 — Despliegue y release v1.0.0

- **Objetivo:** producción en Vercel y primera versión etiquetada.
- **Cuándo:** después de la fase 7.12. La v1.0.0 sale ya con el rediseño oscuro.
- **Entra:** `CHANGELOG.md` (formato Keep a Changelog, escrito a mano), `package.json` a `1.0.0`, `metadataBase` con la URL final, casillas del plan completas. El `README.md` ya se reescribió junto con los docs de la v7; aquí solo se revisa.
- **No entra:** quitar el `noindex` (decisión aparte de Ottoniel, irá como PR `feat:` propio y v1.1.0), dominio propio si no está definido, inglés.
- **Rama / PR:** `chore/release-1.0.0` · `chore: preparar release v1.0.0`
- **Archivos:** `README.md`, `CHANGELOG.md`, `package.json`, `package-lock.json`, `src/app/layout.tsx`, `docs/plan.md`.
- **Criterios de aceptación:**
  - Producción en Vercel sirve el build de `main` y responde con `noindex`.
  - Las variables de entorno están en Vercel y el formulario funciona en producción.
  - Tras el merge: tag `v1.0.0` sobre el commit de `main` y GitHub Release con las notas del CHANGELOG.
- **Verificación:** comandos comunes; abrir la URL de producción en escritorio y móvil; `curl -s <url> | grep -i robots`; enviar un mensaje de prueba; Lighthouse contra la URL real; `git tag -l` y `gh release view v1.0.0`.
- **Requiere de Ottoniel:** mergear el PR y crear el tag `v1.0.0` y el GitHub Release después del merge.

---

## Decisiones tomadas

Las 21 dudas del plan inicial quedaron resueltas por Ottoniel el 2026-11-13 y están incorporadas en `contenido.md`, `diseno.md` (v4) y en las fases de arriba.

- **Barra fija (`diseno.md` v5, 2026-11-15):** el nombre de la barra aparece solo cuando el hero sale de la pantalla. Se incorpora a la fase 2 (`NavBrand.tsx`) y a la 404 de la fase 7.

- **Lighthouse:** se omite solo `is-crawlable` mientras dure el `noindex`. Al quitar el `noindex`, se quita también esa omisión.
- **Formulario:** Formspree. Ottoniel crea la cuenta y el formulario antes de la fase 6.
- **Vercel:** Ottoniel conecta el repo en la fase 1 (solo vistas previas).
- **`next.config.ts`:** se quitan `cacheComponents` y `partialPrefetching` en la fase 0.
- **Imagen og:** JPG estático 1200×630 en `public/og.jpg` (fase 7); `opengraph-image` de Next se descartó al probarlo con el build.
- **URL del sitio:** `*.vercel.app` por ahora, leída de `NEXT_PUBLIC_SITE_URL`; sin ella, del dominio de producción que define Vercel (`VERCEL_PROJECT_PRODUCTION_URL`).
- **Favicon:** "OM" en `src/app/icon.svg` (fase 0).
- **Maqueta:** es privada; no se abre. Manda `diseno.md`.
- **Release:** el tag `v1.0.0` y el GitHub Release los crea Ottoniel después del merge.
- **Ruleset:** Ottoniel marca el check `ci` como requerido después de la fase 1.
- **Año del pie:** calculado en el build.

- **Rediseño v6 (2026-11-29):** el sitio v5 se leía como plantilla de portafolio hecha con IA. Se quitan rótulos `[ 0N ]`, números de trazo, insignias, "Cómo trabajo" y el exceso de mono; se cierra la escala tipográfica a 10 estilos y dos excepciones; banguat-mcp pasa a ser el primer proyecto; se quita "Resultado" de Portal 360. Contenido en fase 7.2; diseño y nuevo orden de proyectos en fase 7.3, ambas antes del release v1.0.0.

- **Rediseño oscuro v7 (2026-12-22):** Ottoniel aprobó el prototipo oscuro, que reemplaza a la v6 completa. Se implementa en las fases 7.4 a 7.9, antes del release v1.0.0. Radar Guatecompras entra como proyecto insignia y "Este portafolio" sale de la lista.
- **Bio y stack de la v7 (2026-12-22):** Ottoniel aprobó la bio de Sobre mí tal como está en `contenido.md`. El stack va solo en el marquee del hero, sin sección propia, y se le suman MongoDB y MySQL, que el prototipo no tenía.
- **Formulario en v7:** sigue Formspree, ya integrado en la v1.

## Supuestos de la v7 por confirmar

Se escribieron con la opción recomendada. Si Ottoniel cambia alguno, se corrige en `contenido.md` o `diseno.md` antes de la fase indicada.

1. **"Este portafolio" sale de Proyectos** (7.7): el prototipo no lo incluye.
2. **"Cómo trabajo" lleva tres enlaces de prueba** (7.8).
3. **La terminal muestra respuestas reales** de noviembre de 2026, tomadas del README de banguat-mcp (7.6).
4. **Cifras de Radar fijas y con fecha**, sin consulta en vivo (7.6).
5. **404, `og` y favicon** (7.9): el prototipo no los incluye; `diseno.md` adapta los de la v6.

## Dudas abiertas

Ninguna bloquea el arranque de la fase 0. Dos puntos se confirman con el build, no con una decisión:

1. Si `opengraph-image.tsx` funciona con `output: 'export'` (fase 7). Resuelto: se usa el JPG estático.
2. Si el build queda limpio al quitar `cacheComponents` / `partialPrefetching` (fase 0).