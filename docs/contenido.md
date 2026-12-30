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
- Orden: Radar Guatecompras y banguat-mcp (insignia); Portal 360, Portal para agentes de campo y Echo (bento). Echo va al final, como extra.
- Cada caso abre, en la tarjeta y en el modal, con el mismo resumen de 2 o 3 líneas (en escritorio): el problema, el rol de Ottoniel y el resultado.
- El modal de cada caso sigue este orden: Mi rol · Problema · Qué incluye · Arquitectura · Decisión clave · Qué descarté · Resultado. Echo no es un caso: conserva su detalle corto.
- Roles, alternativas descartadas y resultados son los que dio Ottoniel el 30 de diciembre de 2026. Lo que no se sabe se deja fuera; nunca se rellena.
- Nombre accesible de los chips: "Tecnologías de {proyecto}".
- "Este portafolio" sale de la lista en v7. Su prueba de proceso queda en la línea "Cómo trabajo" de Sobre mí.

### Radar Guatecompras

- Meta: Producto propio · En producción · radarguatecompras.com
- Descripción: La consulta en vivo de los datos abiertos de compras no permite buscar: pide el código de cada proceso. Desarrollé por mi cuenta una plataforma para encontrarlos y analizarlos, en producción y con carga diaria.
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

Modal:
- Resumen: el mismo texto de la tarjeta.
- Mi rol: Lo hice solo, de la carga de datos a la interfaz, con agentes de IA como herramienta de desarrollo.
- Problema: Quien vende al Estado necesita encontrar concursos abiertos, y quien analiza las compras, verlas en conjunto. La consulta en vivo de OCDS devuelve un proceso a la vez, y solo si ya conoces su código.
- Qué incluye:
  - Oportunidades → Compras abiertas para ofertar, con buscador, filtros y el detalle de cada una.
  - Análisis → Compras adjudicadas con cifras, proveedores y compras cercanas, con descarga en CSV.
  - Alertas → Un correo por la mañana con las compras abiertas nuevas de tu alerta, solo si hay.
  - Servidor MCP → Seis herramientas para consultar las compras desde un asistente de IA.
- Arquitectura:
  - Carga → Un ETL diario en GitHub Actions aplana los datos OCDS con DuckDB y los carga a la base.
  - Datos → Postgres en Supabase.
  - Web → Next.js en Vercel: las páginas y la API JSON.
  - MCP → Lee los datos por la API pública, sin base de datos ni secretos.
- Decisión clave: Cargar cada día los datos abiertos OCDS en mi propia base Postgres. La web, las alertas y el MCP usan esos mismos datos.
- Qué descarté: Depender de la consulta en vivo de OCDS: sirve para actualizar un detalle, no para buscar ni descubrir concursos nuevos.
- Resultado: En producción en radarguatecompras.com, con carga diaria de datos abiertos, alertas por correo y un servidor MCP publicado en npm y en el MCP Registry.
- Enlaces: los de la tarjeta y `MCP en npm ↗` → https://www.npmjs.com/package/radar-guatecompras-mcp

### banguat-mcp

- Meta: Open Source · npm & MCP Registry
- Descripción: El Banco de Guatemala cotiza contra el dólar y con dos convenciones. Desarrollé por mi cuenta un servidor MCP que responde en quetzales; está en npm.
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

Modal:
- Resumen: el mismo texto de la tarjeta.
- Mi rol: Lo hice solo, del cliente SOAP a la publicación en npm, con agentes de IA como herramienta de desarrollo.
- Problema: El euro llega como 1.0988 (USD por euro) y el peso mexicano como 19.02 (pesos por USD), datos del 20 nov. 2026. Un agente que lea la cifra tal cual diría que el euro está a Q1.10, cuando estaba a unos Q8.40.
- Qué incluye:
  - Dólar → Referencia del día y serie histórica, con resumen y puntos diarios, semanales o mensuales.
  - Otras monedas → Quetzales por unidad y serie entre dos fechas.
  - Conversión → Un monto a quetzales o desde quetzales.
  - Catálogo → Las monedas que publica el servicio, con su código.
- Arquitectura:
  - Protocolo → MCP por stdio: corre con npx en la máquina de quien lo usa.
  - Fuente → Servicio SOAP del Banco de Guatemala, con 10 segundos de espera como máximo.
  - Caché → En memoria: 1 hora para el dato del día y 24 horas para las series.
  - Pruebas → Vitest sobre respuestas reales del servicio guardadas en el repositorio.
- Decisión clave: Convertir a quetzales según la convención de cada moneda: euro, libra y DEG vienen en USD por unidad; el resto, en unidades por USD. La conversión usa la referencia del dólar de la misma fecha o, si falta, la anterior más cercana.
- Qué descarté: Exponer la cotización del SOAP tal cual, como hacía la primera versión. Al probarla contra el servicio real apareció el error del euro.
- Resultado: Publicado en npm y en el registro oficial de MCP (versión 1.0.2), open source con licencia MIT. Directorios como mcprush y M8ven lo indexaron solos a los pocos días. M8ven reportó una dependencia vulnerable y anotaciones faltantes; lo corregí en la 1.0.2: npm audit quedó en 0 vulnerabilidades y las 6 herramientas declaran sus anotaciones completas.
- Enlaces: los de la tarjeta y `Cambios de la 1.0.2 ↗` → https://github.com/ottooniel/banguat-mcp/compare/1ddce8e5...816d9aa0

### Portal 360

- Flujo: Búsqueda de clientes → Vista 360 + historial → Ticket + seguimiento
- Meta: NIU Solutions · Sector financiero · Proyecto privado
- Texto: Los agentes de atención necesitaban ver a cada cliente y registrar sus gestiones en un solo lugar. Desarrollé casi todo el portal; está en uso y el equipo de negocio cambia los formularios sin un desarrollador.
- Chips: HubL · JavaScript · Serverless · HubDB
- Botón: `Ver detalle →`

Modal:
- Resumen: el mismo texto de la tarjeta.
- Mi rol: Desarrollé casi todo el portal: frontend, funciones serverless, formularios en HubDB, administración y permisos. Otro desarrollador me apoyó en algunas fases. Trabajé con liderazgo de proyecto y directamente con el equipo de negocio del cliente.
- Problema: Los agentes de atención necesitaban identificar a un cliente, consultar su información en una sola vista y registrar cada gestión como un ticket con seguimiento.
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
- Qué descarté: Definir los formularios en código: cada cambio de negocio habría requerido un desarrollador y un despliegue.
- Resultado: Está en uso por los agentes de atención. El equipo de negocio ya cambia los formularios desde HubDB sin ayuda de un desarrollador.
- Nota: Proyecto privado de cliente: sin capturas ni demo pública.

### Portal para agentes de campo

- Flujo: Plan de visitas → Mapa + ruta → Visita + formulario
- Meta: NIU Solutions · Proyecto privado
- Texto: Los planes y las visitas de los equipos en campo se llevaban a mano. Como parte de un equipo, desarrollé visitas, mapas, supervisión y administración de un portal que hoy está en uso.
- Chips: HubL · JavaScript · Serverless · HubDB · APIs de Google
- Botón: `Ver detalle →`

Modal:
- Resumen: el mismo texto de la tarjeta.
- Mi rol: Desarrollé una parte del portal: agenda, mapas, rutas y formularios de visita, además de supervisión, roles y administración. Otros desarrolladores hicieron el resto. Trabajamos con liderazgo de proyecto y diseño UX/UI.
- Problema: Los planes y las visitas se llevaban a mano, en hojas de cálculo, papel o mensajes.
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
- Qué descarté: Definir los permisos en código: cada cambio de acceso habría requerido un despliegue.
- Resultado: Está en uso por los equipos en campo.
- Nota: Proyecto privado de cliente: sin capturas ni demo pública.

### Echo

- Meta: Extra · Juego arcade · 32 KB · 0 librerías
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

En el modal de Echo, el resumen es distinto del texto de la tarjeta.

## Experiencia

- H2: Experiencia

**NIU Solutions** · Ingeniero de software · dic. 2024 – actualidad · Híbrido

- Texto: Desarrollo de portales web para el sector financiero sobre HubSpot CMS (HubL, JavaScript, funciones serverless y HubDB).
- Chips: HubSpot CMS · HubL · JavaScript · Serverless · HubDB

**Formación** · En curso

- Ingeniería en Sistemas de Información y Ciencias de la Computación
- Universidad Mariano Gálvez de Guatemala

**Certificaciones** (nombre · emisor; con credencial pública, la fila lleva `Ver credencial ↗`; sin ella, `Credencial registrada`). Columnas: Emisor · Certificación · Credencial.

- Middle Developer Front End JavaScript - React · ADA School — https://innova.learn.ada-school.org/certifications/682beee15399469ed776b1b1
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
