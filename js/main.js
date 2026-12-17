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

/*
CONVERSACIÓN DE "HOW CAN WE HELP YOU?" (index.html)
   Al pulsar un cuadrado, Gusta "escribe" (aparecen tres puntos)
   y, pasado un momento, aparece su respuesta en un bocadillo.
   Solo puede haber una conversación abierta a la vez; si se
   pulsa la que ya está abierta, se cierra.
*/

// 1. SELECCIONAR ELEMENTOS
// Solo existe en index.html; en el resto de páginas es null.
const listaAyuda = document.querySelector(".ayuda__lista");

// Guarda la referencia del setTimeout que está en marcha.
// Hace falta para poder cancelarlo con clearTimeout si el usuario
// pulsa otro cuadrado antes de que llegue la respuesta.
// Es let porque su valor cambia en cada clic.
let temporizadorRespuesta = null;

// 2. FUNCIONES

// Quita los dos estados (escribiendo y abierta) de todos los cuadrados.
// classList.remove admite varias clases separadas por comas.
function cerrarConversaciones(tarjetas) {
    tarjetas.forEach(function (tarjeta) {
        tarjeta.classList.remove("card-necesidad--escribiendo", "card-necesidad--abierta");
    });
}

// Abre la conversación del cuadrado pulsado.
function abrirConversacion(tarjetaElegida, tarjetas) {
    // Antes de cerrar nada, se comprueba si este cuadrado ya estaba activo
    // (escribiendo o con la respuesta abierta).
    const estabaActiva = tarjetaElegida.classList.contains("card-necesidad--abierta") ||
        tarjetaElegida.classList.contains("card-necesidad--escribiendo");

    // Se cancela la respuesta pendiente, si la hay. Si no se hiciera,
    // al pulsar rápido varios cuadrados la respuesta podría aparecer
    // en uno que ya no está elegido.
    clearTimeout(temporizadorRespuesta);
    cerrarConversaciones(tarjetas);

    // Si estaba activo, el clic sirve para cerrarlo: la función termina aquí.
    if (estabaActiva) {
        return;
    }

    // Primero los tres puntos de "escribiendo"...
    tarjetaElegida.classList.add("card-necesidad--escribiendo");

    // ...y 900 milisegundos después, la respuesta.
    temporizadorRespuesta = setTimeout(function () {
        tarjetaElegida.classList.remove("card-necesidad--escribiendo");
        tarjetaElegida.classList.add("card-necesidad--abierta");
    }, 900);
}

// 3. EVENTOS
if (listaAyuda) {
    const tarjetasAyuda = listaAyuda.querySelectorAll(".card-necesidad");

    tarjetasAyuda.forEach(function (tarjeta) {
        const botonTarjeta = tarjeta.querySelector(".card-necesidad__boton");

        botonTarjeta.addEventListener("click", function () {
            abrirConversacion(tarjeta, tarjetasAyuda);
        });
    });
}

/*
 VALIDACIÓN DEL FORMULARIO DE CONTACTO (contacto.html)
   Al enviar, se comprueba cada campo. Si hay errores, se
   muestran debajo de cada campo y no se envía. Si está todo
   bien, se muestra un mensaje de agradecimiento y se vacía.
   Mientras el usuario corrige un campo con error, el error
   se quita en cuanto el dato ya es correcto.
*/
// 1. SELECCIONAR ELEMENTOS Y DATOS
// Solo existe en contacto.html; en el resto de páginas es null.
const formularioContacto = document.querySelector(".formulario-contacto");

// Expresión regular para el email: letras, números o . _ -
// después una @, después el dominio, un punto y al menos 2 letras.
// Ejemplo válido: laura@gmail.com
const patronCorreo = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// 2. FUNCIONES

// Devuelve el mensaje de error de un campo, o "" si es correcto.
// Se elige qué comprobar según el atributo name del campo (switch).
// trim quita los espacios del principio y del final, para que
// escribir solo espacios no cuente como haber escrito algo.
function obtenerError(entrada) {
    const valor = entrada.value.trim();

    switch (entrada.getAttribute("name")) {
        case "nombre":
            if (valor === "") {
                return "Please write your name.";
            }
            if (valor.length < 2) {
                return "Your name must have at least 2 letters.";
            }
            break;
        case "correo":
            if (valor === "") {
                return "Please write your email.";
            }
            if (!patronCorreo.test(valor)) {
                return "This email doesn't look right (example: you@email.com).";
            }
            break;
        case "mensaje":
            if (valor.length < 10) {
                return "Tell us a bit more (at least 10 characters).";
            }
            break;
    }
    // "empresa" no tiene ningún case: es opcional y siempre es correcto.
    return "";
}

// Comprueba un campo, escribe su mensaje de error y pone o quita
// el estado de error. Devuelve true si el campo es correcto.
// Se usa innerText (y no innerHTML) porque es más seguro.
function comprobarCampo(campo) {
    const entrada = campo.querySelector(".formulario-contacto__input");
    const textoError = campo.querySelector(".formulario-contacto__error");
    const mensaje = obtenerError(entrada);

    textoError.innerText = mensaje;

    // Un texto con contenido es truthy; "" es falsy.
    if (mensaje) {
        campo.classList.add("formulario-contacto__campo--error");
        return false;
    }
    campo.classList.remove("formulario-contacto__campo--error");
    return true;
}

// 3. EVENTOS
if (formularioContacto) {
    // Se busca todo dentro del formulario, no en todo el documento.
    const camposContacto = formularioContacto.querySelectorAll(".formulario-contacto__campo");
    const mensajeExito = formularioContacto.querySelector(".formulario-contacto__exito");

    // Esta función está dentro del if porque usa camposContacto y
    // mensajeExito, que solo existen si hay formulario en la página.
    function enviarFormulario(evento) {
        // Evita que el formulario se envíe y recargue la página:
        // primero hay que comprobar los datos.
        evento.preventDefault();

        // Se comprueban TODOS los campos (no se para en el primer error),
        // para que el usuario vea a la vez todo lo que tiene que corregir.
        let formularioValido = true;
        camposContacto.forEach(function (campo) {
            if (!comprobarCampo(campo)) {
                formularioValido = false;
            }
        });

        if (!formularioValido) {
            mensajeExito.classList.remove("formulario-contacto__exito--visible");
            return;
        }

        // Todo correcto: mensaje personalizado con el nombre (template string).
        const nombre = formularioContacto.querySelector("#nombre").value.trim();
        mensajeExito.innerText = `Thanks, ${nombre}! We'll get back to you very soon.`;
        mensajeExito.classList.add("formulario-contacto__exito--visible");

        // Se vacían los campos para que se vea que se ha enviado.
        camposContacto.forEach(function (campo) {
            campo.querySelector(".formulario-contacto__input").value = "";
        });
    }

    // El evento submit salta al pulsar "Send message" o Enter.
    formularioContacto.addEventListener("submit", enviarFormulario);

    // Mientras el usuario escribe en un campo que tiene error,
    // se vuelve a comprobar para quitar el error en cuanto esté bien.
    // Solo si ya tenía error: no se avisa antes de que intente enviar.
    camposContacto.forEach(function (campo) {
        const entrada = campo.querySelector(".formulario-contacto__input");

        entrada.addEventListener("input", function () {
            if (campo.classList.contains("formulario-contacto__campo--error")) {
                comprobarCampo(campo);
            }
        });
    });
}

/*
FONDO DE "SOBRE" CON EL SCROLL (index.html)
   Cuando la sección "sobre" llega al centro de la pantalla,
   su fondo pasa de blanco a crema. Al salir de ella, por
   arriba o por abajo, vuelve a blanco.
*/
// 1. SELECCIONAR ELEMENTOS
// Solo existe en index.html; en el resto de páginas es null.
const seccionSobre = document.querySelector(".sobre");

// 2. FUNCIONES

// Comprueba si la sección está en el centro de la pantalla.
// getBoundingClientRect da la posición de la sección respecto a la
// ventana: top es su borde de arriba y bottom su borde de abajo.
// Está "en el centro" si empieza por encima de la mitad de la
// pantalla y termina por debajo de ella.
function actualizarFondoSobre() {
    const posicion = seccionSobre.getBoundingClientRect();
    const mitadPantalla = window.innerHeight / 2;

    if (posicion.top < mitadPantalla && posicion.bottom > mitadPantalla) {
        seccionSobre.classList.add("sobre--color");
    } else {
        seccionSobre.classList.remove("sobre--color");
    }
}

// 3. EVENTOS
if (seccionSobre) {
    // El evento scroll salta cada vez que se desplaza la página.
    // Se escucha en window porque lo que se mueve es la ventana.
    window.addEventListener("scroll", actualizarFondoSobre);

    // También se ejecuta una vez al cargar: si se entra con el enlace
    // "About" (index.html#sobre), la página ya aparece en esta sección
    // sin que el usuario haya hecho scroll.
    actualizarFondoSobre();
}

/* 
   CURSOR PERSONALIZADO (todas las páginas)
   Un círculo blanco sigue al ratón. Con mix-blend-mode: difference
   invierte los colores de lo que tiene debajo, así que se ve
   igual sobre fondo blanco, negro o una foto.
   Crece al pasar por enlaces, botones y cards, y se encoge al hacer clic.
*/

// 1. SELECCIONAR ELEMENTOS
const circuloCursor = document.querySelector(".cursor");
// Elementos sobre los que el círculo se hace grande.
const elementosDestacados = document.querySelectorAll("a, button, .card-proyecto");

// 2. FUNCIONES

// Coloca el círculo donde está el ratón.
// clientX y clientY son la posición del ratón dentro de la ventana,
// que es la misma referencia que usa position: fixed.
function moverCursor(evento) {
    circuloCursor.style.left = evento.clientX + "px";
    circuloCursor.style.top = evento.clientY + "px";

    // El círculo y el cursor oculto se activan con el primer movimiento.
    // Así, si JavaScript falla, se sigue viendo el cursor normal del navegador.
    circuloCursor.classList.add("cursor--visible");
    document.body.classList.add("con-cursor");
}

// Oculta el círculo cuando el ratón sale de la ventana,
// para que no se quede "congelado" en el borde.
function ocultarCursor() {
    circuloCursor.classList.remove("cursor--visible");
}

function agrandarCursor() {
    circuloCursor.classList.add("cursor--grande");
}

function reducirCursor() {
    circuloCursor.classList.remove("cursor--grande");
}

// Mientras se mantiene pulsado el botón del ratón, el círculo se encoge.
function pulsarCursor() {
    circuloCursor.classList.add("cursor--pulsado");
}

function soltarCursor() {
    circuloCursor.classList.remove("cursor--pulsado");
}

// 3. EVENTOS
if (circuloCursor) {
    document.addEventListener("mousemove", moverCursor);
    document.documentElement.addEventListener("mouseleave", ocultarCursor);
    document.addEventListener("mousedown", pulsarCursor);
    document.addEventListener("mouseup", soltarCursor);

    // mouseenter / mouseleave: al entrar y al salir del elemento con el ratón.
    elementosDestacados.forEach(function (elemento) {
        elemento.addEventListener("mouseenter", agrandarCursor);
        elemento.addEventListener("mouseleave", reducirCursor);
    });
}