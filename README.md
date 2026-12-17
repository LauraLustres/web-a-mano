# Gusta · Proyecto final

Recreación de la web del estudio de diseño [Gusta](https://gusta.studio/), maquetada con HTML y CSS e interacciones con JavaScript, a partir del diseño visual realizado en Figma.

- Web publicada: https://lauralustres.github.io/web-a-mano/
- Diseño en Figma (PEC 3): [Diseño web a mano en Figma](https://www.figma.com/design/EmyqVWxdcKJ7j3BDAnAdsq/Dise%C3%B1o_webamano)

El proyecto se ha desarrollado en varias fases:

1. **Investigación y wireframe** (PEC 1 y 2).
2. **Diseño visual en Figma** (PEC 3).
3. **Maquetación con HTML y CSS** (PEC 4).
4. **Interacciones con JavaScript** (PEC 5).
5. **Revisión final:** corrección del responsive y nuevas interacciones.

---

## Interacciones con JavaScript

Todo el JavaScript está en un único archivo externo, `js/main.js`, enlazado al final del `body` de las cuatro páginas. No hay JavaScript dentro del HTML (ni `<script>` con código ni atributos como `onclick`): todos los eventos se añaden con `addEventListener`.

### Interacciones añadidas

| # | Interacción | Página | Evento | Qué hace |
|---|---|---|---|---|
| 1 | Menú hamburguesa | Todas | `click` | En móvil abre y cierra el menú; el icono se convierte en una X |
| 2 | Acordeón de la FAQ | Servicios | `click` | Abre la respuesta pulsada y cierra las demás |
| 3 | Filtros de proyectos | Trabajos | `click` | Muestra solo los proyectos de la categoría elegida |
| 4 | Conversación "How can we help you?" | Inicio | `click` | Muestra unos puntos de "escribiendo" y después la respuesta de Gusta |
| 5 | Validación del formulario | Contacto | `submit` e `input` | Comprueba cada campo, muestra los errores y un mensaje de agradecimiento |
| 6 | Fondo de "sobre" con el scroll | Inicio | `scroll` | El fondo de la sección pasa de blanco a crema al llegar a ella |
| 7 | Cursor personalizado | Todas | `mousemove`, `mouseenter`, `mouseleave`, `mousedown` | Un círculo sigue al ratón, invierte los colores de lo que tiene debajo y crece sobre enlaces, botones y cards |

### Cómo funciona cada una

**1. Menú hamburguesa** (todas las páginas)
En móvil (menos de 600px) el menú está oculto y aparece un botón con tres rayas. Al pulsarlo, `classList.toggle` añade o quita las clases `header__nav--abierto` (muestra los enlaces) y `header__menu--abierto` (gira las rayas para formar una X). Al pulsar un enlace del menú, este se cierra; así, el enlace "About", que lleva a una sección de la misma página, no deja el menú abierto encima.

**2. Acordeón de la FAQ** (servicios.html)
Cada pregunta es un `button` dentro del título. Al pulsarla, se comprueba con `classList.contains` si ya estaba abierta, se cierran todas y, si estaba cerrada, se abre con la clase `faq__item--abierto`. Solo puede haber una respuesta abierta a la vez, y pulsar la abierta la cierra. El icono + gira 45° y se convierte en una ×.

**3. Filtros de proyectos** (trabajos.html)
El texto del botón pulsado ("Product", "Brand"...) se compara con el texto de las etiquetas de cada card. Las cards que no tienen esa etiqueta reciben la clase `card-proyecto--oculta`; "All" las muestra todas. Mientras hay un filtro activo se oculta la reseña, para que los proyectos filtrados queden seguidos. El filtro pulsado se marca con `filtro--activo`. No ha hecho falta cambiar el HTML de las cards: se aprovechan sus etiquetas.

**4. Conversación de "How can we help you?"** (index.html)
Al pulsar un cuadrado aparece un bocadillo con unos puntos que parpadean (clase `card-necesidad--escribiendo`). Con `setTimeout`, 900 milisegundos después se cambia a la clase `card-necesidad--abierta` y se muestra la respuesta. Si se pulsa otro cuadrado antes de tiempo, `clearTimeout` cancela la respuesta pendiente. En la PEC 4 la respuesta aparecía con `:hover`, que no funciona en pantallas táctiles; ahora funciona también en móvil.

**5. Validación del formulario** (contacto.html)
Al enviar el formulario (`submit`), `preventDefault` evita que se recargue la página y se comprueba cada campo:
- **Name:** obligatorio, mínimo 2 letras.
- **Email:** obligatorio y con formato válido (expresión regular).
- **Company:** opcional.
- **Message:** mínimo 10 caracteres.

Los errores se escriben con `innerText` debajo de cada campo y se marcan con la clase `formulario-contacto__campo--error`. Mientras se corrige un campo (`input`), su error desaparece en cuanto el dato es correcto. Si todo está bien, se muestra un mensaje con el nombre de la persona y se vacían los campos.

**6. Fondo de "sobre" con el scroll** (index.html)
Con cada movimiento del scroll se comprueba, con `getBoundingClientRect`, si la sección "sobre" está en el centro de la pantalla. Si lo está, se le añade la clase `sobre--color` y el fondo pasa a crema con una transición; al salir, vuelve a blanco. También se comprueba al cargar la página, por si se entra desde el enlace "About".

**7. Cursor personalizado** (todas las páginas)
Un círculo blanco sigue al ratón con `mousemove`, usando su posición (`clientX` y `clientY`). Con `mix-blend-mode: difference` invierte los colores de lo que tiene debajo, así que se ve sobre cualquier fondo. Con `mouseenter` y `mouseleave` crece al pasar por enlaces, botones y cards, y con `mousedown` se encoge al hacer clic. El cursor normal solo se oculta cuando JavaScript funciona, y en pantallas táctiles el círculo no aparece.

### Flujo de las interacciones

Todas siguen el mismo esquema: el usuario hace algo, JavaScript responde añadiendo o quitando clases, y el CSS decide cómo se ve cada estado.

```mermaid
flowchart LR
    U([Usuario]) --> E{Evento}
    E -->|click en el botón del menú| M[alternarMenu]
    E -->|click en una pregunta| A[alternarPregunta]
    E -->|click en un filtro| F[filtrarProyectos y mostrarResena]
    E -->|click en un cuadrado| C[abrirConversacion]
    E -->|submit o input| V[comprobarCampo]
    E -->|scroll| S[actualizarFondoSobre]
    M --> CL[classList: add, remove o toggle]
    A --> CL
    F --> CL
    C --> T[setTimeout] --> CL
    V --> CL
    S --> CL
    CL --> CSS[El CSS muestra el nuevo estado]
```

Ejemplo detallado: la validación del formulario.

```mermaid
flowchart TD
    A[El usuario pulsa Send message] --> B[preventDefault: no se recarga la página]
    B --> C[Se comprueba cada campo]
    C --> D{¿Hay algún error?}
    D -->|Sí| E[Se muestra el mensaje debajo de cada campo con error]
    E --> F[El usuario corrige un campo]
    F --> G[Evento input: se vuelve a comprobar ese campo]
    G --> H{¿Ya es correcto?}
    H -->|Sí| I[Desaparece su error]
    H -->|No| E
    D -->|No| J[Mensaje de agradecimiento con el nombre]
    J --> K[Se vacían los campos]
```

### Organización del JavaScript

`js/main.js` está dividido en un bloque por interacción, cada uno con un comentario que explica qué hace y en qué página está. Dentro de cada bloque el orden es siempre el mismo:

1. **Seleccionar elementos.** Solo se usa `document.querySelector` para el contenedor de cada interacción; el resto de elementos se buscan dentro de él (`cabecera.querySelector(...)`, `faq.querySelectorAll(...)`).
2. **Funciones** con nombre y una sola tarea cada una (por ejemplo, `tieneCategoria`, `filtrarProyectos`, `marcarFiltroActivo`).
3. **Eventos** con `addEventListener`.

Como `main.js` se carga en las cuatro páginas, cada interacción que solo existe en una página va dentro de un `if (elemento)`: en las demás páginas `querySelector` devuelve `null`, que es *falsy*, y el bloque no se ejecuta ni da error.

JavaScript solo cambia clases (`classList`); el aspecto de cada estado está en el CSS, con modificadores BEM (`--abierto`, `--oculta`, `--activo`, `--error`...).

### Bloques pendientes de la PEC 4 terminados

| Bloque | Página | En la PEC 4 | En la PEC 5 |
|---|---|---|---|
| Menú hamburguesa | Todas | En móvil el menú se mostraba completo en dos filas | Botón que abre y cierra el menú ✅ |
| Acordeón FAQ | Servicios | Primera pregunta abierta y el resto cerradas, fijas | Cada pregunta se abre y se cierra al pulsarla ✅ |
| Filtros de proyectos | Trabajos | Botones sin funcionamiento; se veían todas las cards | Filtran las cards por categoría ✅ |
| Conversación de "How can we help you?" | Inicio | La respuesta aparecía al pasar el ratón | Aparece al pulsar, con efecto de "escribiendo" ✅ |
| Validación del formulario | Contacto | Solo la validación del navegador (`type="email"`) | Mensajes de error propios y mensaje de envío ✅ |
| Fondo de "sobre" con el scroll | Inicio | Fondo blanco fijo | Cambia a crema al llegar a la sección ✅ |

### Cambios de HTML y CSS en la PEC 5

- Menú: botón hamburguesa en el `header` de las cuatro páginas.
- FAQ: cada pregunta pasa a ser un `button` dentro de su `h3`; el estado abierto se marca con `faq__item--abierto`.
- Trabajos: las cards y la reseña pasan a una sola rejilla; la reseña ocupa una fila entera.
- "How can we help you?": el título de cada cuadrado es un `button` que, con un `::after`, cubre todo el cuadrado.
- Contacto: un párrafo de error debajo de cada campo, un párrafo para el mensaje de envío y "Company" marcado como opcional.
- Animación `aparecer` compartida por el menú, el acordeón, los filtros y los mensajes del formulario.

---

## Maquetación con HTML Y CSS

### Páginas maquetadas

| Página | Archivo | Fondo | Estado |
|---|---|---|---|
| Inicio | `index.html` | Blanco | Terminada |
| Trabajos | `trabajos.html` | Negro | Terminada |
| Servicios | `servicios.html` | Blanco | Terminada |
| Contacto | `contacto.html` | Negro | Terminada |

"About" no es una página aparte: el enlace del menú lleva a la sección "sobre" de la página de inicio (`index.html#sobre`).

### Navegación entre páginas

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

### Estructura de carpetas

```
web-a-mano/
├── index.html
├── trabajos.html
├── servicios.html
├── contacto.html
├── README.md
├── css/
│   ├── base.css          variables, tipografía, normalización y estilos generales
│   ├── componentes.css   botones, filtros, etiquetas y cards
│   ├── layout.css        header, secciones de cada página, página oscura y footer
│   └── responsive.css    media queries para tablet, tablet vertical y móvil
├── js/
│   └── main.js           todas las interacciones (PEC 5)
├── fuentes/              Inter en .woff (regular, medium y semibold)
├── img/                  iconos, collage, proyectos, trabajos, servicios, sobre, equipo y newsletter
└── video/                collage, proyectos, trabajos y newsletter
```

### Componentes reutilizables

Las clases siguen la metodología **BEM** (`bloque__elemento--modificador`).

| Componente | Clase | Variantes y estados | Dónde se usa |
|---|---|---|---|
| Botón | `.boton` | `--pequeno`, `--secundario`, `--acento`, `--grande` | Todas las páginas |
| Filtro | `.filtro` | `--activo` | Trabajos |
| Etiqueta | `.etiqueta` | — | Cards de proyecto |
| Card de proyecto | `.card-proyecto` | `--grande`, `--oculta` | Inicio, Trabajos y Servicios |
| Card de necesidad | `.card-necesidad` | `--escribiendo`, `--abierta`; colores alternos con `:nth-child` | Inicio |
| Testimonio | `.testimonio` | `--trabajos`, `--oculto` | Inicio y Trabajos |
| Cabecera de página | `.cabecera-pagina` | dibujos `--izquierda` y `--derecha` | Trabajos, Servicios y Contacto |
| Newsletter | `.newsletter` | — | Inicio y Contacto |

El header, el footer y el bloque final de contacto son iguales en todas las páginas. Las páginas oscuras se consiguen con el modificador `pagina--oscura` en el `body`, que solo cambia los colores necesarios.

### Responsive

La web es responsive con tres puntos de corte, siguiendo la estrategia desktop first:

| Punto de corte | Dispositivo | Principales cambios |
|---|---|---|
| 1024px | Tablet | Rejillas de 3-4 columnas pasan a 2, newsletter y contacto en una columna, cuadrados de ayuda en tarjetas horizontales |
| 768px | Tablet en vertical | Cuadrados de ayuda en una columna e ilustraciones de "creative link" recolocadas |
| 600px | Móvil | Una columna, menú hamburguesa, textos y márgenes reducidos mediante variables |

Se ha comprobado en anchos de 320 a 2560px sin scroll horizontal ni elementos superpuestos. Las medidas usan `rem`, `em`, `vw` y porcentajes; los `px` solo aparecen en los `@media`.

### Cambios respecto al diseño de Figma

**Generales**
- Azul corporativo ajustado a #0ba5bd (en Figma era #0caadb) para que coincida con el logo y los botones de la web original.
- Márgenes laterales de 40px y textos destacados a 60px para que las secciones ocupen la pantalla como en la web original.
- Trabajos y Contacto con fondo negro, como en la web original; Inicio y Servicios en blanco.
- Ilustraciones junto a los títulos y entre secciones para dar personalidad a la web.
- Footer en negro, con la mano del bloque final saludando y una ilustración junto a la suscripción.
- Menú visible en escritorio y menú hamburguesa en móvil.
- Se elimina el enlace "View case" de las cards de proyecto: no hay páginas de cada caso y, como en la web original, cada card muestra solo imagen, título y descripción.
- Etiquetas de los proyectos con fondo oscuro semitransparente para que se lean sobre cualquier foto.

**Inicio**
- Título principal en `vw` con salto de línea y más espacio superior.
- Collage del hero con la misma composición que la web original: 35 piezas (imágenes y vídeos) colocadas, giradas y redondeadas una a una, que se desplazan en bucle.
- Proyectos: de 4 cards en 2×2 a 5 cards (2 grandes horizontales + 3 pequeñas).
- Testimonio con la foto del cliente y comillas decorativas.
- Cards de "How can we help you?" cuadradas, con colores alternos sin repetir (aqua, amarillo y lila) y una mini conversación al pulsarlas.
- "Creative link" con texto grande e imágenes flotantes animadas alrededor, algunas cortadas por los bordes de la pantalla.
- Newsletter en banda amarilla con vídeo vertical, imagen redondeada y tarjeta crema de The Socarrat.

**Trabajos**
- Cards verticales en 3 columnas con imágenes de la web original.
- Reseña de otro cliente entre los proyectos, reutilizando el componente de testimonio del Inicio.

**Servicios**
- Foto de cabecera, proceso de trabajo en una tarjeta terracota y botón "View all projects" en "Related projects".

**Contacto**
- Formulario en azul con etiquetas visibles encima de cada campo (en Figma solo había placeholder), para mejorar la accesibilidad.
- Mano animada junto al título, sección "Start a collaboration" y bloque de newsletter.

---

## Recursos usados que no aparecen en los apuntes

**HTML**

- `<title>`: se usa dentro del `head` de cada página. Es el texto que aparece en la pestaña del navegador y como título en los resultados de Google.
- `alt=""` (vacío): se usa en las imágenes decorativas. Indica que la imagen es solo decoración, para que los lectores de pantalla la ignoren.
- `playsinline`: atributo de `video` para que en iPhone el vídeo se reproduzca dentro de la página y no a pantalla completa.
- `type="button"`: indica que un `button` no envía ningún formulario. Se usa en los filtros, las preguntas de la FAQ, los cuadrados de ayuda y el menú.
- `<textarea>`: campo de texto de varias líneas para el mensaje del formulario de contacto. El atributo `rows` indica cuántas líneas se ven.
- `aria-label`: da un nombre al botón del menú hamburguesa para los lectores de pantalla, ya que el botón solo tiene un icono y no texto visible.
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
- `justify-items`: alinea en horizontal todos los elementos de un grid a la vez (en móvil, el título y el botón de "Related projects" quedan a la izquierda).
- `row-gap`: separación solo entre filas en flex y grid.
- `min-width: 0`: permite que un elemento se encoja por debajo del ancho de su contenido (vídeo e imagen de la newsletter y formulario de contacto en móviles pequeños).
- `animation-timing-function: linear`: el collage se desplaza siempre a la misma velocidad, sin frenar al final de cada vuelta.
- `animation-iteration-count: infinite`: las animaciones se repiten sin parar (aparece en los apuntes como añadido, todavía no visto en clase).
- `scroll-margin-top`: espacio que deja el navegador por encima de una sección al saltar a ella con un enlace (`#sobre`), para que el header fijo no la tape.
- `grid-column: 1 / -1`: hace que un elemento ocupe toda la fila de una rejilla, tenga las columnas que tenga (`-1` es la última línea). Se usa para la reseña dentro de la rejilla de Trabajos.
- `pointer-events: none`: hace que un elemento no reciba clics; los clics pasan al elemento de debajo. Se usa en el círculo del cursor.
- `@media (hover: none)`: se aplica en pantallas sin ratón (móviles y tablets); se usa para ocultar el círculo del cursor.

**JavaScript**

- `.value`: lee o cambia el texto escrito en un campo de formulario (`input` o `textarea`).
- `evento.preventDefault()`: evita la acción por defecto de un evento; en el formulario, que se envíe y recargue la página antes de validarlo.
- `.length` en textos: número de caracteres de un texto (en los apuntes aparece con arrays).
- Expresión regular del email: `\.` (un punto literal), `{2,}` (dos o más veces) y rangos como `[a-zA-Z0-9._-]`.
- `getBoundingClientRect()`: devuelve la posición de un elemento respecto a la ventana (`top`, `bottom`...). Se usa para saber si la sección "sobre" está en el centro de la pantalla.
- `window.innerHeight`: alto de la ventana del navegador, en píxeles.
- Eventos del ratón: `mousemove` (al mover el ratón), `mouseenter` y `mouseleave` (al entrar y salir de un elemento), `mousedown` y `mouseup` (al pulsar y soltar el botón).
- `evento.clientX` y `evento.clientY`: posición del ratón dentro de la ventana, en píxeles.
- `document.documentElement`: el elemento `html` de la página; se usa para saber cuándo el ratón sale de la ventana.

---

## Revisión final

- **Responsive:** los dibujos decorativos que tapaban texto o quedaban sueltos en algunos anchos se han atado al contenido. Los de las cabeceras van dentro del título con el ancho en `em`, la ilustración del footer se apoya encima de su bloque con `bottom: 100%`, el de la FAQ vuelve al flujo normal en móvil y "How we work" tiene margen superior para el dibujo. Comprobado de 320 a 1920px.
- **Cards de proyecto:** se agrandan ligeramente al pasar el ratón (`:hover` con `transform: scale` y `transition`).
- **Cursor personalizado** (interacción 7).

---

## Créditos

Las imágenes, los vídeos y los textos son de [gusta.studio](https://gusta.studio/) y se usan con fines educativos. La tipografía Inter tiene licencia libre (SIL Open Font License), incluida en `fuentes/licencia-inter.txt`.