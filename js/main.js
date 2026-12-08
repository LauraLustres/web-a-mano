// MENÚ RESPONSIVE (todas las páginas)
// En móvil, el menú está oculto y se abre con el botónhamburguesa. 
// JS solo pone y quita clases; el aspecto de cada estado (abierto / cerrado) está definido en el CSS.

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