# web-a-mano
PEC 4 - Maquetacion HTML y CSS web a mano

*Las imágenes y vídeos son de gusta.studio y se usan con fines educativos.   

## Estructura de carpetas

gusta-maqueta/
    index.html
    trabajos.html
    servicios.html
    contacto.html
    README.md
    css/
        base.css          variables, tipografía, normalización y estilos generales
        componentes.css   botones, etiquetas y cards
        layout.css        header, secciones y footer
        responsive.css    media queries
fuentes/              Inter en .woff (regular, medium y semibold)
img/                  iconos, collage, proyectos, sobre, equipo, newsletter y trabajos
video/                collage, proyectos y newsletter

## Componentes reutilizables

Las clases siguen la metodología **BEM** (`bloque__elemento--modificador`).

| Componente | Clase | Variantes |
|---|---|---|
| Botón | `.boton` | `--pequeno`, `--secundario`, `--acento`, `--grande` |
| Etiqueta | `.etiqueta` | — |
| Card de proyecto | `.card-proyecto` | `--grande` |
| Card de necesidad | `.card-necesidad` | colores alternos con `:nth-child` |

El header, el footer y el bloque final de contacto son iguales en todas las páginas.

## Bloques interactivos (pendientes para la PEC 5)

En esta PEC no se ha usado JavaScript. Estos bloques están maquetados y marcados con un comentario `<!-- PEC 5 -->` en el HTML; su interacción se completará en la PEC 5.

Interacciones resueltas solo con CSS: hover en botones, cards y enlaces (`transition`), collage en movimiento e imágenes flotantes (`@keyframes`) y header fijo (`position: sticky`).


## Cambios respecto al diseño de Figma
- Proyectos: de 4 cards en 2×2 a 5 cards (2 grandes + 3 pequeñas), como la web original.
- Newsletter en banda amarilla y footer en negro para separar mejor las secciones.
- "Creative link" con la composición de la web original: texto grande en dos líneas e imágenes flotantes animadas alrededor, algunas cortadas por los bordes de la pantalla.
- Se mantiene el menú visible en escritorio (la web original usa menú desplegable con JS).
-

## Recursos usados que no aparecen en los apuntes
- tittle: se usa dentro de head de cada página. Es el texto que aparece en la pestaña del navegador y como título en los resultados de Google.
- alt="" (vacío): se usa en las imágenes decorativas del collage. Indica que la imagen es solo decoración, para que los lectores de pantalla la ignoren.
- playsinline: atributo de video para que en iPhone el vídeo se reproduzca dentro de la página y no a pantalla completa.
- max-width: Para poner un ancho máximo a las imágenes.
- min-height: altura mínima de un elemento. Se usa en las cards de necesidad para que tengan un alto mínimo pero puedan crecer si el texto es más largo.
- animation-timing-function: linear: el collage se desplaza siempre a la misma velocidad, sin frenar al final de cada vuelta.
- type="button": indica que un button no envía ningún formulario. Se usa en los filtros de Trabajos, que en la PEC 5 filtrarán las cards.
- `<textarea>`: campo de texto de varias líneas para el mensaje del formulario de contacto. El atributo `rows` indica cuántas líneas se ven.