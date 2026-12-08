# Gusta · Maquetación web (PEC 4)

Maquetación con HTML y CSS de la web del estudio de diseño [Gusta](https://gusta.studio/), a partir del diseño visual realizado en Figma en la PEC 3.

## Páginas maquetadas

| Página | Archivo | Fondo | Estado |
|---|---|---|---|
| Inicio | `index.html` | Blanco | Terminada |
| Trabajos | `trabajos.html` | Negro | Terminada |
| Servicios | `servicios.html` | Blanco | Terminada |
| Contacto | `contacto.html` | Negro | Terminada |

"About" no es una página aparte: el enlace del menú lleva a la sección "sobre" de la página de inicio (`index.html#sobre`).

## Navegación entre páginas

```mermaid
graph TD
    A[index.html · Inicio] --> B[trabajos.html · Work]
    A --> C[servicios.html · Services]
    A --> D[contacto.html · Contact]
    A --> E[index.html#sobre · About]
    B <--> C
    C <--> D
    B <--> D
```

## Estructura de carpetas

```
gusta-maqueta/
├── index.html
├── trabajos.html
├── servicios.html
├── contacto.html
├── README.md
├── css/
│   ├── base.css          variables, tipografía, normalización y estilos generales
│   ├── componentes.css   botones, filtros, etiquetas y cards
│   ├── layout.css        header, secciones de cada página, página oscura y footer
│   └── responsive.css    media queries
├── fuentes/              Inter en .woff (regular, medium y semibold)
├── img/                  iconos, collage, proyectos, trabajos, servicios, sobre, equipo y newsletter
└── video/                collage, proyectos, trabajos y newsletter
```

## Componentes reutilizables

Las clases siguen la metodología **BEM** (`bloque__elemento--modificador`).

| Componente | Clase | Variantes | Dónde se usa |
|---|---|---|---|
| Botón | `.boton` | `--pequeno`, `--secundario`, `--acento`, `--grande` | Todas las páginas |
| Filtro | `.filtro` | `--activo` | Trabajos |
| Etiqueta | `.etiqueta` | — | Cards de proyecto |
| Card de proyecto | `.card-proyecto` | `--grande` | Inicio, Trabajos y Servicios |
| Card de necesidad | `.card-necesidad` | colores alternos con `:nth-child` | Inicio |
| Testimonio | `.testimonio` | `--trabajos` (separación con las cards) | Inicio y Trabajos |
| Cabecera de página | `.cabecera-pagina` | dibujos `--izquierda` y `--derecha` | Trabajos, Servicios y Contacto |
| Newsletter | `.newsletter` | — | Inicio y Contacto |

El header, el footer y el bloque final de contacto son iguales en todas las páginas. Las páginas oscuras se consiguen con el modificador `pagina--oscura` en el `body`, que solo cambia los colores necesarios.

## Responsive

La web es responsive con tres puntos de corte, siguiendo la estrategia desktop first:

| Punto de corte | Dispositivo | Principales cambios |
|---|---|---|
| 1024px | Tablet | Rejillas de 3-4 columnas pasan a 2, newsletter y contacto en una columna, cuadrados de ayuda en tarjetas horizontales |
| 768px | Tablet en vertical | Cuadrados de ayuda en una columna e ilustraciones de "creative link" recolocadas |
| 600px | Móvil | Una columna, header en dos filas, textos y márgenes reducidos mediante variables |

Se ha comprobado en anchos de 320 a 2560px sin scroll horizontal ni elementos superpuestos. Las medidas usan `rem`, `em`, `vw` y porcentajes; los `px` solo aparecen en los `@media`.

## Bloques interactivos (pendientes para la PEC 5)

En esta PEC no se ha usado JavaScript. Estos bloques están maquetados y marcados con un comentario `<!-- PEC 5 -->` en el HTML; su interacción se completará en la PEC 5:

| Bloque | Página | Estado actual | Qué hará con JS |
|---|---|---|---|
| Menú hamburguesa | todas | En móvil el menú se muestra completo | Mostrar/ocultar el menú con un botón |
| Fondo de "sobre" con scroll | index.html | Fondo blanco | Cambiar el fondo de blanco a amarillo pastel al hacer scroll |
| Conversación de "How can we help you?" | index.html | La respuesta aparece al pasar el ratón | Mostrar una mini conversación al hacer clic en cada cuadrado |
| Filtros de proyectos | trabajos.html | Se muestran todas las cards; "All" aparece activo | Filtrar las cards por categoría |
| Acordeón FAQ | servicios.html | Primera pregunta abierta, resto cerradas | Abrir/cerrar cada pregunta al hacer clic |
| Validación del formulario | contacto.html | Validación básica del navegador (`type="email"`) | Mensajes de error personalizados |

Interacciones resueltas solo con CSS: hover en botones, cards y enlaces (`transition`), burbujas de respuesta (`:hover` y `opacity`), collage en movimiento, imágenes flotantes y mano saludando (`@keyframes`) y header fijo (`position: sticky`).

- `row-gap`: separación solo entre filas en flex y grid (se usa en el header y en "Related projects" en móvil).
- `justify-items`: alinea en horizontal todos los elementos de un grid a la vez (en móvil, el título y el botón de "Related projects" quedan a la izquierda).


## Cambios respecto al diseño de Figma

**Generales**
- Azul corporativo ajustado a #0ba5bd (en Figma era #0caadb) para que coincida con el logo y los botones de la web original.
- Márgenes laterales de 40px y textos destacados a 60px para que las secciones ocupen la pantalla como en la web original.
- Trabajos y Contacto con fondo negro, como en la web original; Inicio y Servicios en blanco.
- Ilustraciones junto a los títulos y entre secciones para dar personalidad a la web.
- Footer en negro, con la mano del bloque final saludando y una ilustración junto a la suscripción.
- Se mantiene el menú visible en escritorio (la web original usa un menú desplegable con JS).
- Se elimina el enlace "View case" de las cards de proyecto: no hay páginas de cada caso y, como en la web original, cada card muestra solo imagen, título y descripción.
- Etiquetas de los proyectos con fondo oscuro semitransparente para que se lean sobre cualquier foto.

**Inicio**
- Título principal en `vw` con salto de línea y más espacio superior.
- Collage del hero con la misma composición que la web original: 35 piezas (imágenes y vídeos) colocadas, giradas y redondeadas una a una, que se desplazan en bucle.
- Proyectos: de 4 cards en 2×2 a 5 cards (2 grandes horizontales + 3 pequeñas).
- Testimonio con la foto del cliente y comillas decorativas.
- Cards de "How can we help you?" cuadradas de tamaño fijo, con colores alternos sin repetir (aqua, amarillo y lila); al pasar el ratón aparece una burbuja con la respuesta.
- "Creative link" con texto grande en dos líneas e imágenes flotantes animadas alrededor, algunas cortadas por los bordes de la pantalla.
- Newsletter en banda amarilla con vídeo vertical, imagen redondeada y tarjeta crema de The Socarrat.

**Trabajos**
- Cards verticales en 3 columnas con imágenes de la web original.
- Reseña de otro cliente entre los proyectos, sin caja y sobre fondo oscuro.

**Servicios**
- Foto de cabecera, proceso de trabajo en una tarjeta terracota y botón "View all projects" en "Related projects".

**Contacto**
- Formulario en azul con etiquetas visibles encima de cada campo (en Figma solo había placeholder), para mejorar la accesibilidad.
- Mano animada junto al título, sección "Start a collaboration" y bloque de newsletter.

## Recursos usados que no aparecen en los apuntes
**HTML**

- `<title>`: se usa dentro del `head` de cada página. Es el texto que aparece en la pestaña del navegador y como título en los resultados de Google.
- `alt=""` (vacío): se usa en las imágenes decorativas. Indica que la imagen es solo decoración, para que los lectores de pantalla la ignoren.
- `playsinline`: atributo de `video` para que en iPhone el vídeo se reproduzca dentro de la página y no a pantalla completa.
- `type="button"`: indica que un `button` no envía ningún formulario. Se usa en los filtros de Trabajos, que en la PEC 5 filtrarán las cards.
- `<textarea>`: campo de texto de varias líneas para el mensaje del formulario de contacto. El atributo `rows` indica cuántas líneas se ven.
- `novalidate`: desactiva la validación automática del navegador en el formulario de contacto, para mostrar mensajes de error propios.

**CSS**

- `max-width`: ancho máximo de un elemento. Se usa para que imágenes y vídeos no se salgan de su caja y para limitar el ancho de algunos textos.
- `max-width: none`: anula el `max-width` general de las imágenes para que las piezas del collage tengan su tamaño real.
- `text-decoration: none`: quita el subrayado de los enlaces.
- `list-style: none`: quita los puntos y números de las listas.
- `inherit`: valor que hace que un elemento herede la propiedad de su padre (color de los enlaces, fuente de botones, inputs y textarea).
- Ruta `../` en `url()`: sube a la carpeta superior para llegar a `fuentes/` desde `css/`.
- `width: max-content`: hace que la fila del collage sea tan ancha como todo su contenido, para poder desplazarla con la animación.
- `justify-self`: alinea un solo elemento de grid en horizontal (la pareja de `align-self`).
- `min-width: 0`: permite que el vídeo y la imagen de la newsletter se encojan dentro de su fila flex.
- `animation-timing-function: linear`: el collage se desplaza siempre a la misma velocidad, sin frenar al final de cada vuelta.
- `animation-iteration-count: infinite`: las animaciones se repiten sin parar (aparece en los apuntes como añadido, todavía no visto en clase).
- `scroll-margin-top`: espacio que deja el navegador por encima de una sección al saltar a ella con un enlace (`#sobre`), para que el header fijo no la tape.
- `row-gap`: separación solo entre filas en flex y grid (se usa en el header y en "Related projects" en móvil).
- `justify-items`: alinea en horizontal todos los elementos de un grid a la vez (en móvil, el título y el botón de "Related projects" quedan a la izquierda).

**JS**
- `aria-label`: da un nombre al botón del menú hamburguesa para los lectores de pantalla, ya que el botón solo tiene un icono y no texto visible.
- `grid-column: 1 / -1`: hace que un elemento ocupe toda la fila de una rejilla, tenga las columnas que tenga (`-1` es la última línea). Se usa para la reseña dentro de la rejilla de Trabajos.
- `.value` (JS): lee o cambia el texto escrito en un campo de formulario (input o textarea).
- `evento.preventDefault()` (JS): evita la acción por defecto del evento; en el formulario, que se envíe y recargue la página antes de validarlo.
- `.length` en textos (JS): número de caracteres de un texto (en los apuntes aparece con arrays).
- En la expresión regular del email: `\.` (un punto literal), `{2,}` (2 o más veces) y rangos como `[a-zA-Z0-9._-]`.
- `getBoundingClientRect()`: devuelve la posición de un elemento respecto a la ventana (`top`, `bottom`...). Se usa para saber si la sección "sobre" está en el centro de la pantalla.
- `window.innerHeight`: alto de la ventana del navegador, en píxeles.

## Créditos

Las imágenes, los vídeos y los textos son de [gusta.studio](https://gusta.studio/) y se usan con fines educativos. La tipografía Inter tiene licencia libre (SIL Open Font License), incluida en `fuentes/licencia-inter.txt`.