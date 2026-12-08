/* 
MENÚ RESPONSIVE (todas las páginas)
En móvil, el menú está oculto y se abre con el botónhamburguesa. 
JS solo pone y quita clases; el aspecto de cada estado (abierto / cerrado) está definido en el CSS. 
*/

// 1. SELECCIONAR ELEMENTOS
// Solo se busca el header en todo el documento. El resto se busca
// dentro de él, así no recorremos toda la página cada vez.
const cabecera = document.querySelector(".header");
const botonMenu = cabecera.querySelector(".header__menu");
const navegacion = cabecera.querySelector(".header__nav");
const enlacesMenu = navegacion.querySelectorAll(".header__link");

// 2. FUNCIONES

// Abre el menú si está cerrado y lo cierra si está abierto.
// toggle añade la clase si no la tiene y la quita si la tiene.
// - header__menu--abierto: convierte el icono hamburguesa en una X.
// - header__nav--abierto: muestra la lista de enlaces.

function alternarMenu() {
    botonMenu.classList.toggle("header__menu--abierto");
    navegacion.classList.toggle("header__nav--abierto");
}

// Cierra el menú siempre, esté como esté.
// Se usa al pulsar un enlace: si es "About" (index.html#sobre),
// no cambia de página y el menú se quedaría abierto tapando la sección.

function cerrarMenu() {
    botonMenu.classList.remove("header__menu--abierto");
    navegacion.classList.remove("header__nav--abierto");
}

// 3. EVENTOS
// Se pasa la referencia de la función (sin paréntesis):
// así se ejecuta cuando ocurre el clic, no al cargar la página.
botonMenu.addEventListener("click", alternarMenu);

// querySelectorAll devuelve una lista (NodeList), así que se recorre
// con forEach para añadir el evento a cada enlace.
enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", cerrarMenu);
});


/*
ACORDEÓN DE LA FAQ (servicios.html)
   Al pulsar una pregunta se abre su respuesta y se cierran
   las demás: solo puede haber una abierta a la vez.
   Si se pulsa la que ya está abierta, se cierra.
*/

// 1. SELECCIONAR ELEMENTOS
// main.js se carga en las 4 páginas, pero la FAQ solo existe en
// servicios.html. En el resto, querySelector devuelve null.
const faq = document.querySelector(".faq");

// 2. FUNCIONES

// Recibe la pregunta pulsada y la lista con todas las preguntas.
// Primero se guarda si ya estaba abierta, porque en el paso siguiente
// se cierran todas y se perdería esa información.
function alternarPregunta(itemElegido, todosLosItems) {
    const estabaAbierto = itemElegido.classList.contains("faq__item--abierto");

    // Se cierran todas las preguntas.
    todosLosItems.forEach(function (item) {
        item.classList.remove("faq__item--abierto");
    });

    // Si la pulsada estaba cerrada, se abre. Si estaba abierta,
    // se queda cerrada: así un segundo clic la cierra.
    if (!estabaAbierto) {
        itemElegido.classList.add("faq__item--abierto");
    }
}

// 3. EVENTOS
// null es falsy: si no hay FAQ en esta página, el bloque no se
// ejecuta y no da error al intentar usar un elemento que no existe.
if (faq) {
    // Se busca dentro de la FAQ, no en todo el documento.
    const itemsFaq = faq.querySelectorAll(".faq__item");

    itemsFaq.forEach(function (item) {
        const botonPregunta = item.querySelector(".faq__boton");

        // La función anónima "recuerda" a qué item pertenece este botón
        // (clausura), y se lo pasa a alternarPregunta junto con la lista.
        botonPregunta.addEventListener("click", function () {
            alternarPregunta(item, itemsFaq);
        });
    });
}

/*
FILTROS DE PROYECTOS (trabajos.html)
   Al pulsar un filtro se muestran solo las cards que tienen
   esa categoría entre sus etiquetas. "All" las muestra todas.
   Mientras hay un filtro activo se oculta la reseña, para que
   los proyectos filtrados queden seguidos y no separados por ella.
*/

// 1. SELECCIONAR ELEMENTOS
// Los dos solo existen en trabajos.html; en el resto de páginas son null.
const listaFiltros = document.querySelector(".filtros");
const seccionTrabajos = document.querySelector(".trabajos");

// 2. FUNCIONES

// Devuelve true si la card tiene una etiqueta con ese texto.
// Se usa un for y no forEach porque así se puede salir con return
// en cuanto se encuentra la etiqueta, sin mirar el resto.
function tieneCategoria(tarjeta, categoria) {
    const etiquetas = tarjeta.querySelectorAll(".etiqueta");

    for (let i = 0; i < etiquetas.length; i++) {
        if (etiquetas[i].innerText === categoria) {
            return true;
        }
    }
    return false;
}

// Muestra la card si el filtro es "All" o si tiene la categoría;
// si no, le añade la clase que la oculta (definida en el CSS).
function filtrarProyectos(categoria, tarjetas) {
    tarjetas.forEach(function (tarjeta) {
        if (categoria === "All" || tieneCategoria(tarjeta, categoria)) {
            tarjeta.classList.remove("card-proyecto--oculta");
        } else {
            tarjeta.classList.add("card-proyecto--oculta");
        }
    });
}

// La reseña solo se ve con "All". Con cualquier otro filtro se oculta,
// porque si no quedaría en medio y algunos proyectos saldrían debajo de ella.
function mostrarResena(categoria, resena) {
    if (categoria === "All") {
        resena.classList.remove("testimonio--oculto");
    } else {
        resena.classList.add("testimonio--oculto");
    }
}

// Quita el estado activo de todos los filtros y se lo pone
// solo al pulsado, para que se vea cuál está elegido.
function marcarFiltroActivo(botonElegido, botones) {
    botones.forEach(function (boton) {
        boton.classList.remove("filtro--activo");
    });
    botonElegido.classList.add("filtro--activo");
}

// 3. EVENTOS
if (listaFiltros) {
    // Todo se busca dentro de su sección, no en todo el documento.
    const botonesFiltro = listaFiltros.querySelectorAll(".filtro");
    const tarjetasProyecto = seccionTrabajos.querySelectorAll(".card-proyecto");
    const resenaTrabajos = seccionTrabajos.querySelector(".testimonio");

    botonesFiltro.forEach(function (boton) {
        boton.addEventListener("click", function () {
            // El texto del botón ("All", "Product"...) es la categoría.
            // Se guarda en una constante para no leerlo tres veces.
            const categoria = boton.innerText;

            marcarFiltroActivo(boton, botonesFiltro);
            filtrarProyectos(categoria, tarjetasProyecto);
            mostrarResena(categoria, resenaTrabajos);
        });
    });
}