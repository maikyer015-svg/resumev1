/* ---------------------------------------------------------
   CULTURA URBANA 360 – Interacciones JS
   Por: Maikyer
--------------------------------------------------------- */

/* ----------------------------------------------
    Mostrar / Ocultar detalles de artistas
---------------------------------------------- */
// Seleccionamos todos los artículos
const articulos = document.querySelectorAll("article");

// Al hacer clic en un artículo, se oculta o muestra el texto
articulos.forEach(art => {
    art.addEventListener("click", () => {
        const p = art.querySelector("p");
        if (p.style.display === "none") {
            p.style.display = "block";
        } else {
            p.style.display = "none";
        }
    });
});


/* ----------------------------------------------
    Cambiar dinámicamente el tema (color fondo)
---------------------------------------------- */
// Botón para cambiar el color
const temas = ["#0a0a0a", "#1b0033", "#222222", "#3b0066"];  
let posicionTema = 0;

function cambiarTema() {
    posicionTema = (posicionTema + 1) % temas.length;
    document.body.style.backgroundColor = temas[posicionTema];
}

/* -----------------------------------------------
   BOTÓN "IR ARRIBA"
----------------------------------------------- */
const btnArriba = document.getElementById("btnArriba");

// Mostrar botón cuando se baja
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        btnArriba.classList.remove("oculto");
    } else {
        btnArriba.classList.add("oculto");
    }
});

// Subir suave al inicio
btnArriba.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ----------------------------------------------
   MENÚ DE TEMAS – Mostrar/Ocultar y seleccionar
---------------------------------------------- */

/* MENÚ DE TEMAS */
const btnTema = document.querySelector("#btnTema");
const menuTemas = document.querySelector("#menuTemas");

btnTema.addEventListener("click", () => {
    menuTemas.style.display =
        menuTemas.style.display === "block" ? "none" : "block";
});

// Selección de color
menuTemas.querySelectorAll("div").forEach(opcion => {
    opcion.addEventListener("click", () => {
        const color = opcion.getAttribute("data-color");
        document.body.style.backgroundColor = color;
        menuTemas.style.display = "none";
    });
});

// Cerrar si se hace clic fuera
document.addEventListener("click", (e) => {
    if (!e.target.closest(".selector-tema")) {
        menuTemas.style.display = "none";
    }
});

// Opcional: cerrar si haces clic fuera del menú
document.addEventListener("click", (e) => {
    if (!e.target.closest(".selector-tema")) {
        menuTemas.style.display = "none";
    }
});


/* ----------------------------------------------
    FUNCIÓN AVANZADA (Closure)
---------------------------------------------- */
function crearContador() {
    let clicks = 0;
    return function () {  
        clicks++;
        console.log("Clicks registrados: " + clicks);
    };
}

const contadorClicks = crearContador();

// Contar cada vez que el usuario abre detalles de un artista
articulos.forEach(art => {
    art.addEventListener("click", () => {
        contadorClicks(); // usa el closure
    });
});
/* -------------------------------------
    EXPANSIÓN DE TARJETAS
------------------------------------- */
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const detalles = card.querySelector(".detalle");

        // Toggle
        if (detalles.style.display === "block") {
            detalles.style.display = "none";
            card.classList.remove("expandida");
        } else {
            detalles.style.display = "block";
            card.classList.add("expandida");
        }
    });
});


/* -------------------------------------
   BUSCADOR INTERACTIVO
------------------------------------- */
const buscador = document.getElementById("buscador");

buscador.addEventListener("input", () => {
    let texto = buscador.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {
        let nombre = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = nombre.includes(texto) ? "block" : "none";
    });
});


/* -------------------------------------
    FILTRO POR CATEGORÍA
------------------------------------- */
document.querySelectorAll(".filtros button").forEach(btn => {
    btn.addEventListener("click", () => {
        let filtro = btn.dataset.filtro;

        document.querySelectorAll(".card").forEach(card => {
            if (filtro === "todos") {
                card.style.display = "block";
            } else {
                card.style.display =
                    card.dataset.cat === filtro ? "block" : "none";
            }
        });
    });
});
