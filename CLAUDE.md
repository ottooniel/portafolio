@AGENTS.md

# Portafolio de Ottoniel Menéndez

Sitio estático de una sola página: hero (con el stack), proyectos, experiencia, sobre mí y contacto. Es un portafolio simple; la parte full stack se demuestra en los proyectos que enlaza, no en el sitio.

## Fuentes de verdad

- `docs/contenido.md`: todos los textos del sitio. No inventes ni reescribas contenido: si falta algo, pregunta.
- `docs/diseno.md`: tokens y reglas visuales por sección (v7, versión oscura). Enlaza el prototipo aprobado; si difieren, manda el documento. No copies el código del prototipo tal cual. Si algo no está ahí, pregunta: no improvises diseño.
- `docs/plan.md`: plan de fases aprobado por Ottoniel. Sigue el orden y el alcance de cada fase; si hay que cambiarlo, propónlo antes.
- `public/`: assets ya optimizados. No agregues imágenes pesadas; todo nuevo va en WebP. `echo-trailer.mp4`, `echo-poster.webp` y `portrait.webp` están en uso: no los borres.

## Stack y decisiones

- Next.js (App Router, `src/`) + TypeScript + Tailwind. Exportación estática (`output: 'export'`): sin API routes, sin servidor, y `images.unoptimized: true`.
- Proyectos como MDX dentro del repo. Sin base de datos.
- Formulario de contacto con Formspree: el sitio es estático y el navegador envía directo al servicio, sin servidor propio. El ID del formulario va en una variable de entorno (`NEXT_PUBLIC_FORMSPREE_ID`), nunca en el repo.
- CI con GitHub Actions: lint, typecheck, build y Lighthouse. Dependabot para dependencias.
- Despliegue en Vercel con vista previa por PR. El sitio lleva `noindex` hasta que Ottoniel decida hacerlo público.
- Español primero. Versión en inglés en una segunda fase: no la implementes ahora.

## Comandos

- `npm run dev`: servidor de desarrollo
- `npm run lint`
- `npm run typecheck`: `next typegen && tsc --noEmit` (`next typegen` genera los tipos de rutas, como `LayoutProps`, que `tsc` necesita en un checkout limpio)
- `npm run build`

## Flujo de trabajo (obligatorio)

- Nunca hagas push directo a `main`: está protegida. Todo entra por rama corta + PR + squash merge.
- Ramas: `feat/…`, `fix/…`, `docs/…`, `chore/…`.
- Commits convencionales en español: `feat: agregar sección hero`, `fix: corregir contraste del botón`, `docs: …`, `chore: …`.
- Trabaja por fases, una rama y un PR por fase. Al terminar una fase, detente y espera la revisión. No empieces la siguiente por tu cuenta.
- Cada fase arranca desde `main` actualizada: `git switch main`, `git pull --prune` y luego la rama nueva.
- Las correcciones dentro de una fase van en la misma rama. `fix/…` solo para errores encontrados después de mergear.
- Si una fase cambia contenido, diseño o plan, actualiza `docs/` en el mismo PR. Al cerrar la fase, marca su avance en `docs/plan.md`.
- No hagas merge de los PR: los revisa y mergea Ottoniel. Después del merge, borra la rama local con `git branch -D <rama>` (con squash merge, `-d` no la reconoce como mergeada).
- Antes de cada commit corre `lint`, `typecheck` y `build`. No abras el PR si alguno falla.
- En fases visuales, abre el sitio en el navegador (escritorio y móvil) y compáralo con `docs/diseno.md` antes de abrir el PR. Describe en el PR qué verificaste.
- Descripción del PR: qué cambia, por qué y cómo se verificó.
- No cambies ajustes del repo en GitHub (rulesets, permisos, ramas protegidas).
- Nunca ejecutes `npm audit fix --force`. Para vulnerabilidades, `npm audit --omit=dev`; las de herramientas de desarrollo no bloquean.

## Convenciones de código

- Código, nombres y componentes en inglés. Textos visibles, commits y documentación en español.
- Componentes pequeños y reutilizables (`src/components`). Contenido separado del código (`src/content`).
- Estilos con Tailwind y tokens del tema; sin valores de color sueltos en los componentes.
- Server Components por defecto; `"use client"` solo donde haga falta (formulario, interacciones).
- No agregues dependencias nuevas sin explicar por qué en el PR.

## Calidad

- Accesibilidad: HTML semántico, un solo `h1`, contraste suficiente, foco visible con teclado, `alt` en imágenes.
- Movimiento: anima solo `transform` y `opacity`; los reveals ocurren una sola vez. Con `prefers-reduced-motion` todo queda quieto y completo, y sin JavaScript el contenido se ve igual.
- El acento `#2563EB` no se usa para texto sobre fondo oscuro: no llega a 4.5:1.
- Paleta de comandos y modal: foco atrapado, cierre con Esc y el foco vuelve a donde estaba.
- Rendimiento: objetivo de Lighthouse ≥ 90 en las cuatro categorías.

## Contenido y confidencialidad

- Nunca nombres al cliente de NIU Solutions ni muestres código, capturas ni datos internos de sus portales. Solo se dice "sector financiero".
- Sin etiquetas de estado: nada de "en desarrollo", "próximamente" ni "en progreso".
- Sin cifras, métricas ni logros inventados. Las cifras de Radar Guatecompras llevan su fuente y la fecha del dato, y se actualizan todas juntas.
- Las herramientas y respuestas de la terminal de banguat-mcp son las del paquete publicado, no ejemplos inventados.
- Nombre público: "Ottoniel Menéndez".