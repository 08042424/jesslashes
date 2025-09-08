document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector("nav");
    const header = document.querySelector("header");

    const fondoImagenes = [
        "url('salon1-1.jpg')",
        "url('salon2-2.jpg')",
        "url('salon3-3.jpg')"
    ];

    let indice = 0;

    setInterval(function () {
        indice = (indice + 1) % fondoImagenes.length;
        header.style.backgroundImage = fondoImagenes[indice];

        if (window.scrollY <= 720) {
            nav.style.backgroundImage = fondoImagenes[indice];
        }
    }, 6000);

    header.style.backgroundImage = fondoImagenes[indice];
    nav.style.backgroundImage = fondoImagenes[indice];
    nav.style.backgroundSize = "cover";
    nav.style.backgroundPosition = "center";
    nav.style.backgroundColor = "transparent";
    nav.style.transition = "opacity 0.5s";

    window.addEventListener("scroll", function () {
        if (window.scrollY > 720) {
            nav.style.backgroundImage = "none";
            nav.style.backgroundColor = "#FAEBF2";
            nav.style.opacity = "1";
        } else {
            nav.style.backgroundImage = fondoImagenes[indice];
            nav.style.backgroundColor = "transparent";
            nav.style.opacity = "100";
        }
    });

    const botones = document.querySelectorAll(".submenu li");
    const contenedor = document.getElementById("contenido-dinamico");

    const contenido = {
        clasicas: {
            titulo: "Extensiones Clásicas",
            texto: "Las extensiones clásicas ofrecen un aspecto natural y sutil, ideales para quienes desean alargar sus pestañas sin demasiado volumen.",
            imagen: "clasicas.jpg"
        },
        volumen: {
            titulo: "Extensiones Volumen",
            texto: "Las de volumen aportan mayor densidad y dramatismo, perfectas para eventos especiales o quienes prefieren una mirada intensa.",
            imagen: "volumen.jpg"
        },
        hibridas: {
            titulo: "Extensiones Híbridas",
            texto: "La opción híbrida combina lo mejor de las clásicas y volumen, equilibrando naturalidad con un toque de glamour.",
            imagen: "hibridas.jpg"
        }
    };

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const tipo = this.getAttribute("data-tipo");
            if (contenido[tipo]) {
                contenedor.innerHTML = `
                    <div class="fila">
                        <div class="texto">
                            <h2>${contenido[tipo].titulo}</h2>
                            <p>${contenido[tipo].texto}</p>
                        </div>
                        <div class="imagen">
                            <img src="${contenido[tipo].imagen}" alt="${contenido[tipo].titulo}">
                        </div>
                    </div>
                `;
            }
        });
    });

    const botonesSubmenu = document.querySelectorAll(".submenu button");
    const seccionesGaleria = document.querySelectorAll(".galeria-section");

    botonesSubmenu.forEach(function (boton, indice) {
        boton.addEventListener("click", function () {
            seccionesGaleria.forEach(function (seccion) {
                seccion.style.display = "none";
            });
            seccionesGaleria[indice].style.display = "flex";
        });
    });

    if (seccionesGaleria.length > 0) {
        seccionesGaleria.forEach(function (seccion, i) {
            seccion.style.display = i === 0 ? "flex" : "none";
        });
    }
});
