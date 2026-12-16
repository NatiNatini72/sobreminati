
// EVENTO DE BIENVENIDA

const boton = document.getElementById("botonBienvenida");

const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {

    mensaje.textContent = "¡Gracias por visitar mi portafolio! 😃🩷";

    boton.textContent = "¡Bienvenido!";

    console.log("El usuario hizo clic en el botón");

});


// EVENTO DE CONTACTO

const contacto = document.getElementById("botonContacto");

const mensajeContacto = document.getElementById("mensajeContacto");

contacto.addEventListener("click", () => {

    mensajeContacto.textContent =
        "¡Gracias por tu interés en conectar conmigo!";

});
