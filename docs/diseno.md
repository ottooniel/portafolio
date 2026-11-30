# Diseño del portafolio de Ottoniel Menéndez (v6)

Especificación visual para implementar. Los textos viven en `docs/contenido.md`; este archivo define cómo se ven. Lo que no esté aquí, se pregunta: no se improvisa.

Maqueta de referencia (solo para Ottoniel): https://claude.ai/artifact/NsQJgyMtq3zUTLQLRFV8UF. Escritorio 1440 px y móvil 390 px. Corresponde a la v5: **la v6 no está maquetada**. Esta especificación es autosuficiente y manda sobre la maqueta si hay diferencias.

## Cambios de la v6 (rediseño editorial)

Objetivo: que el sitio no se lea como una plantilla de portafolio hecha con IA. La v5 era sobria, pero juntaba las marcas típicas de ese estilo: rótulos mono entre corchetes (`[ 01 ] PERFIL`), números gigantes solo de trazo, muchas etiquetas mono en mayúsculas con tracking amplio, una sección de cuatro columnas numeradas ("Cómo trabajo") e insignias sobre las imágenes (`01 / ECHO`). Se midieron 24 combinaciones distintas de familia, tamaño y peso en el sitio publicado, 6 de ellas en mono.

Qué cambia:

1. **Encabezados de sección:** solo el H2. Sin rótulo `[ 0N ] Nombre`.
2. **Tipografía:** escala cerrada de 10 estilos y dos excepciones declaradas (ver "Tipografía"). JetBrains Mono queda solo para código, fechas, nodos de diagrama y la línea de ruta de la 404. Las etiquetas pasan a Inter, con mayúscula inicial.
3. **Proyectos:** sin números grandes ni insignias sobre el medio; nuevo orden (banguat-mcp primero). La caja de los diagramas se ajusta al diagrama, sin alto mínimo.
4. **"Cómo trabajo" sale de Sobre mí** y pasa a la fila "Este portafolio" como "Cómo está hecho", con enlaces que lo prueban.
5. **Hero:** el botón circular con el icono `</>` se cambia por enlaces de texto (GitHub ↗ · LinkedIn ↗) y la frase nueva de `contenido.md`.
6. **Acento azul:** solo en enlaces (hover y subrayado), foco del formulario, el nodo HubDB y la etiqueta de categoría de cada proyecto. Ya no en números ni rótulos.
7. **Formulario:** campos con borde completo y etiqueta legible, en vez de solo una línea inferior.
8. **Menú móvil y 404:** sin números ni rótulos entre corchetes.

Lo que no cambia: colores, fondo y video del hero, foto, Space Grotesk + Inter, hairlines, tráiler de Echo, diagramas en HTML, estados del formulario, accesibilidad y movimiento al hacer scroll (salvo lo que dependía de las piezas quitadas).

## Cobertura de la maqueta

(Cobertura de la maqueta v5; las diferencias de la v6 están en "Cambios de la v6".)

- Escritorio: la página completa (nav, hero, Sobre mí con Cómo trabajo, cuatro proyectos, Experiencia, Stack, Contacto y pie).
- Móvil: la página completa, pero en Proyectos solo se dibujaron Echo y Portal 360; Este portafolio y Portal para agentes de campo siguen el mismo patrón.
- Móvil con el menú abierto: tablero aparte.
- Página 404: escritorio y móvil.
- Estados del formulario de contacto (enviando, enviado, error): tablero aparte.

## Dirección de estilo

Editorial, plano y sobrio. La identidad (azul marino casi negro y video de circuitos del hero) se conserva solo en el hero; el resto de la página es limpio, con mucho aire y jerarquía tipográfica. La regla es **quitar**, no agregar:

- Sin tarjetas con fondo translúcido ni brillos (glow), sin sombras, sin degradados decorativos, sin emojis.
- Sin chips ni píldoras: las tecnologías van como una línea de texto separada por ` · `.
- Separación entre secciones y filas con líneas finas (hairlines), no con cajas.
- El acento azul se usa poco y siempre con función: enlaces (hover y subrayado), foco de los campos, el nodo HubDB de los diagramas y la etiqueta de categoría de cada proyecto. Nunca como relleno grande ni en números o rótulos decorativos.
- Nada de texto "decorativo" ni frases de relleno; el copy es el de `contenido.md`.
- La estructura se nota por alineación, espaciado y jerarquía tipográfica, no por rótulos, numeraciones o insignias (v6). Si un elemento solo sirve para "parecer técnico", se quita.

## Tokens de color

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#030a1a` | Fondo de página y hero |
| `bg-alt` | `#050d22` | Fondo alterno de secciones (Proyectos, Stack) |
| `text` | `#f0f2f6` | Títulos y texto destacado |
| `text-body` | `#c3cad6` | Párrafos |
| `text-muted` | `#929baa` | Etiquetas, notas, subtítulo del hero, enlaces del nav |
| `accent` | `#1E90FF` | Hover y subrayado de enlaces, foco de campos, borde del nodo HubDB, etiqueta de categoría de proyecto |
| `line` | `rgba(255,255,255,.10)` | Hairlines de sección y filas |
| `line-strong` | `rgba(255,255,255,.22)` | Nodos de diagrama |
| `field-border` | `rgba(255,255,255,.38)` | Borde de los campos del formulario (3.49:1 sobre `bg`, cumple WCAG 1.4.11) |
| `outline-num` | `rgba(255,255,255,.30)` | Trazo del 404 (único número de trazo que queda en v6) |
| `danger` | `#ff7a7a` | Solo la etiqueta y la línea del estado de error del formulario (≈ 7.7:1 sobre `bg`) |
| `white` | `#ffffff` | Contorno de foco y hover del botón primario |
| `black` | `#000000` | Fondo del marco del tráiler de Echo |

El acento se cambia desde una sola variable CSS (`--accent`). Los demás colores se definen como variables en `globals.css` / `@theme` de Tailwind.

Contraste (calculado): `text` sobre `bg` ≈ 18:1; `text-body` ≈ 11:1; `text-muted` ≈ 6.5:1; `accent` sobre `bg` 6.1:1. El texto sobre fondo claro (`text` como relleno) usa `#030a1a`. Regla: nunca texto blanco sobre `#1E90FF` (3.2:1). El acento se usa solo como texto/línea sobre fondo oscuro.

## Tipografía

Tres familias con `next/font/google`:

- **Space Grotesk** (500, 600, 700): títulos y wordmark. Tracking `-0.035em` en títulos grandes, `-0.03em` en H3.
- **Inter** (400, 500, 600): cuerpo, botones, enlaces.
- **JetBrains Mono** (400): **solo** código (`npx -y banguat-mcp`), fechas de Experiencia, texto de los nodos de diagrama y la línea de ruta de la 404. Sin mayúsculas forzadas ni tracking amplio. No se usa para etiquetas, rótulos, números ni el pie (v6).

Escala cerrada (v6): **estos 10 estilos y las dos excepciones del final de la tabla, ninguno más**. Cada elemento de la página usa uno de ellos; si algo no encaja, se pregunta antes de crear un estilo nuevo. Se definen una vez como utilidades de Tailwind (`@theme` / `@utility`) y los componentes solo los referencian.

| Estilo | Familia y peso | Escritorio | Móvil | Usos |
|---|---|---|---|---|
| `display` | Space Grotesk 700 | `clamp(52px, 7.2vw, 104px)`, lh .98, tracking −.035em | 52 px | H1 del hero, "404" (solo trazo, con tamaño propio: `clamp(140px, 17vw, 240px)` / 132 px, lh .8) |
| `title-1` | Space Grotesk 600 | 48 px, lh 1.04, tracking −.035em | 34 px | H2 de sección, H1 de la 404 |
| `title-2` | Space Grotesk 600 | 32 px, lh 1.1, tracking −.03em | 26 px | H3 de proyecto, cargo en Experiencia, opciones del menú móvil |
| `title-3` | Space Grotesk 500 | 22 px, lh 1.4 | 19 px | Valores de Stack, carrera en Educación, correo en Contacto |
| `body-lg` | Inter 400 | 18 px, lh 1.65 | 16 px | Frase del hero, párrafos de Sobre mí, descripción de proyecto, texto de Contacto y de la 404 |
| `body` | Inter 400 (500 en "Decisión clave") | 16 px, lh 1.6 | 15 px (campos del formulario: 16 px) | Definiciones, viñetas, certificaciones, campos del formulario, correo del menú móvil |
| `ui` | Inter 500 / 600 en botones | 15 px (14 px en nav y pie) | 15 px | Botones, enlaces de texto, enlaces de la nav y del pie |
| `label` | Inter 500, `text-muted` | 13 px, lh 1.4 | 13 px | Etiquetas de definiciones ("Arquitectura", "Mi rol"), etiquetas de campos, categoría de proyecto (en `accent`), nota de proyecto privado, emisor de certificación |
| `small` | Inter 400, `text-muted` | 13 px | 13 px | © del pie, nota de los diagramas |
| `mono` | JetBrains Mono 400 | 13 px, lh 1.6 | 12 px | Código, fechas, nodos de diagrama, línea de ruta 404 |
| Excepción: subtítulo del hero | Space Grotesk 600 | `clamp(26px, 3vw, 40px)`, lh 1.1, tracking −.03em | 24 px | Solo el subtítulo del hero (en `text-muted`) |
| Excepción: nombre en la barra | Space Grotesk 600 | 18 px | 17 px | Solo el nombre de la nav y del menú móvil |

Énfasis por color, no por negrita: dentro de texto `text-body`, algunas palabras van en `text`. En la frase del hero: "sector financiero" y "agentes de IA". En Sobre mí no hay palabras resaltadas.

Criterio de aceptación: en la página principal del sitio construido, el número de combinaciones distintas de familia, tamaño y peso (medido en escritorio sobre los nodos de texto visibles) es ≤ 15, y en mono ≤ 2.

## Espaciado y forma

- Contenedor: máx. 1200 px, centrado, padding lateral 24 px (móvil 20 px).
- Padding vertical de sección: 112 px (móvil 72 px). Cada sección empieza con un hairline superior de 1 px en `line` (`.section-line`; ver "Movimiento al hacer scroll").
- Fondo alterno: Sobre mí y Contacto en `bg`; Proyectos y Stack en `bg-alt`. Experiencia en `bg`.
- Radios: botón 6 px, foto 6 px, nodos de diagrama 4 px.
- Cada sección abre solo con su H2 (`title-1`): Sobre mí, Proyectos, Experiencia, Stack, Contacto. **Sin rótulo** `[ 0N ] Nombre` (v6). `SectionHeader` queda como el H2 con el margen inferior que define cada sección.

## Puntos de quiebre

- < 768 px: navegación móvil (hamburguesa).
- ≥ 1024 px: dos columnas en Sobre mí, Proyectos y Contacto. Debajo de 1024 px, una columna (medio o foto arriba).
- Proyectos usa proporciones y no anchos fijos: medio ≈ 55 % y texto ≈ 45 %, con 72 px de separación (48 px entre 1024 y 1279 px).
- Experiencia y Stack mantienen la columna de etiqueta de 240 px desde 1024 px; debajo, la etiqueta va arriba.

## Navegación

- Barra fija, superpuesta al hero al cargar, alto 80 px (móvil 64 px), con hairline inferior `rgba(255,255,255,.08)`.
- Izquierda: el nombre "Ottoniel Menéndez" como texto (Space Grotesk 600, 18 px; móvil 17 px), enlace a `/`. Sin monograma, sin caja y sin raya. **Aparece solo cuando el hero sale de la pantalla**, para no repetir el H1 (ver "Comportamiento de la barra").
- Derecha (escritorio): Sobre mí, Proyectos, Experiencia, Stack, Contacto; Inter 14 px, peso 500, `text-muted`, hover `text`, separación 40 px.
- Móvil (< 768 px): botón hamburguesa de 44 px (dos líneas de 1.5 px, `aria-label="Abrir menú"`, `aria-expanded`).
- Comportamiento de la barra (la maqueta muestra solo el estado inicial, sobre el hero):
  - La barra es `position: fixed` arriba, ancho completo, z-index sobre el contenido. Al cargar es transparente, con el hairline inferior, y el nombre está oculto: solo se ven los enlaces (a la derecha) o la hamburguesa.
  - Cuando el hero sale de la pantalla (`IntersectionObserver` sobre el hero), la barra pasa a fondo `bg` sólido, mantiene el hairline y el nombre aparece a la izquierda con un fundido de 200 ms. Al volver al hero, se invierte. Con `prefers-reduced-motion: reduce` el cambio es inmediato.
  - Oculto significa `visibility: hidden` (no recibe foco ni lo lee un lector de pantalla); el espacio se conserva para que los enlaces no se muevan.
  - Sin JavaScript, el nombre queda visible y la barra con fondo `bg`.
  - Cada ancla (`#sobre-mi`, etc.) lleva `scroll-margin-top` igual al alto de la barra (80 px, móvil 64 px) para que el título de la sección no quede tapado.
  - En la 404 no hay hero: el nombre se muestra siempre y la barra va con fondo `bg`.
  - El menú móvil abierto es un panel aparte que cubre la página: su barra muestra siempre el nombre (el H1 queda tapado, así que no hay repetición).
- Menú abierto (maquetado): panel a pantalla completa con fondo `bg`, la misma barra de 64 px arriba (hairline inferior) con la hamburguesa convertida en X (`aria-label="Cerrar menú"`).
  - Lista: padding `32px 20px 0`. Cada fila: padding `20px 0`, hairline arriba (y abajo en la última), texto en `title-2` con `line-height: 1`. **Sin números** (v6).
  - Bloque inferior: padding `24px 20px 40px`, separación 16 px. Correo en `body`; debajo "GitHub ↗" y "LinkedIn ↗" en `ui` (15 px), `text-muted`, separados 24 px. Se cierra con la X, con `Esc` y al elegir un enlace; el foco queda atrapado mientras está abierto.

## Hero

- Altura mínima 810 px (móvil 760 px).
- Fondo: `hero_loop.mp4` a pantalla completa, `object-fit: cover`, `object-position: right center` (móvil `78% center`). Atributos `muted autoplay loop playsinline` y póster `hero_poster.webp`. Con `prefers-reduced-motion: reduce`, solo el póster.
- Contenido alineado a la izquierda (en móvil, anclado abajo), en este orden: H1, subtítulo, frase, botones, fila de GitHub + ubicación.
- Capa de legibilidad en móvil, con tres paradas (como la maqueta): `rgba(3,10,26,.55)` arriba, `rgba(3,10,26,.2)` al 40 % y `bg` abajo. Encima, detrás del bloque de texto, un degradado de transparente a `bg` al 85 % en los primeros 104 px (el padding superior del bloque), que sigue al 85 % hasta abajo: el texto no se lee sobre las líneas del circuito. En escritorio, abajo del hero, desvanecido de 160 px hacia `bg`.
- Medidas (escritorio ≥ 768 px / móvil). El contenido va dentro del contenedor de 1200 px:
  - Posición: escritorio, centrado en vertical; el padding del contenido es 56 px arriba y 120 px abajo, medido debajo de la barra de 80 px. Móvil: anclado abajo, padding `40px 20px 72px`.
  - H1: Space Grotesk 700, `clamp(52px, 7.2vw, 104px)` (móvil 52 px), `line-height: .98`, tracking −.035em.
  - Subtítulo: margen superior 20 / 16 px; Space Grotesk 600, `clamp(26px, 3vw, 40px)` (móvil 24 px), `line-height: 1.1`, tracking −.03em, `text-muted`.
  - Frase: margen superior 28 / 22 px; 18 / 16 px, `line-height: 1.65`, `text-body`, ancho máximo 520 px.
  - Fila de botones: margen superior 40 / 32 px; separación entre botón y enlace 32 / 24 px; alineados al centro.
  - Botón primario: alto mínimo 48 px, padding horizontal 24 / 22 px, radio 6, texto Inter 15 px **600**, flecha a 10 px.
  - "Contactar": Inter 15 px 500, color `text`, subrayado fino a 4 px del texto.
  - Fila inferior (v6): margen superior 56 / 40 px. Dos enlaces de texto, "GitHub ↗" y "LinkedIn ↗" (`ui`, color `text-body`, subrayado fino que pasa a `accent` en hover, área táctil de 44 px), separados 28 / 24 px; después un separador vertical de 1 × 16 px en `rgba(255,255,255,.18)` y "Guatemala" en `label` (`text-muted`). Abren en pestaña nueva con `rel="noopener noreferrer"` y el `↗` lleva `aria-hidden`; el nombre accesible incluye "(abre en una pestaña nueva)". **Se quita el botón circular con el icono `</>`**: no decía a dónde llevaba.
- Botones: el primario pasa a blanco puro en hover; el subrayado de "Contactar" pasa a `accent` en hover.
- La frase del hero no lista tecnologías (v6); el stack vive en la sección Stack. No se agregan chips.

## Sobre mí

- Escritorio: foto a la izquierda (400 px, proporción 4:5, `object-position: top`, radio 6, borde `rgba(255,255,255,.12)`, sin brillo) y texto a la derecha; separación 96 px, alineados arriba. Móvil: título, foto a todo el ancho y texto debajo.
- Dos párrafos de `contenido.md`. Debajo, lista de definiciones con hairlines (arriba de cada fila y abajo de la última): etiqueta en `label` a 140 px (Ubicación, Estudios, Trabajo, con mayúscula inicial) y valor en `body` color `text` (en Trabajo, "NIU Solutions ↗" es un enlace de texto externo seguido de "desde dic. 2024" en `text`). Sin iconos.
- Disposición en escritorio (≥ 1024 px): la foto ocupa la columna izquierda desde el borde superior de la sección. El H2, los párrafos y la lista de definiciones van en la columna derecha, alineados con la parte superior de la foto (el encabezado **no** va encima de las dos columnas). Móvil y tablet: H2, foto, párrafos y lista, en ese orden.
- Medidas (escritorio / móvil):
  - H2 → primer párrafo: 36 / 32 px. En móvil, foto → primer párrafo: 32 px. El espacio bajo el H2 de las demás secciones lo define cada sección (Proyectos usa 72 / 48 px), así que el encabezado recibe ese margen como parámetro.
  - Foto: ancho 400 px; entre 768 y 1023 px conserva un máximo de 400 px alineada a la izquierda (no se estira); en móvil, ancho completo.
  - Párrafos: `body-lg`, `line-height: 1.7`, ancho máximo 620 px, separados 20 / 18 px.
  - Lista de definiciones: margen superior 48 / 40 px, ancho máximo 620 px. Filas con padding 16 / 14 px, separación 24 / 16 px entre etiqueta y valor. Etiqueta de 140 / 104 px de ancho.
- Sin `bg.webp` en esta sección.
- **Sin "Cómo trabajo" (v6).** Se quita el `h3` y la cuadrícula de cuatro puntos; `HowIWork.tsx` se elimina. Su contenido pasa a la fila "Este portafolio" (ver "Cómo está hecho" en Proyectos).

## Proyectos

Cinco filas editoriales apiladas, cada una separada por hairline y con 72 px de padding vertical. Orden (v6): banguat-mcp, Portal 360, Portal para agentes de campo, Echo, Este portafolio. El orden vive en `src/content/projects/index.ts`.

Estructura de cada fila (≥ 1024 px): dos columnas, medio a la izquierda (≈ 55 %) y texto a la derecha (≈ 45 %), separación 72 px (48 px entre 1024 y 1279 px), **alineadas arriba**. Debajo de 1024 px: una columna, medio arriba.

**Columna de texto, en orden:**
1. Categoría en `label`, color `accent` (por ejemplo "Servidor MCP · npm y MCP Registry", "Juego arcade · Build&Play de Open2", "Sitio web", "Caso de estudio"). En los casos de estudio, debajo y en `label` color `text-muted`: "Proyecto privado de cliente, sin demo pública". **Sin número grande** (v6).
2. H3 (`title-2`).
3. Proyectos públicos: descripción (`body-lg`, `text-body`) y, con hairline arriba, dos definiciones apiladas: "Arquitectura" (valor en `body`, `text-body`, piezas separadas por ` · `) y "Stack" (valor en `body`, `text`). Casos de estudio: lista de definiciones en cuadrícula de 2 columnas con hairline arriba: Contexto (ancho completo), Mi rol / Qué construí, Integraciones si aplica (ancho completo), Decisión clave (ancho completo, etiqueta en `label` `text-muted` como las demás, texto en `body` peso 500 color `text`) y Stack (ancho completo, valor en `body`). **Sin "Resultado"** (v6). Todas las etiquetas en `label`.
4. Públicos: enlaces de texto con subrayado fino y flecha ↗ ("Repositorio ↗", "npm ↗", "Jugar ↗"), separación 28 px. Casos de estudio: sin enlaces.
5. Solo en "Este portafolio": bloque **"Cómo está hecho"** (ver abajo).

**Columna de medio:**
- Desde 1024 px es `position: sticky` con `top: 96px`, alineada arriba: acompaña la lectura cuando la columna de texto es más larga.
- banguat-mcp: captura 16:10 (`banguat-mcp.webp`), radio 6, borde `line`.
- Echo: el tráiler vertical (4:5) dentro del marco 16:10 con fondo `#000` y `object-fit: contain`. El fondo del juego es negro, así que las franjas laterales no se notan. `<video muted loop playsinline preload="none" poster="echo_poster.webp">` con `echo_preview.mp4`. Se reproduce solo mientras está en pantalla (IntersectionObserver) y se pausa al salir; con `prefers-reduced-motion: reduce` se queda en el póster. Sin controles ni sonido; el video es decorativo (`aria-hidden="true"`) porque el texto de la fila ya lo describe. En móvil, el marco pasa a 4:5 y el video ocupa todo el ancho.
- Este portafolio: miniatura 16:10, radio 6, borde `line`, con la captura del hero del sitio construido (`portafolio.webp`, 1296 × 810; ver "Assets"). Se vuelve a tomar al terminar el rediseño v6.
- **Sin insignias sobre el medio** (`01 / ECHO`…) en ninguna fila (v6).
- Casos: caja con borde `line` y fondo `rgba(255,255,255,.02)` (único "contenedor" permitido) con el diagrama y, debajo del diagrama, la nota "Diagrama simplificado, sin datos del cliente" en `small`. La caja **se ajusta al diagrama: sin alto mínimo** (v6); no se estira para igualar la columna de texto.

**Cómo está hecho (solo en la fila "Este portafolio"):**
- Después de los enlaces, a 32 / 28 px, un `h4` "Cómo está hecho" en `label` color `text-muted`.
- Lista de definiciones con hairline arriba de cada fila: a la izquierda el punto en `body` peso 500 color `text` ("Diseño antes de código"); a la derecha, una línea en `body` `text-body` y el enlace de prueba ("Ver docs ↗", "Ver pull requests ↗", "Ver CI ↗") como enlace de texto. Desde 640 px, dos columnas (punto 200 px · detalle, separación 20 px); en móvil, el detalle debajo.
- Medidas (escritorio / móvil): `h4` → lista 12 px; filas con padding 16 / 14 px; punto → detalle en móvil y línea → enlace 6 px.
- Puntos y enlaces en `contenido.md`. El punto "Historial legible" solo se muestra cuando exista el CHANGELOG y el tag v1.0.0.

**Medidas de las filas (escritorio / móvil):**
- Fila: padding vertical 72 / 48 px. Separación entre el medio y el texto por debajo de 1024 px: 32 / 24 px.
- Columna de texto: bloques separados 20 / 18 px. Categoría → H3: 12 px.
- Lista de definiciones: hairline arriba con padding superior de 20 / 18 px. Públicos: apiladas con 20 / 18 px entre ellas. Casos de estudio: dos columnas desde 640 px (separación 24 px vertical, 28 px horizontal); en móvil, una sola columna con 20 px entre filas. Etiqueta → valor: 6 px.
- Enlaces: separación 28 / 24 px, con 4 px extra arriba en escritorio.
- Código en línea: `white-space: nowrap`, no se parte entre líneas.
- Caja del diagrama: radio 6, borde `line`, fondo `rgba(255,255,255,.02)`, padding 40 × 32 px (móvil 28 × 16 px). Diagrama centrado; nota a 24 / 20 px debajo, alineada a la izquierda. Nodos con padding 12 × 10 px (móvil 10 × 6 px).
- Mayúsculas: el texto de cada valor empieza con mayúscula en el propio contenido (no se resuelve con CSS). Las piezas de "Arquitectura" y "Stack" solo llevan mayúscula en la primera pieza de la línea, salvo nombres propios ("Funciones serverless" abre su línea de stack; en "Arquitectura" solo la primera pieza).

### Diagramas
HTML y CSS, no imágenes (accesibles y editables).

- Nodos: texto en `mono` (13 / 12 px), borde 1 px `line-strong`, radio 4, sin relleno, centrados.
- Conectores: líneas de 1 px `rgba(255,255,255,.3)`; 32 px horizontales (14 px en móvil). Una línea vertical de 40 px (28 px en móvil) baja del nodo central al nodo de datos.
- El nodo de datos (HubDB) es el único con borde `accent`, al 46 % del ancho (62 % en móvil). En el portal de campo, el nodo central ("Portal responsive") lleva borde `rgba(255,255,255,.55)` para marcarlo.
- Portal 360: Pantallas HubL → Funciones serverless → API de HubSpot; debajo, HubDB · formularios dinámicos.
- Portal de campo: API externa · acceso → Portal responsive → APIs de Google · mapas; debajo, HubDB · roles y permisos.
- El diagrama es una fila de tres nodos incluso en móvil (con tipografía menor). Contenedor con `role="img"` y `aria-label` que describe el flujo.

## Accesibilidad

- Un solo `h1`. HTML semántico: `header`, `nav`, `section` con `id`, `article`, `dl`.
- Foco visible: contorno blanco de 2 px con desplazamiento de 4 px en enlaces y botones.
- Áreas táctiles de al menos 44 px (hamburguesa) y 48 px en botones de texto. Los enlaces de texto dentro de la nav, el pie, el menú móvil y los párrafos amplían su área de toque a 44 px con un pseudoelemento invisible, sin cambiar su caja ni su aspecto. Los enlaces de texto sueltos (hero, enlaces de proyecto, pruebas de "Cómo está hecho", GitHub y LinkedIn de Contacto) miden 44 px de alto con `padding-block` de 11 px y el mismo margen negativo, sin mover el layout; su contorno de foco rodea esa caja.
- Enlace "Saltar al contenido": primer elemento enfocable de la página (antes de la nav), con destino el `main` (`id="contenido"`, `tabIndex={-1}` para que reciba el foco). Oculto hasta recibir foco; con foco aparece arriba a la izquierda, fijo a 16 px del borde, por encima de la nav (`z-index` mayor), con el estilo del botón primario (fondo `text`, texto `bg`, radio 6, Inter 15 px peso 600, padding `12px 20px`) y el contorno de foco blanco de 2 px con 4 px de separación. También en la 404.
- Iconos decorativos con `aria-hidden="true"`. La foto lleva `alt` ("Retrato de Ottoniel Menéndez"); las miniaturas decorativas, `alt=""`.
- Movimiento: solo las transiciones de hover (≤ 250 ms), el video del hero, el tráiler de Echo y, al hacer scroll, el revelado y el trazo del hairline de cada sección (ver "Movimiento al hacer scroll"). Los videos y las animaciones de scroll respetan `prefers-reduced-motion: reduce`: con esa preferencia, los videos quedan en su póster y el contenido se muestra estático y completo.
- El "404" de trazo es decorativo (`aria-hidden="true"`).

### Movimiento al hacer scroll

Solo CSS (scroll-driven animations), sin JS ni dependencias, y solo con `opacity` y `transform` (sin CLS ni efecto en el LCP). Todo va dentro de `@supports (animation-timeline: view())` y `@media (prefers-reduced-motion: no-preference)`: si falla cualquiera de las dos condiciones, nada queda oculto.

- **Revelado (`.reveal`):** fundido de 0 a 1 y 24 px hacia arriba al entrar en pantalla, con `animation-timeline: view()` y rango `entry 0%` → `cover 25%`. Se aplica a `SectionHeader` (las cinco secciones), a cada fila de proyecto (`article`), a cada fila de Experiencia (puesto, educación, certificaciones) y a cada fila de Stack.
- **Escalonado:** se elimina en v6 junto con Cómo trabajo (`.reveal-stagger` sale de `globals.css`).
- **Hairline que se dibuja (`.section-line`):** el hairline superior de cada sección es un `::before` de 1 px que crece de izquierda a derecha (`scale` de 0 a 1 en X) con la línea de tiempo de la sección (`view-timeline: --sec block`), rango `entry 0px` → `entry 240px`. Sin soporte, es una línea fija de 1 px. Los hairlines de las filas no se animan.
- **Sin movimiento al hacer scroll:** hero, nav, pie, página 404, columna de texto y formulario de Contacto (de Contacto solo se revela el `SectionHeader`), región de estado del formulario. Sin parallax, barra de progreso, scroll-snap, secciones fijas, texto partido en letras, contadores ni `will-change`.
- Al saltar a una sección con las anclas de la nav, su encabezado y su hairline ya se ven completos.

Soporte: Chrome/Edge 115+, Safari 26+, Firefox 159+ (≈ 89 % de usuarios, Baseline 2026). Sin soporte, el contenido se muestra estático y completo gracias a `@supports`.

## Assets

| Archivo | Uso |
|---|---|
| `hero_loop.mp4` + `hero_poster.webp` | Fondo del hero |
| `hs_glasses.webp` | Foto de Sobre mí |
| `echo_preview.mp4` + `echo_poster.webp` | Tráiler de Echo en la fila del proyecto (720×900, sin audio, 1,1 MB); póster en el fotograma de "Ronda 4 · 3 ecos" |
| `echo.webp` | Versión 16:10 del póster (1600×1000) para usos estáticos, como una futura imagen `og` del proyecto |
| `cover.webp` | Respaldo para un proyecto nuevo sin captura |
| `bg.webp` | Sin uso en esta versión; se conserva en el repo por si hace falta |
| `portafolio.webp` | Captura del hero para la fila "Este portafolio" (1296×810, 16:10) |
| `banguat-mcp.webp` | Captura de Claude Code usando `convertir_monto` para la fila "banguat-mcp" (1296×810, 16:10) |
| `og.jpg` | Imagen para redes de 1200×630: fondo `hero_poster.webp`, nombre y cargo en Space Grotesk, sin la palabra "Portafolio". JPG estático: `opengraph-image` de Next no pinta el fondo WebP y exporta el archivo sin extensión |

**Imagen `og` (1200 × 630):** fondo `hero_poster.webp` a cubrir, `object-position: right center`, con un degradado de izquierda a derecha de `bg` (hasta el 35 %) a `rgba(3,10,26,.2)`. Contenido alineado a la izquierda, a 72 px del borde y 72 px del borde inferior, anclado abajo: "Ottoniel Menéndez" en Space Grotesk 700, 96 px, `line-height` 1, tracking −.035em, color `text`; debajo, a 20 px, "Full Stack Developer" en Space Grotesk 500, 40 px, color `text-body`. Sin logos, sin la palabra "Portafolio", sin URL y sin adornos. (Esta composición la define el diseño; si el resultado no convence, se ajusta en la revisión del PR.)

**Captura "Este portafolio" (`public/portafolio.webp`, 1296 × 810):** se vuelve a tomar al cerrar el rediseño v6, igual que antes: solo el hero del sitio construido (`npx serve out`), con la ventana de 1296 × 810 px: el hero mide 810 px de alto mínimo, así que esa ventana da exactamente 16:10 sin que asome la sección siguiente, con `prefers-reduced-motion: reduce` emulado (se ve el póster, sin video), `scrollY = 0` y la nav en su estado sobre el hero (nombre oculto). WebP calidad ~80, idealmente < 150 KB. En `portafolio.mdx`, `width: 1296` y `height: 810`, y se quita el comentario de "mientras no haya captura".

Todo formato nuevo en WebP, salvo `og`.

## Experiencia (fondo `bg`)

- Filas con hairline arriba y 40 px de padding vertical (móvil 28 px). Escritorio: columna izquierda fija de 240 px y contenido a la derecha, separación 48 px.
- Puesto: a la izquierda, fechas en `mono` sin mayúsculas forzadas (`dic. 2024 – actualidad` en `text`) e "Híbrido" debajo en `label` `text-muted`. A la derecha, el cargo como H3 (`title-2`), la empresa en `body` `text-muted` (enlace de texto externo "NIU Solutions ↗"; el hover pasa el texto a `text` y el subrayado a `accent`) y las viñetas en `body` `text-body` (marcador `text-muted`, máx. 720 px).
- Educación: etiqueta "Educación" en `label` a la izquierda; a la derecha la carrera en `title-3` y "Universidad Mariano Gálvez de Guatemala · En curso" en `text-muted`.
- Certificaciones: etiqueta "Certificaciones" en `label` a la izquierda; a la derecha una lista con separadores muy tenues (`rgba(255,255,255,.07)`): nombre en `body` `text` a la izquierda y emisor en `label` `text-muted` a la derecha (en móvil, el emisor debajo). Cuando la credencial tiene página pública, el nombre es un enlace de texto externo (subrayado fino, `↗` al final, hover como los demás enlaces); sin página pública queda en texto plano. Nunca PDF en el repo.
- Medidas (escritorio / móvil):
  - H2 → primera fila: 64 / 40 px.
  - Puesto: empresa a 8 px bajo el cargo; la lista de viñetas a 24 px de la empresa, con 12 px entre viñetas (máx. 720 px) y sangría de 18 px más 6 / 4 px de padding en cada ítem. Fechas y modalidad separadas 8 px.
  - Educación: la carrera en `title-3`; la universidad va a 8 px debajo, en `body` `text-muted`.
  - Certificaciones: padding de cada fila 16 / 12 px (la primera sin padding superior y la última sin inferior). El emisor va en `label`.
  - Stack: padding de cada fila 28 / 20 px; la tecnología en `title-3`, y 8 px entre etiqueta y valor en móvil. H2 → primera fila: 64 / 40 px.
- En móvil todo va en una columna: la etiqueta o las fechas arriba de cada bloque.

## Stack (fondo `bg-alt`)

- Lista de definiciones con hairlines, una fila por categoría: Frontend, Backend, Datos, CMS, Herramientas.
- Escritorio: etiqueta en `label` de 240 px a la izquierda (Frontend, Backend…) y, a la derecha, las tecnologías en `title-3` (en móvil, debajo de la etiqueta). Los separadores ` · ` van en `text-muted`. Sin chips ni logos.

## Contacto (fondo `bg`)

- Escritorio en dos columnas (separación 96 px). Móvil: una columna con el formulario debajo.
- Izquierda: H2 "Contacto" (`title-1`), el texto en `body-lg` `text-body`, el correo como enlace `mailto:` en `title-3` con subrayado fino y, debajo, "GitHub ↗" y "LinkedIn ↗" como enlaces de texto.
- Derecha (v6): cada campo tiene su `label` arriba (`label`, color `text-body`, mayúscula inicial: "Nombre", "Correo", "Mensaje") y una caja con borde completo de 1 px `field-border`, radio 6, fondo `rgba(255,255,255,.02)`, padding 14 × 16 px; 48 px de alto (el mensaje, mínimo 128 px). Con foco, el borde pasa a `accent` y se agrega `box-shadow: 0 0 0 1px var(--accent)`. Se cambia la línea inferior sola porque apenas se reconocía como campo. Botón primario igual al del hero: "Enviar mensaje →" (en móvil, a todo el ancho).
- Estados (maquetados en su tablero; textos en `contenido.md`):
  - **Enviando:** cada campo (etiqueta y caja incluidas, no solo el texto escrito) queda de solo lectura al 60 % de opacidad y el formulario lleva `aria-busy="true"`. El botón queda deshabilitado (`cursor: progress`) con el loader **antes** del texto ("◌ Enviando", separación 12 px) y sin flecha: anillo SVG de 16 px (círculo de radio 6,5), trazo 1.75 px, pista `rgba(3,10,26,.2)` y arco `bg` que gira en 0.8 s lineal. Con `prefers-reduced-motion: reduce` el anillo no gira. El botón tiene `min-width: 196px` para que no cambie de ancho entre estados.
  - **Enviado:** los campos se vacían. Debajo del botón, una región `role="status"` / `aria-live="polite"` con hairline arriba (`line`), etiqueta en `label` color `accent` ("Mensaje enviado") y el mensaje en `body` `text`.
  - **Error:** los campos conservan lo escrito y el botón dice "Reintentar →". La misma región, con la línea superior en `rgba(255,122,122,.35)`, etiqueta en `danger` y el mensaje en `text` con el correo como enlace subrayado. El estado no depende solo del color: la etiqueta dice qué pasó.
  - Sin cajas, sin íconos de check o cruz.
- Medidas del bloque (escritorio / móvil):
  - Sección: padding `112px 0 96px` (móvil `72px 20px`). Las dos columnas son flexibles (izquierda base 440 px, formulario base 480 px) con separación 64 px vertical y 96 px horizontal.
  - H2: margen `0 0 24px` (móvil `0 0 18px`), estilo `title-1`.
  - Texto: 18 / 16 px, `line-height` 1.65 / 1.6.
  - Correo: 40 / 28 px bajo el texto, padding inferior del subrayado 6 / 5 px. GitHub y LinkedIn: 32 / 24 px bajo el correo, separados 28 / 24 px, 15 px peso 500.
  - Formulario: separación entre campos 32 / 28 px, con 8 px de padding superior en escritorio y 48 px de margen superior en móvil. Etiqueta y campo separados 8 px.
  - Campos (v6): 48 px de alto, texto en `body` a 16 px también en móvil (con menos, iOS hace zoom), padding 14 × 16 px, borde 1 px `field-border`, radio 6, fondo `rgba(255,255,255,.02)`; la transición del borde es de 0.2 s. Mensaje: mínimo 128 / 120 px, `line-height` 1.6, redimensionable en vertical. Los campos no llevan `placeholder`.
  - Foco en un campo: `outline: none`, borde en `accent` y `box-shadow: 0 0 0 1px var(--accent)` (2 px visibles en total; es el indicador de foco). El resto de elementos usa el foco blanco de 2 px con 4 px de separación.
  - Botón: 48 px de alto en escritorio (52 y a todo el ancho en móvil), padding 0 24 px, radio 6, `gap` de 10 px, Inter 15 px peso 600, fondo `text`, texto `bg`. En escritorio va alineado a la izquierda, con `min-width: 196px` para que no cambie de ancho entre estados.
  - Región de estado: queda como último hijo del formulario (misma separación que los campos), con padding superior de 20 px; la etiqueta en `label` y el mensaje a 8 px debajo en `body`.
  - En el tablero de estados los campos se ven más compactos (separación 28 px, mensaje de 104 px) solo para caber en la lámina; en el sitio se usan las medidas de este bloque.
- Envío: el campo del correo se llama `email` en el HTML (así el servicio lo toma como remitente), los otros dos `name` y `message`, más un campo oculto `_gotcha` como trampa para bots. Se envía con `fetch` (JSON) al endpoint del servicio; el ID viene de `NEXT_PUBLIC_FORMSPREE_ID`. Si la variable no existe, el formulario muestra el estado de error.
- Hover: los enlaces de contacto y pie siguen el mismo criterio que el resto: el subrayado pasa a `accent` y el texto a `text`.
- Sin botón de CV por ahora.

## Página 404 (`src/app/not-found.tsx`)

- Misma nav que el sitio (los enlaces apuntan a `/#seccion`) y un pie mínimo con el © bajo hairline.
- Fondo: `hero_poster.webp` a pantalla completa al 55 % de opacidad (móvil 40 %, `object-position: 78% center`) con un degradado hacia `bg`: de izquierda a derecha en escritorio (`bg` hasta el 30 %), de arriba a abajo en móvil. Es imagen fija: sin video.
- Contenido alineado a la izquierda y centrado en vertical (en móvil, anclado abajo), en este orden:
  1. "404" decorativo (`aria-hidden`) en `display`, solo trazo `outline-num` (es el único número de trazo del sitio en v6), con tamaño propio: `clamp(140px, 17vw, 240px)`; móvil 132 px.
  2. (v6) Sin rótulo `[ 404 ] Ruta no encontrada`: repetía el número y el H1.
  3. H1 "Página no encontrada" en `title-1`.
  4. Texto en `text-body` 18 px (móvil 16), máx. 480 px.
  5. Línea de ruta en mono 13 px (móvil 12) dentro de un recuadro con borde `line` y radio 4: `GET` y `→ 404` en `text-muted`, la ruta en `text`. La ruta se lee en el cliente (`window.location.pathname`) y la línea no se muestra si no hay ruta. Cortar palabras largas (`overflow-wrap: anywhere`).
  6. Botón primario "← Volver al inicio" y enlaces de texto "Ver proyectos" y "Contactar". En móvil el botón va a todo el ancho (52 px) y los enlaces debajo.
- Medidas (escritorio / móvil):
  - Página: alto mínimo 100 vh (900 px en la lámina), nav arriba con hairline `rgba(255,255,255,.08)` y pie abajo con hairline `line` y padding `32px 24px` (solo el © en `small`; en móvil no hay pie).
  - Contenido: `padding: 72px 24px 96px` (móvil `40px 20px 48px`), ancho máximo 1200 px, centrado en vertical en escritorio y anclado abajo en móvil.
  - "404": `line-height` .8, trazo 1 px `outline-num`, relleno transparente.
  - H1: a 40 / 32 px del "404". Texto: a 24 / 18 px del H1, máx. 480 px, 18 / 16 px, `line-height` 1.65 / 1.6.
  - Línea de ruta: a 20 / 16 px del texto, padding `10px 14px` (móvil `9px 12px`), borde `line`, radio 4, mono 13 / 12 px, `text-muted`, ruta en `text`.
  - Acciones: a 40 / 32 px de la línea de ruta. Escritorio: botón y dos enlaces en fila con separación 32 px, centrados en vertical. Móvil: botón de 52 px a todo el ancho y debajo, a 24 px, los dos enlaces separados 24 px. Botón primario igual al de Contacto (48 px, radio 6, `gap` 10 px, hover blanco); enlaces 15 px peso 500 con subrayado fino (el subrayado pasa a `accent` en hover).
  - Fondo: imagen al 55 % (móvil 40 %). Degradado escritorio: `linear-gradient(to right, bg 30%, rgba(3,10,26,.6) 65%, rgba(3,10,26,.2))`; móvil: `linear-gradient(to bottom, rgba(3,10,26,.5), rgba(3,10,26,.75) 45%, bg 75%)`.
- Con export estático, Next genera `out/404.html` y Vercel lo sirve en cualquier ruta inexistente.

## Pie

- Medidas: padding `32px 24px` (móvil `28px 20px 36px`); separación 16 px vertical y 32 px horizontal; enlaces separados 28 px (móvil 24 px). El © va en `small`; los enlaces, en `ui` a 14 px con transición de color de 0.2 s.
- Hairline arriba y 32 px de padding. Escritorio: "© {año} Ottoniel Menéndez" (año calculado en el build) en `small` a la izquierda; a la derecha GitHub, LinkedIn y "Volver arriba ↑" en Inter 14 px `text-muted` (hover `text`). Móvil: los enlaces arriba y el © debajo.