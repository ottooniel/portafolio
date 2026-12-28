# Contenido del portafolio de Ottoniel Menéndez

Fuente única de textos del sitio, según el rediseño v7 (prototipo aprobado el 22 de diciembre de 2026; ver `diseno.md`). Idioma: español. Voz: primera persona, directa.

## Reglas de contenido

- Cargo en el hero: "Full Stack Developer". Cargo en la experiencia: "Ingeniero de software" (igual que LinkedIn).
- Nombre público: "Ottoniel Menéndez". No usar ningún otro nombre completo.
- Confidencialidad: solo se dice "sector financiero". No nombrar al cliente ni mostrar código, capturas ni datos internos de NIU Solutions.
- Sin etiquetas de estado: nada de "en desarrollo", "próximamente" ni "en progreso". Solo lo que ya existe. "En producción" sí se usa en Radar Guatecompras: se comprueba abriendo el sitio.
- No incluir hackathons ni eventos. Los proyectos nuevos se agregan cuando existan, como PR y versión nueva.
- Sin cifras ni métricas inventadas. Toda cifra lleva su fuente y la fecha del dato, también en el sitio.
- Sin frases de relleno ni afirmaciones que no se puedan comprobar: si se afirma algo sobre el proceso, un resultado o la calidad, va con un enlace que lo pruebe o no va. El enlace basta una vez en la página: la línea del pie repite las tres afirmaciones de Sobre mí sin enlazarlas de nuevo.
- Etiquetas con mayúscula inicial ("Qué incluye", "Arquitectura", "Decisión clave"), no en mayúsculas sostenidas. Excepciones: el H1 del hero, que el CSS muestra en mayúsculas, y la navegación, que va en minúsculas (`01 // proyectos`).
- El sitio se despliega pero no se difunde: debe llevar `noindex` hasta que Ottoniel decida hacerlo público.

## Meta (SEO)

- Título: Ottoniel Menéndez | Full Stack Developer
- Descripción: Portafolio de Ottoniel Menéndez, Full Stack Developer en Guatemala. Portales web para el sector financiero sobre HubSpot CMS y proyectos propios que conectan agentes de IA con datos de Guatemala.

## Navegación y paleta

- Marca: `OM.`, con `aria-label` "OM. Ottoniel Menéndez, ir al inicio"
- Enlaces: `01 // proyectos` · `02 // experiencia` · `03 // sobre mí` · `04 // contacto`
- Botón: `Menú` (solo debajo de 1024 px) y `⌘K`, con `aria-label` "Menú ⌘K, abrir paleta de comandos (Ctrl o Cmd + K)"
- Paleta, campo: "Buscar sección o acción…"
- Paleta, cerrar: `Esc`, con `aria-label` "Esc, cerrar paleta"
- Grupos y comandos:
  - Ir a: las cuatro secciones. Solo al buscar: `Certificaciones`
  - Acciones: `Copiar correo`
  - Enlaces: `Abrir GitHub` · `Abrir LinkedIn` · `Abrir Radar Guatecompras`
- Pistas de la paleta, a la derecha de cada fila:
  - Proyectos: `01 //`
  - Experiencia: `02 //`
  - Certificaciones: `02 //`
  - Sobre mí: `03 //`
  - Contacto: `04 //`
  - Copiar correo: `ottonielm64@gmail.com`
  - Abrir GitHub: `github.com/ottooniel`
  - Abrir LinkedIn: `linkedin.com/in/ottoniel-menendez`
  - Abrir Radar Guatecompras: `radarguatecompras.com`
- Avisos: "Correo copiado" · "No se pudo copiar el correo"
- Sin resultados: "Nada coincide con “{búsqueda}”." y el botón `Ver todos los comandos`
- Ayuda: `↑ ↓ moverse` · `Enter abrir` · `Esc cerrar`

## Hero

- Línea superior: Guatemala · UTC-6
- H1: Ottoniel Menéndez
- Frase: Full Stack Developer · Portales financieros y productos con agentes de IA
- "Full Stack Developer" va en color `ink`; el resto, en `soft`.
- Botones: `Ver proyectos →` · `Contactar`
- Íconos: GitHub y LinkedIn, con nombre accesible "GitHub (se abre en otra pestaña)" y "LinkedIn (se abre en otra pestaña)"

### Stack (marquee del hero)

TypeScript / React / Next.js / Node.js / MongoDB / MySQL / MCP / HubSpot CMS / GitHub Actions / Canvas 2D

En v7 este marquee reemplaza la sección Stack. Cada tarjeta de proyecto lleva además sus propias tecnologías.

## Proyectos

- H2: Proyectos
- Nota: Productos propios en producción y trabajo de cliente.
- Orden: Radar Guatecompras y banguat-mcp (insignia); Portal 360, Echo y Portal para agentes de campo (bento).
- Nombre accesible de los chips: "Tecnologías de {proyecto}".
- "Este portafolio" sale de la lista en v7. Su prueba de proceso queda en la línea "Cómo trabajo" de Sobre mí.

### Radar Guatecompras

- Meta: Producto propio · En producción · radarguatecompras.com
- Descripción: Plataforma de datos públicos OCDS de compras del Estado de Guatemala, con servidor MCP para asistentes de IA.
- Chips: Next.js · OCDS · MCP
- Enlaces: `radarguatecompras.com ↗` → https://radarguatecompras.com · `Repositorio ↗` → https://github.com/ottooniel/radar-guatecompras

Panel, con datos al 22 de diciembre de 2026:

| Pestaña | Cifra | Nombre | Nota |
|---|---|---|---|
| Abiertos | 1,424 | concursos abiertos | Procesos de compra pública que reciben ofertas. |
| Adjudicados | 100,621 | concursos adjudicados | Procesos que ya tienen proveedor asignado. |
| Compradoras | 968 | unidades compradoras | Unidades del Estado con procesos adjudicados. |
| Proveedores | 4,842 | proveedores | Empresas y personas con procesos adjudicados. |

- Pie del panel: Fuente: datos públicos OCDS de compras del Estado · Datos al 22 dic. 2026
- De dónde salen: la cifra de abiertos está en la portada de radarguatecompras.com; las otras tres, en el resumen de su herramienta `explorar_compras` sin filtros. El prototipo decía 1,459 abiertos: ese número cambia cada día.
- Las cuatro cifras y la fecha se actualizan juntas, nunca una sola.
- Nombres accesibles: pestañas, "Indicadores de Radar Guatecompras"; cuadrícula de cifras, "Todos los indicadores".

### banguat-mcp

- Meta: Open Source · npm & MCP Registry
- Descripción: Servidor MCP por stdio con 6 herramientas sobre el servicio SOAP del Banco de Guatemala, con caché.
- Comando: `npx -y banguat-mcp` · botón `Copiar` → `Copiado` (si falla, `Reintentar`)
- Chips: TypeScript · Node.js · MCP SDK · Zod · Vitest · GitHub Actions
- Enlaces: `Repositorio ↗` → https://github.com/ottooniel/banguat-mcp · `npm ↗` → https://www.npmjs.com/package/banguat-mcp

Terminal. Los nombres de las herramientas son los del paquete 1.0.2 y las respuestas, las que publica su README:

`tipo_cambio_hoy()`

```json
{
  "fecha": "2026-11-22",
  "valor": 7.64781,
  "moneda": "USD"
}
```

`tipo_cambio_desde({ fecha_inicial: "2026-11-18" })`

```json
{
  "agrupacion": "diaria",
  "resumen": {
    "inicio": "2026-11-18",
    "fin": "2026-11-23",
    "valor_inicial": 7.64489,
    "valor_final": 7.64059,
    "variacion_pct": -0.0562467
  }
}
```

`monedas_disponibles()`

```json
{
  "monedas": [
    { "codigo": 2, "descripcion": "Dólares de EE.UU." },
    { "codigo": 24, "descripcion": "Euro" }
  ]
}
```

- Pie de la terminal: Respuestas de noviembre de 2026, recortadas · 6 herramientas por stdio
- Nombres accesibles: opciones, "Herramienta del servidor MCP"; botón en reposo, "Copiar el comando npx -y banguat-mcp". Avisos al copiar: "Comando copiado" · "No se pudo copiar".
- Las otras tres herramientas son `tipo_cambio_moneda`, `tipo_cambio_moneda_rango` y `convertir_monto`. No existen `tipo_cambio_dia`, `tipo_cambio_rango` ni `variables_disponibles`, que aparecían en el prototipo.

### Portal 360

- Flujo: Búsqueda de clientes → Vista 360 + historial → Ticket + seguimiento
- Meta: NIU Solutions · Sector financiero · Proyecto privado
- Texto: Portal interno de atención al cliente: búsqueda, vista 360 de personas y empresas, y tickets con formularios dinámicos que se arman desde HubDB.
- Chips: HubL · JavaScript · Serverless · HubDB
- Botón: `Ver detalle →`

Modal:
- Resumen: Portal interno con el que los agentes de atención identifican a un cliente, consultan su información en una sola vista y registran cada gestión como un ticket con seguimiento.
- Qué incluye:
  - Vista 360 → Datos, notas e historial de tickets de una persona o empresa en una sola pantalla.
  - Tickets → Registro en tres pasos: clasificación, campos según el asunto y confirmación.
  - Seguimiento → Lista de gestiones de cada agente y detalle con actividades, notas y documentos.
  - Administración → Usuarios, grupos de trabajo, auditoría y un editor visual de flujos.
- Arquitectura:
  - Frontend → HubL, CSS y JavaScript sin frameworks, sobre HubSpot CMS.
  - Lógica → Funciones serverless de HubSpot entre el portal y los datos.
  - Datos → Clientes y tickets en HubSpot; configuración de formularios en HubDB.
  - Permisos → Lo que cada persona ve y puede hacer depende de su rol.
- Decisión clave: La clasificación, los campos y sus opciones se configuran en HubDB, así negocio cambia el formulario sin tocar código.
- Nota: Proyecto privado de cliente: sin capturas ni demo pública.

### Portal para agentes de campo

- Flujo: Plan de visitas → Mapa + ruta → Visita + formulario
- Meta: NIU Solutions · Proyecto privado
- Texto: Portal para equipos en campo: agenda de visitas, mapa de clientes y sucursales, formularios de visita y cotizador, con permisos por rol.
- Chips: HubL · JavaScript · Serverless · HubDB · APIs de Google
- Botón: `Ver detalle →`

Modal:
- Resumen: Portal web con el que los equipos en campo planifican sus visitas, ubican a sus clientes en el mapa y registran cada visita, con vistas de supervisión y administración.
- Qué incluye:
  - Planificación → Agenda de visitas y citas, con listados y vista general del plan.
  - Visitas → Ejecución en campo con mapa, ruta y formularios de visita y de cobranza.
  - Clientes → Prospección y seguimiento de personas y empresas.
  - Cotizador → Cotización de productos, con detalle e historial.
  - Supervisión → Reportes de aprobación y seguimiento de la ejecución.
  - Administración → Usuarios, roles, grupos y sucursales.
- Arquitectura:
  - Frontend → Portal responsive con HubL, JavaScript y jQuery sobre HubSpot CMS.
  - Mapas → APIs de Google para mapas y rutas.
  - Lógica → Funciones serverless entre el portal y los datos de HubSpot.
  - Integración → API externa conectada con la API de HubSpot.
- Decisión clave: Roles y permisos en HubDB para administrar accesos sin desplegar código.
- Nota: Proyecto privado de cliente: sin capturas ni demo pública.

### Echo

- Meta: Juego arcade · 32 KB · 0 librerías
- Texto: Supervivencia en Canvas 2D y Web Audio con simulación determinista a 60 Hz.
- Descripción accesible del video: Animación de Echo: un punto se mueve y su recorrido se convierte en ecos que lo siguen
- Botón del video, solo con ícono. Nombre accesible: "Pausar video" mientras se reproduce y "Reproducir video" en pausa
- Enlaces: `Jugar ↗` → https://ottooniel.github.io/echo/ · `Repositorio ↗` → https://github.com/ottooniel/echo
- Botón: `Ver detalle →`

Modal:
- Resumen: Juego de supervivencia en Canvas 2D y Web Audio: el recorrido de cada ronda se vuelve un eco que te persigue.
- Render → Canvas 2D, sin librerías ni assets externos.
- Sonido → Web Audio generado en el navegador.
- Simulación → Determinista a 60 Hz.
- Peso → 32 KB en total.
- Decisión clave: Simulación con paso fijo para que cada partida se reproduzca igual.

Los tres modales llevan los rótulos "Arquitectura" y "Decisión clave". Los de los dos portales llevan además "Qué incluye", antes de "Arquitectura"; el de Echo no. Cada modal tiene su propio resumen, distinto del texto de la tarjeta.

## Experiencia

- H2: Experiencia

**NIU Solutions** · Ingeniero de software · dic. 2024 – actualidad · Híbrido

- Texto: Desarrollo de portales web para el sector financiero sobre HubSpot CMS (HubL, JavaScript, funciones serverless y HubDB).
- Chips: HubSpot CMS · HubL · JavaScript · Serverless · HubDB

**Formación** · En curso

- Ingeniería en Sistemas de Información y Ciencias de la Computación
- Universidad Mariano Gálvez de Guatemala

**Certificaciones** (nombre · emisor; con credencial pública, la fila lleva `Ver credencial ↗`; sin ella, `Credencial registrada`). Columnas: Emisor · Certificación · Credencial.

- Middle Developer Front End — JavaScript & React · ADA School — https://innova.learn.ada-school.org/certifications/682beee15399469ed776b1b1
- Registered Scrum Basics · Scrum Inc. (sin enlace: no hay credencial pública)
- Desarrollo de software con Claude Code · DataCamp — https://www.datacamp.com/completed/statement-of-accomplishment/course/1fffbd277d68e277f0eb9a760f487241b6fa2984
- Desarrollo de software con Cursor · DataCamp — https://www.datacamp.com/completed/statement-of-accomplishment/course/14f5c07fa48141b6cc8fdf45686c1dd4b2bf226a

Criterio: solo lo que respalda el perfil (React/JavaScript, trabajo en equipo con Scrum y desarrollo con herramientas de IA). Fuera: cursos introductorios de Cisco, "ISC2 Candidate" (no es una certificación) y Angular 17 (no es parte del stack). Más adelante se puede agregar cualquier otra que apunte al mismo perfil.

## Sobre mí

- H2: Sobre mí
- Primer párrafo: Soy desarrollador full stack en Guatemala. En NIU Solutions construyo portales para el sector financiero sobre HubSpot CMS.
- Segundo párrafo: En mis proyectos propios conecto agentes de IA con datos públicos del país: el tipo de cambio del Banco de Guatemala con banguat-mcp y las compras del Estado con Radar Guatecompras.
- Pie del retrato: Ottoniel Menéndez · Full Stack
- Pastilla: Guatemala · UTC-6

Línea "Cómo trabajo", con un enlace de prueba en cada parte:

- `Diseño antes de código` → https://github.com/ottooniel/portafolio/tree/main/docs
- `PRs cortos` → https://github.com/ottooniel/portafolio/pulls?q=is%3Apr+is%3Amerged
- `CI en GitHub Actions (lint, typecheck, build, Lighthouse)` → https://github.com/ottooniel/portafolio/actions/workflows/ci.yml

## Contacto

- H2: ¿Construimos algo juntos?
- Botón principal: ottonielm64@gmail.com, con `Copiar` → `Copiado` (si falla, `Reintentar`)
- Botón secundario: `Enviar mensaje` (abierto: `Cerrar formulario`)
- Formulario: Nombre · Correo · Mensaje · `Enviar →` · `Cancelar`
- Validación, mensajes propios bajo cada campo:
  - Nombre: Escribe tu nombre.
  - Correo: Escribe un correo válido.
  - Mensaje: Cuéntame un poco más (mínimo 10 caracteres).
- Enviando: `Enviando`
- Enviado: "¡Gracias! Recibí tu mensaje y te responderé pronto." y el botón `Escribir otro`. Los campos se vacían.
- Error de envío: "No se pudo enviar. Inténtalo de nuevo o escríbeme a ottonielm64@gmail.com." (el correo como enlace `mailto:`). Se conserva lo escrito y el botón dice `Reintentar →`.
- Reloj: Hora en Guatemala {hh:mm:ss} UTC-6
- Enlaces, con el texto visible:
  - `github.com/ottooniel` → https://github.com/ottooniel
  - `linkedin.com/in/ottoniel-menendez` → https://www.linkedin.com/in/ottoniel-menendez (sin tilde)
- Sin CV descargable por ahora.
- Pie, izquierda: © {año} Ottoniel Menéndez · Guatemala (el año se calcula al hacer el build)
- Pie, derecha: Diseño antes de código · Ramas cortas con PR · CI con GitHub Actions

## Accesibilidad

- Enlace para saltar la navegación: `Saltar al contenido` (a `#contenido`, el `main`). Solo se ve con el foco del teclado.

## Página 404

- Número decorativo: 404
- H1: Página no encontrada
- Texto: La página que buscas no existe o cambió de lugar.
- Línea de ruta: `GET {ruta} → 404`, con la ruta que el visitante intentó abrir (si no se puede leer, la línea no se muestra).
- Botón: `← Volver al inicio` (a `/`). Enlaces: `Ver proyectos` (a `/#proyectos`) · `Contactar` (a `/#contacto`).
- Título de la pestaña: Página no encontrada | Ottoniel Menéndez

## Assets

- Retrato: `portrait.webp`, nuevo (ver `diseno.md`).
- Imagen para redes (`og.jpg`): 1200×630, "Ottoniel Menéndez" y "Full Stack Developer", sin la palabra "Portafolio".
- Favicon: "OM" (`src/app/icon.svg`).
- Los videos, pósters y capturas de la v6 salieron del sitio en la fase 7.9. La lista está en `diseno.md`.
- URL del sitio: por ahora `*.vercel.app`, leída de `NEXT_PUBLIC_SITE_URL` para cambiarla cuando haya dominio (sin ella, se usa el dominio de producción de Vercel).

Colores y tipografía: ver `docs/diseno.md`.
