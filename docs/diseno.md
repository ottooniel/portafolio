# Diseño del portafolio de Ottoniel Menéndez (v7)

Especificación visual para implementar. Los textos viven en `docs/contenido.md`; este archivo define cómo se ven. Lo que no esté aquí, se pregunta: no se improvisa.

**Prototipo aprobado por Ottoniel (22 de diciembre de 2026):** https://claude.ai/artifact/5QLxsp3uKUXGSmSsUVJVok. Las medidas de este archivo salen de su código (`index.html` y `app.jsx`). Si hay diferencias, manda este archivo: las que son a propósito están en "Ajustes sobre el prototipo". El prototipo carga React, Babel y Tailwind desde un CDN; en el repo no se copia su código tal cual, se construye con el stack de `CLAUDE.md`.

La v7 reemplaza por completo a la v6 (azul marino, video de circuitos y filas editoriales). El historial de la v6 está en git.

## Cambios de la v7

1. **Color:** 65 % oscuro y 35 % claro. Hero, Proyectos y Contacto en carbón; Experiencia y Sobre mí en una banda marfil.
2. **Orden:** hero, Proyectos, Experiencia, Sobre mí, Contacto. El stack pasa a ser el marquee del hero; ya no hay sección Stack.
3. **Hero:** sin video. Fondo de retícula monocroma y nombre a gran tamaño en mayúsculas.
4. **Encabezado:** barra flotante de vidrio con navegación numerada y paleta de comandos (⌘K). Reemplaza la barra de ancho completo y el menú móvil a pantalla completa.
5. **Proyectos:** dos tarjetas insignia (Radar Guatecompras y banguat-mcp) y un bento de tres (Portal 360, Portal para agentes de campo y Echo) con modal de detalle. "Este portafolio" sale de la lista.
6. **Contacto:** una tarjeta con copiar correo, formulario desplegable y reloj de Guatemala.
7. **Vuelven** los chips, las tarjetas y los números de sección (`01 //`), que la v6 había quitado. Solo se usan como se describe aquí.

## Decisiones base

- Referencia: herramienta de ingeniería sobria, mate y plana. **Sin glows, sin degradados de color y sin sombras**, salvo la sombra leve del encabezado sobre la banda clara. El vidrio (`backdrop-blur`) es solo el del encabezado y, mínimo, el del botón del video de Echo.
- El azul es un acento puntual: puntos de estado, pestaña activa, foco, y el punto de "OM.". Nunca como relleno de botones ni fondos.
- Un solo CTA primario por sección, en blanco hueso.
- Animar solo `transform` y `opacity`; los cambios de hover pueden animar color.

## Tokens de color

Se definen en `@theme` de Tailwind (`globals.css`). Ningún componente lleva un color suelto. El acento se cambia desde una sola variable (`--accent`).

| Token | Valor | Uso |
|---|---|---|
| `obs` | `#0B0B0D` | Fondo de página, hero, Proyectos y Contacto; interior de paneles; texto sobre `bone` |
| `card` | `#131316` | Tarjetas |
| `lift` | `#1A1A1E` | Paleta, modal y aviso flotante |
| `ink` | `#F5F4F0` | Texto principal sobre oscuro |
| `soft` | `#A1A1AA` | Texto secundario sobre oscuro |
| `meta` | `#80808A` | Metadatos sobre `obs` y `card` |
| `code` | `#C9C9CF` | JSON de la terminal |
| `bone` | `#F5F4F0` | Fondo de la banda clara y relleno del CTA |
| `tinta` | `#111113` | Texto principal sobre claro |
| `tinta2` | `#52525B` | Texto secundario sobre claro |
| `tinta3` | `#6B6A66` | Encabezado, emisor y "Credencial registrada" de la tabla de certificaciones |
| `line` | `#E4E4E7` | Bordes y hairlines sobre claro |
| `accent` | `#2563EB` | Acento puntual y contorno de foco |
| `danger` | `#F87171` | Borde de un campo con error |
| `danger-text` | `#FCA5A5` | Texto de error |
| `white` | `#FFFFFF` | Hover del CTA, tarjetas de la banda clara, y base de los bordes sobre oscuro |

Bordes sobre oscuro, siempre blanco con opacidad: 10 % en tarjetas, paneles y hairlines; 15 % en botones secundarios; 20 % en el botón "Contactar"; 38 % en los campos del formulario.

Contraste calculado (WCAG 2.1):

| Par | Razón |
|---|---|
| `ink` sobre `obs` / `card` / `lift` | 17.9 / 16.9 / 15.8 |
| `soft` sobre `obs` / `card` / `lift` | 7.7 / 7.2 / 6.8 |
| `meta` sobre `obs` / `card` | 5.0 / 4.7 |
| `meta` sobre `lift` | 4.4: no llega a 4.5. En la paleta y el modal, los metadatos van en `soft` |
| `tinta` / `tinta2` / `tinta3` sobre `bone` | 17.1 / 7.0 / 4.9 |
| `accent` sobre `bone` / blanco | 4.7 / 5.2: sirve para texto |
| `accent` sobre `obs` / `card` / `lift` | 3.8 / 3.6 / 3.4: solo para gráficos y foco, **nunca para texto** |
| Borde de campo (blanco 38 %) sobre `obs` | 3.5 |

## Tipografía

Tres familias con `next/font/google`:

- **Space Grotesk** (500, 600, 700): títulos y cifras grandes.
- **Inter** (400, 500, 600): cuerpo y botones.
- **JetBrains Mono** (400, 500): navegación, metadatos, chips, código, fechas y etiquetas de campo. El título "banguat-mcp" también va en mono, porque es el nombre de un paquete.

| Estilo | Familia y peso | Tamaño | Interlineado y tracking | Uso |
|---|---|---|---|---|
| `display` | Space Grotesk 700, mayúsculas | `clamp(44px, 15.5vw, 176px)` | 0.9 · −0.05em | H1 del hero |
| `title-contact` | Space Grotesk 600 | `clamp(min(40px, 11vw), 7.5vw, 96px)` | 0.95 · −0.04em | H2 de Contacto |
| `title-1` | Space Grotesk 600 | `clamp(36px, 6vw, 72px)` | 0.95 · −0.035em | H2 de sección y H1 de la 404 |
| `figure` | Space Grotesk 600 | `clamp(44px, 6vw, 72px)` | 1 · −0.03em | Cifra activa de Radar |
| `title-flag` | Space Grotesk 600 | `clamp(30px, 3.4vw, 42px)` | 1.02 · −0.03em | H3 de Radar |
| `title-flag-mono` | JetBrains Mono 500 | `clamp(28px, 3vw, 36px)` | 1.05 · −0.03em | H3 de banguat-mcp |
| `title-modal` | Space Grotesk 600 | 30 px | 1.25 · −0.02em | Título del modal |
| `title-2` | Space Grotesk 600 | 26 px (24 en NIU Solutions, 22 en Educación) | 1.25 · −0.02em | H3 de tarjetas y de Experiencia |
| `lead` | Space Grotesk 500 | `clamp(24px, 2.8vw, 34px)` | 1.25 · −0.02em | Primer párrafo de Sobre mí |
| `hero-sub` | Inter 400 | `clamp(17px, 1.9vw, 21px)` | 1.375 | Frase del hero |
| `body` | Inter 400 | 16 px (17 en Sobre mí, 15 en bento) | 1.6 | Texto |
| `ui` | Inter 500 / 600 | 15 px (14 en secundarios) | 1.6 | Botones y enlaces |
| `mono` | JetBrains Mono 400 | 13–15 px | 1.6 | Navegación, código, correo, fechas |
| `mono-meta` | JetBrains Mono 400 | 11–12 px | 1.6 | Metadatos, chips, notas |

Las cifras usan `tabular-nums`. Títulos con `text-wrap: balance` y párrafos con `text-wrap: pretty`.

## Espaciado y forma

- Contenedor: máx. 1240 px, centrado, padding lateral 16 px (24 px desde 640 px).
- Padding superior de sección: 96 px (128 px desde 768 px). Inferior de Proyectos y Sobre mí: 112 px (160 px desde 768 px). Sobre mí arranca a 56 / 80 px de Experiencia, porque comparten banda. Contacto cierra con 40 px.
- Radios: tarjetas, encabezado, paleta y modal 16 px; paneles internos y campos 12 px; chips 6 px; filas de certificaciones 4 px; botones en píldora.
- Separación entre tarjetas: 20 px.
- Puntos de quiebre de Tailwind: 640, 768 y 1024 px.
- Grano mate: capa fija a pantalla completa, `pointer-events: none`, ruido SVG de 160 px, opacidad 0.045 y `mix-blend-mode: overlay`. Si baja el Lighthouse de rendimiento de 90, es lo primero que se quita.

**Encabezado de sección (`SectionHeader`):** hairline superior (blanco 10 % u `line`), padding superior 24 px y margen inferior 40 / 56 px. Encima del H2, `0N //` en mono 13 px (`meta` o `tinta2`), con un punto azul de 6 px antes. A la derecha puede ir una nota en mono 13 px, de 384 px máximo (solo la lleva Proyectos). El número es decorativo: el nombre accesible de la sección es su H2.

## Componentes base

- **Botón primario:** píldora `bone` con texto `obs`, Inter 600 de 15 px, alto mínimo 52 px, padding 24 px, hover `white`.
- **Botón "Contactar":** píldora con borde blanco 20 %, texto `ink`, alto 52 px; hover con borde 45 % y fondo blanco 4 %.
- **Botón secundario:** píldora con borde blanco 15 %, 14 px, alto 44 px, padding 16 px; hover con borde 40 % y fondo blanco 4 %.
- **Botón magnético:** "Ver proyectos" (12 px), "Contactar" (8 px) y "Copiar correo" (10 px) siguen al cursor hasta esa distancia en X, y al 60 % en Y. Regresa en 350 ms con `cubic-bezier(.2,.75,.15,1)`. Solo con `(hover: hover) and (pointer: fine)` y sin movimiento reducido.
- **Enlace externo:** Inter 500, `ink`, subrayado blanco 25 % a 6 px que pasa a `ink` en hover, flecha ↗ de 16 px que se mueve 2 px, alto mínimo 44 px. Abre en otra pestaña con `rel="noopener noreferrer"` y el texto oculto "(se abre en otra pestaña)".
- **Chip:** mono 12 px, padding 4 × 10 px, radio 6. Oscuro: `soft`, borde blanco 10 %, fondo blanco 2 %. Claro: `tinta2`, borde `line`, fondo `white`. Separación de 6 px. Van en una `<ul>` con `aria-label`. No son botones.
- **Tarjeta:** `card`, borde blanco 10 %, radio 16.

## Encabezado

- Fijo, a 12 px del borde superior, dentro del contenedor, radio 16, borde de 1 px y `backdrop-blur` de 24 px. Padding 6 px vertical y 12 / 16 px horizontal.
- Sobre oscuro: `obs` al 75 %, borde blanco 10 %. Sobre la banda clara: `bone` al 85 %, borde `line`, texto `tinta` y sombra `0 6px 24px rgba(17,17,19,.06)`. Cambia cuando la banda clara pasa por los 40 px superiores, en 250 ms.
- Izquierda: `OM.` en Space Grotesk 700 de 19 px, con el punto en `accent`. Enlaza al inicio; `aria-label` "OM. Ottoniel Menéndez, ir al inicio".
- Desde 1024 px: los enlaces van a la derecha, cuatro en mono 13 px, `01 // proyectos`, `02 // experiencia`, `03 // sobre mí` y `04 // contacto`. Alto 44 px. El número va en `meta` (`tinta2` en claro). El punto reserva su espacio; la sección activa lo pinta de azul, 6 px, el color principal y `aria-current="true"`.
- Hover de 150 ms, solo con `(hover: hover)`: los enlaces pasan a `ink` sobre oscuro y a `tinta` sobre claro. El botón de la paleta, sobre oscuro, toma borde blanco 22 %, fondo blanco 6 % y texto `ink`; sobre claro, borde `tinta` 24 %, fondo `tinta` 5 % y texto `tinta`. El cambio de tema del encabezado sigue en 250 ms.
- Botón de la paleta: siempre visible, con lupa y `⌘K`. Debajo de 1024 px muestra también "Menú": **la paleta es el menú móvil**. `aria-label` "Menú ⌘K, abrir paleta de comandos (Ctrl o Cmd + K)" y `aria-haspopup="dialog"`.
- Todas las secciones llevan `scroll-mt-24` (96 px) para que el encabezado no tape el título. No se suma también `scroll-padding-top`: el prototipo pone los dos y el salto queda doble.

### Paleta de comandos

- Se abre con el botón y con ⌘K / Ctrl + K; el mismo atajo la cierra.
- Panel `lift`, máx. 560 px, radio 16, a 12vh del borde superior, sobre un velo negro al 60 %. Se desplaza la lista, con alto máximo de 52vh (58vh en pantallas táctiles, sin el pie); la página no. Si queda contenido por desplazar, ese borde de la lista se desvanece en 32 px.
- Campo de búsqueda de 16 px con el foco puesto al abrir. Filtra sin distinguir tildes ni mayúsculas. A la derecha, el botón `Esc` con `gap-3`; debajo de 640 px la fila usa padding horizontal de 12 px. Hover de `Esc` en 150 ms, solo con `(hover: hover)`: borde blanco 22 %, fondo blanco 6 % y texto `ink`.
- Grupos: "Ir a" (las cuatro secciones), "Acciones" (Copiar correo) y "Enlaces" (GitHub, LinkedIn y Radar Guatecompras). Al buscar aparece también "Certificaciones", dentro de "Ir a"; no está en la lista inicial. Filas de 46 px con ícono, nombre y pista en mono.
- Teclado: ↑ ↓, Inicio, Fin, Enter y Esc. Patrón `combobox` + `listbox` con `aria-activedescendant`. Al cerrar, el foco vuelve a donde estaba.
- Sin resultados: mensaje y botón "Ver todos los comandos".
- Pie con las teclas en mono 11 px. No aparece en pantallas táctiles (`pointer: coarse`).
- Copiar el correo muestra un aviso flotante abajo al centro durante 2.2 s, en una región `aria-live="polite"` montada en `document.body`: fondo `lift`, borde blanco 14 %, texto `ink`, sin sombra.

## Hero

- Alto mínimo `100svh`, contenido anclado abajo; padding superior 128 px e inferior 48 / 64 px.
- **Retícula:** líneas blancas de 1 px cada 48 px (3.5 %) y cada 240 px (7.5 %), con marcas en cruz de 14 px en cada cruce de 240 px (28 %). Máscara radial centrada en 70 % 40 %. Abajo, un desvanecido a `obs` del 40 % del alto. Con puntero fino, la retícula se desplaza hasta 12 px en X y 8 px en Y, con suavizado.
- Contenido, en orden:
  1. `Guatemala · UTC-6` en mono 13 px, con punto azul. Margen inferior 24 px.
  2. H1 en dos líneas, "Ottoniel" y "Menéndez". Las mayúsculas las pone el CSS; el texto se escribe normal.
  3. Frase, a 24 px, ancho máximo 620 px, en `soft`, con "Full Stack Developer" en `ink`.
  4. A 36 px: "Ver proyectos →", "Contactar" y dos íconos de 44 px, GitHub y LinkedIn, con nombre accesible.
- **Marquee de stack:** franja inferior con hairline arriba, padding vertical 16 px y mono 14 px en `soft`, separadores `/` en `meta`. Lista repetida para que nunca quede un hueco: dos copias iguales con el contenido duplicado, desplazadas −50 % en 96 s, lineal. Bordes desvanecidos al 10 %. Las repeticiones llevan `aria-hidden`: un lector de pantalla oye cada tecnología una vez. Se detiene con hover y con foco de teclado (`:focus-visible`: un clic no la deja detenida); en táctil, con un toque, y se reanuda al tocar fuera; la franja recibe foco con teclado (`tabIndex={0}`) para poder detenerla.

## Proyectos (`01 //`)

### Insignia

Dos tarjetas en 12 columnas desde 1024 px: Radar ocupa 7 y banguat-mcp 5. Debajo, una columna. Padding 20 / 28 px y separación interna 24 px. Cada una lleva meta en mono 12 px, H3, descripción en `soft`, panel interactivo, chips, enlaces y "Ver detalle →".

**Panel de Radar:**
- Contenedor `obs`, borde blanco 10 %, radio 12. Barra superior con dos puntos grises, el dominio y la marca `MCP` con punto azul.
- Cuatro pestañas (`tablist`) de 44 px: Abiertos, Adjudicados, Compradoras y Proveedores. La activa va en `ink` con una línea azul de 2 px. Se recorren con ← → Inicio y Fin. Si no caben, la fila se desplaza en horizontal, la pestaña elegida queda completa a la vista y el lado con más pestañas se desvanece en 32 px. Debajo de 640 px, cada pestaña usa padding de 8 px (12 px desde ahí).
- La pestaña muestra la cifra (`figure`), su nombre y una nota. Debajo, las cuatro cifras en una cuadrícula de 2 columnas (4 desde 640 px), con la activa en `card`.
- Al pie, la fuente **y la fecha de los datos** en mono 11 px. Las cifras son fijas en el contenido, no se consultan en vivo.

**Terminal de banguat-mcp:**
- Contenedor igual, todo en mono. Arriba, `$ npx -y banguat-mcp` y el botón "Copiar" de 116 px de ancho fijo, que pasa a "Copiado" 1.8 s sin moverse. Si falla, "Reintentar" durante 2.6 s.
- Tres opciones (`radiogroup`) con los nombres reales de las herramientas. Debajo, la llamada, con `›` en azul, y la respuesta JSON en 13 px (`code`), con desplazamiento horizontal dentro del panel.
- Al pie, la nota de origen de las respuestas. Textos y respuestas en `contenido.md`.

### Bento

Cuadrícula de 6 columnas desde 768 px, a 20 px de las insignia:

| Tarjeta | 768–1023 px | Desde 1024 px |
|---|---|---|
| Portal 360 | 6 columnas | 4 columnas |
| Portal para agentes de campo | 3 columnas | 4 columnas |
| Echo | 3 columnas | 2 columnas a la derecha, 2 filas de alto |

Padding 20 / 24 px y separación 20 px. Cada tarjeta lleva meta, H3 `title-2`, texto, visual y, al pie, los chips y "Ver detalle →". Echo cambia los chips por los enlaces "Jugar" y "Repositorio".

- **Portales:** flujo de tres nodos según `contenido.md`, con el recorrido de uso del portal y no su arquitectura, en mono 12 px sobre `tinta`, con bordes de 1 px y flechas sutiles. Horizontal cuando hay espacio y vertical compacto en tarjetas estrechas.
- **Echo:** video de gameplay completo con `object-contain` sobre negro puro, borde blanco al 8 % y radio de 12 px. Marco 4:5 en móvil y de al menos 220 px de alto desde 768 px. Usa `preload="metadata"`, póster, reproducción automática en línea, sin sonido y en bucle. Solo se carga y reproduce al entrar en pantalla. Se pausa fuera de pantalla y con la pestaña oculta. Con movimiento reducido se muestra el póster.
- **Botón del video de Echo:** círculo de 32 px a 12 px de la esquina inferior derecha, con área táctil de 44 px e ícono de pausa o play sin texto. Fondo `obs` al 75 %, borde blanco 14 % (40 % en hover) y `backdrop-blur-sm`. Lo que elige la persona manda: si pausa, el video no se reanuda solo al volver a la pantalla; con movimiento reducido, puede reproducirlo.

Los visuales de los portales son dibujos propios: nunca capturas, marca ni datos del cliente.

### Modal de detalle

- Panel `lift`, máx. 640 px, radio 16, alto máximo 88dvh con desplazamiento interno, padding 24 / 32 px, sobre un velo negro al 65 %. En móvil sale desde abajo a todo el ancho, con radio solo arriba.
- Meta, título (`h2`), botón de cerrar de 44 px, resumen, "Mi rol", "Problema", "Qué incluye", "Arquitectura", un recuadro `obs` con "Decisión clave" y "Qué descarté", "Resultado" y, según el proyecto, enlaces o la nota de proyecto privado.
- "Qué incluye" y "Arquitectura" usan la misma lista: `dl` con hairlines y etiqueta de 112 px. "Mi rol", "Problema" y "Resultado" son un párrafo bajo su rótulo. Un bloque sin contenido no aparece: Echo solo lleva "Arquitectura" y "Decisión clave".
- La barra de desplazamiento va dentro del borde y de las esquinas redondeadas del panel.
- Se prefiere `<dialog>` nativo con `showModal()`, como ya hacía el menú móvil: da foco atrapado y Esc sin código propio. Se cierra también con el velo. Un arrastre que empieza dentro del panel no lo cierra. El foco entra en "Cerrar" y vuelve al botón que lo abrió.
- Entra como en el prototipo: `opacity` 0 → 1 y 14 px hacia arriba en 0.4 s.
- ⌘K / Ctrl + K cierra el modal y abre la paleta; nunca quedan los dos abiertos. Al abrir cualquiera de los dos, la página no se desplaza ni cambia de ancho.

## Experiencia (`02 //`, banda clara)

- La banda clara (`bone`) envuelve Experiencia y Sobre mí, sin corte entre ellas.
- Línea de tiempo en `<ol>`: desde 768 px, columna de 220 px con la fecha a la derecha, línea vertical de 1 px `line` y nodo circular de 11 px con borde `tinta` de 2 px. En móvil, la línea queda a la izquierda y la fecha encima del contenido. 48 px entre entradas; la última no lleva línea.
- NIU Solutions: empresa en `title-2`, cargo en 15 px 500, texto en `tinta2` (máx. 640 px) y chips claros.
- Certificaciones: tabla editorial a todo el ancho de la columna, sobre `bone`, con divisores de 1 px (`obs` al 12 %). Es una `<ul>`; el encabezado de columnas es decorativo (`aria-hidden`).
  - Desde 1200 px: columnas de 150 px, flexible y 180 px, con separación de 24 px. Filas de 76 px como mínimo, padding de 22 px y radio 4. Encabezado `EMISOR | CERTIFICACIÓN | CREDENCIAL` en mono 11 px, mayúsculas, tracking 0.08em, `tinta3`, con borde inferior `obs` al 18 %.
  - De 640 a 1199 px: el emisor va sobre el título y la credencial a la derecha (160 px). El encabezado muestra solo las dos últimas columnas.
  - Debajo de 640 px: sin encabezado; emisor, título y enlace apilados, con padding de 20 × 16 px y 12 px entre el título y la credencial. En reposo, "Ver credencial" queda alineado con el título; al invertirse la fila, lo que se alinea es su fondo.
  - Desde 768 px la tabla sale 22 px a cada lado, para que el emisor quede alineado con "NIU Solutions".
  - Emisor en mono 13 px `tinta3`; título en Inter 600 de 16 px `obs`, sin partir "Front End"; "Ver credencial ↗" en Inter 500 de 13.5 px, padding 8 × 14 px.
  - Con enlace, toda la fila es un `<a>`. En hover (solo con `(hover: hover)`) y con foco visible se invierte en 180 ms: fondo `obs`, título `ink`, emisor `soft`, y "Ver credencial" con fondo `bone` y peso 600, sin cambiar de ancho. De 768 a 1263 px el contorno de foco va por dentro de la fila, porque por fuera no cabe.
  - Sin enlace, la fila es texto, sin hover, y muestra "Credencial registrada" en mono 12 px `tinta3`.

## Sobre mí (`03 //`, banda clara)

- Dos columnas desde 768 px: retrato de hasta 360 px y texto; separación 48 / 64 px. En móvil, el retrato va arriba.
- Retrato 4:5 en marco blanco: borde `line`, radio exterior 18, padding 10, radio interior 12. Pie en mono 12 px con el nombre a la izquierda y "Full Stack" a la derecha. `alt="Retrato de Ottoniel Menéndez"`.
- Pastilla de ubicación sobre la esquina superior derecha, a 20 px del borde superior y saliendo 12 / 20 px por la derecha: fondo `tinta`, globo de líneas que gira cada 6 s, con sus dos meridianos desfasados 1.5 s, y "Guatemala · UTC-6" en mono 13 px. No puede causar desborde horizontal en 320 px.
- Texto: primer párrafo en `lead` (máx. 680 px), segundo en 17 px `tinta2` (máx. 640 px).
- Debajo, con hairline, la línea "Cómo trabajo" en mono 13 px. Cada una de sus tres partes es un enlace a su prueba, subrayado, con el subrayado y el texto en `accent` al pasar el cursor. Hasta 1024 px las partes van en lista, una por línea; desde ahí van en línea, separadas por `·`, y la de CI baja entera a la segunda.

## Contacto (`04 //`)

- Una tarjeta con padding 24 / 40 / 56 px. H2 en `title-contact`, máx. 900 px.
- **Copiar correo:** CTA primario, píldora `bone` de 56 px con el correo en mono 15 px y, dentro, "Copiar" de 110 px de ancho fijo que pasa a "Copiado" 1.8 s. Si falla, "Reintentar". El resultado se anuncia con `aria-live`. Debajo de 640 px, para que el correo se lea completo: correo de 13 px (12 px debajo de 375 px), "Copiar" de 84 px, separación de 8 px y padding de 16 / 8 px.
- **Enviar mensaje:** botón con borde de 56 px que abre y cierra el formulario (`aria-expanded`, `aria-controls`).
- **Formulario:** panel `obs`, borde blanco 10 %, radio 16, padding 20 / 24 px. Nombre y Correo en dos columnas desde 640 px; Mensaje a todo el ancho. Etiqueta en mono 12 px, campo de 16 px, radio 12, padding 12 × 16 px, borde blanco 38 %. Botones "Enviar →" (primario, 48 px) y "Cancelar" (texto subrayado).
- **Estados del formulario.** El envío es el de la v1: Formspree, con `NEXT_PUBLIC_FORMSPREE_ID`, la trampa `_gotcha` y sin doble envío. Se conserva la lógica de `ContactForm.tsx`; cambia el aspecto.
  - Campo con error: borde `danger`, mensaje en `danger-text` de 13 px, `aria-invalid` y `aria-describedby`. El foco va al primer campo con error.
  - Enviando: campos de solo lectura al 60 %, botón deshabilitado con anillo y "Enviando", sin cambiar de ancho, `aria-busy="true"`.
  - Enviado: el panel muestra el check y el mensaje de éxito, con "Escribir otro".
  - Error de envío: el mensaje aparece bajo los botones con el correo como enlace. Se conserva lo escrito y el botón dice "Reintentar". A los 20 s sin respuesta se da por fallido.
  - El correo solo admite letras sin tilde ni ñ: Formspree los acepta, pero no puede enviar el aviso.
  - Si Formspree rechaza el correo, se marca ese campo como en la validación.
  - Si el formulario se cerró mientras enviaba, se abre otra vez para mostrar el resultado.
- Pie de la tarjeta, con hairline: GitHub y LinkedIn con ícono en mono 14 px, y "Hora en Guatemala" con reloj de 24 horas (`America/Guatemala`, actualizado cada segundo). La hora se pinta solo en el cliente, para no chocar con el HTML exportado, y no se anuncia en lectores de pantalla.

## Pie

A 40 px de la tarjeta, dentro de la sección Contacto. Izquierda: `© {año} Ottoniel Menéndez · Guatemala` en 13 px `meta`, con el año calculado en el build. Derecha: la línea de proceso en mono 12 px. Sus tres partes ya tienen su enlace de prueba en Sobre mí, así que aquí va como texto.

## Página 404

El prototipo no la incluye. Esta versión adapta la composición de la v6 a los tokens nuevos:

- Mismo encabezado, sobre `obs`, con los enlaces a `/#seccion`. Fondo: la retícula del hero, quieta. Sin imagen.
- Contenido anclado abajo, como el hero: "404" en `display` (decorativo, `aria-hidden`, color blanco 10 %), H1 "Página no encontrada" en `title-1`, texto en `soft` (máx. 480 px) y la línea de ruta en mono 13 px, en recuadro con borde blanco 10 % y radio 6, con `overflow-wrap: anywhere`.
- Acciones: botón primario "← Volver al inicio" y enlaces "Ver proyectos" y "Contactar". En móvil, el botón va a todo el ancho.
- Pie mínimo con el ©.

## Movimiento

- **Entrada del hero:** cada línea del H1 sube desde su máscara en 1 s (retrasos de 0.12 y 0.26 s); el resto aparece 14 px hacia arriba en 0.9 s (0.05, 0.5 y 0.65 s). El H1 solo anima `transform`, nunca `opacity`, para no retrasar el LCP.
- **Reveal:** al entrar en pantalla, `opacity` 0 → 1 y 22 px hacia arriba en 0.8 s, **una sola vez**. Con `IntersectionObserver` (margen inferior −6 %). Escalonado de 60 a 120 ms entre tarjetas vecinas. Reemplaza las animaciones `animation-timeline: view()` de la v6, que se repetían al subir.
- **Tarjetas insignia:** al cambiar de pestaña o de herramienta, la cifra (0.45 s) y el JSON (0.35 s) aparecen 14 px hacia arriba, como en el prototipo.
- La clase que oculta el contenido antes del reveal se agrega con JavaScript: **sin JavaScript, todo se ve**.
- Curva común: `cubic-bezier(.2,.75,.15,1)`.
- **Con `prefers-reduced-motion: reduce`:** sin animaciones ni transiciones, sin botones magnéticos ni movimiento de la retícula, desplazamiento inmediato, Echo en el póster y el globo quieto. El marquee se vuelve una lista estática centrada, sin repeticiones.

## Accesibilidad

- Un solo `h1`. `header`, `nav`, `main`, `section` con `aria-labelledby`, `article` por proyecto y `footer`.
- Foco visible: contorno `accent` de 3 px a 3 px de distancia, en todo elemento interactivo, incluidos los campos.
- Áreas táctiles de al menos 44 × 44 px.
- Barra de desplazamiento delgada en toda la página, el modal, la paleta y la terminal: `meta` sobre pista transparente (`scrollbar-width` y `scrollbar-color`). Un navegador que no las admita muestra la suya.
- "Saltar al contenido" es el primer elemento enfocable, apunta a `#contenido` (el `main`, con `tabIndex={-1}`) y aparece arriba a la izquierda sobre `lift`. También en la 404.
- Sin desborde horizontal en 320, 390, 768, 1024 y 1440 px.
- Íconos decorativos con `aria-hidden="true"`.

## Assets

| Archivo | Uso en v7 |
|---|---|
| `portrait.webp` | **Nuevo.** Retrato de Sobre mí, 864 × 1152, fondo gris oscuro, 82 KB. Es la misma imagen del prototipo aprobado, con su firma de procedencia (C2PA) |
| `echo-trailer.mp4` | **Nuevo.** Tráiler de Echo para el bento, 720 × 900, 32.5 s, sin sonido, 1.5 MB |
| `echo-poster.webp` | **Nuevo.** Póster del tráiler, 17 KB |
| `og.jpg` | **Rehecha.** Imagen para redes, ver abajo |

En la fase 7.9 se borraron de `public/`, después de comprobar que nada los usaba: `hero_loop.mp4`, `hero_poster.webp`, `hs_glasses.webp`, `bg.webp`, `cover.webp`, `portafolio.webp`, `banguat-mcp.webp`, `echo.webp`, `echo_poster.webp` y `echo_preview.mp4`. Quedan en el historial de git. Se conservan `echo-poster.webp` y `echo-trailer.mp4` para el bento.

**Imagen `og` (1200 × 630, JPG estático):** fondo `obs` con la retícula del hero. A 72 px del borde izquierdo e inferior, "Ottoniel Menéndez" en Space Grotesk 700 de 96 px, tracking −0.045em, en `ink`; debajo, a 20 px, "Full Stack Developer" en Space Grotesk 500 de 40 px, en `soft`. Sin la palabra "Portafolio", sin URL y sin adornos.

**Favicon (`src/app/icon.svg`):** "OM" en `ink` sobre `obs`.

Todo formato nuevo en WebP, salvo `og`.

## Ajustes sobre el prototipo

Diferencias a propósito. Las primeras corrigen accesibilidad; las demás, datos o piezas que el prototipo no resuelve.

| Prototipo | En el sitio | Por qué |
|---|---|---|
| Borde de campos al 15 % | 38 % | 1.5:1 no llega al 3:1 que pide WCAG 1.4.11 |
| Campos sin contorno de foco | Contorno `accent` de 3 px | Foco visible |
| `meta` sobre `lift` | `soft` | 4.4:1 no llega a 4.5:1 |
| Botones de 32, 36 y 40 px (Esc, herramientas y Copiar) | 44 px | Área táctil |
| Marquee que solo se detiene con el cursor | También con foco de teclado | WCAG 2.2.2 |
| "ARQUITECTURA" y "DECISIÓN CLAVE" escritas en mayúsculas | "Arquitectura" y "Decisión clave" | Regla de `contenido.md` |
| Tres herramientas de la terminal que no existen en el paquete, con JSON de ejemplo | Nombres y respuestas reales | Se comprueba contra `banguat-mcp` 1.0.2 |
| H1 con tracking −0.045em | −0.05em | Con −0.045em queda una línea oscura entre las dos T de "OTTONIEL" |
| Marquee sin MongoDB ni MySQL | Los incluye | Decisión de Ottoniel |
| Visuales esquemáticos de los portales (formulario y mapa) | Flujos de tres nodos con el recorrido de uso | Decisión de Ottoniel |
| Echo dibujado en `<canvas>`, con la etiqueta "60 Hz" | Tráiler del juego en video, completo y sin etiqueta | Decisión de Ottoniel |
| Animación de Echo sin forma de detenerla | Botón de pausa en el video | WCAG 2.2.2 |
| Formulario que no envía | Formspree, con los estados de la v1 | Ya existe |
| El formulario se vacía al cerrarlo | Conserva lo escrito hasta que se envía | Que nadie pierda su mensaje por un clic en "Cancelar" |
| Correo cortado con puntos suspensivos en móvil | Botón más compacto debajo de 640 px | Que el correo se lea completo desde 350 px de ancho |
| H2 de Contacto de 40 px como mínimo | Debajo de 364 px baja con el ancho (11vw) | A 320 px, "¿Construimos" se salía de la tarjeta |
| Línea "Cómo trabajo" sin enlaces | Tres enlaces de prueba | Regla de `contenido.md` |
| Meridianos del globo desfasados 3 s | 1.5 s | Con media vuelta de diferencia se dibujan uno sobre otro y se ve uno solo |
| Año fijo en el pie | Calculado en el build | Ya era así en la v1 |
| Sin página 404, `og` ni favicon | Definidos aquí | Hacen falta para publicar |
