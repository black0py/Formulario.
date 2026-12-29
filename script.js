console.log("¡JavaScript conectado!");

// Selección de elementos del DOM (getElementById)
const pantallaFormulario = document.getElementById("pantallaFormulario");
const pantallaCarta = document.getElementById("pantallaCarta");
const inputNombre = document.getElementById("inputNombre");
const nombreCarta = document.getElementById("nombreCarta");
const btnContinuar = document.getElementById("btnContinuar");
const musicaFondo = document.getElementById("musicaFondo");
const btnMusica = document.getElementById("btnMusica");

let estaSonando = false;

// Evento de escucha (addEventListener) al hacer clic en "Continuar"
btnContinuar.addEventListener("click", function() {
    // Si escribió su nombre, lo colocamos en el saludo de la carta
    if (inputNombre.value.trim() !== "") {
        nombreCarta.innerText = inputNombre.value.trim();
    }

    // Oculta el formulario y muestra la carta
    pantallaFormulario.style.display = "none";
    pantallaCarta.classList.remove("oculto");

    // Inicia la música automáticamente
    musicaFondo.volume = 0.5;
    musicaFondo.play();
    estaSonando = true;
    btnMusica.innerText = "Pausar música";
});

// Evento de escucha para pausar o reanudar la música
btnMusica.addEventListener("click", function() {
    if (estaSonando) {
        musicaFondo.pause();
        btnMusica.innerText = "Reanudar música";
        estaSonando = false;
    } else {
        musicaFondo.play();
        btnMusica.innerText = "Pausar música";
        estaSonando = true;
    }
});