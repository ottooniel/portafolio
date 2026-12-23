# Portafolio de Ottoniel Menéndez

Sitio personal de una sola página: proyectos, experiencia y contacto. Es estático y simple a propósito; la parte full stack se ve en los proyectos que enlaza, como [Radar Guatecompras](https://github.com/ottooniel/radar-guatecompras) y [banguat-mcp](https://github.com/ottooniel/banguat-mcp).

## Stack

- Next.js (App Router) con exportación estática, TypeScript y Tailwind CSS
- Proyectos en MDX dentro del repo, sin base de datos
- Formulario de contacto con Formspree
- GitHub Actions: lint, typecheck, build y Lighthouse
- Vercel, con vista previa por PR

## Desarrollo

Necesitas la versión de Node.js que indica `.nvmrc`.

```bash
npm ci
npm run dev
```

El sitio queda en [http://localhost:3000](http://localhost:3000).

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint |
| `npm run typecheck` | Genera los tipos de rutas y revisa TypeScript |
| `npm run build` | Exporta el sitio estático a `out/` |

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores. `.env.local` no se sube al repo.

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | ID del formulario de [Formspree](https://formspree.io) que recibe los mensajes de contacto (la parte final de `https://formspree.io/f/<id>`). Se lee al hacer el build; en Vercel va en Preview y Production. Si falta, el build no falla y el formulario muestra el estado de error. |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (por ejemplo `https://mi-dominio.com`). Con ella se arman las URL absolutas de Open Graph y Twitter (`og:image`). Es opcional: si falta, en Vercel se usa el dominio de producción del proyecto (`VERCEL_PROJECT_PRODUCTION_URL`) y, fuera de Vercel, `http://localhost:3000`. |

## Documentación

- [`docs/contenido.md`](docs/contenido.md): todos los textos del sitio
- [`docs/diseno.md`](docs/diseno.md): colores, tipografía y reglas por sección
- [`docs/plan.md`](docs/plan.md): fases, alcance y decisiones
- [`CLAUDE.md`](CLAUDE.md): reglas de trabajo para agentes de código

## Flujo de trabajo

`main` está protegida. Cada cambio entra por una rama corta (`feat/`, `fix/`, `docs/`, `chore/`), un pull request con el CI en verde y squash merge. Los commits siguen la convención de Conventional Commits, en español.
