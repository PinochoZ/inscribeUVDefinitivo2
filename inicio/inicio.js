if (!localStorage.getItem("usuarioActivo")) {
  window.location.replace("../index.html");
}


// ================= inicio.js =================
document.addEventListener("DOMContentLoaded", () => {

  // ===== MODO OSCURO =====
  if (localStorage.getItem('darkMode') === 'on') {
    document.body.classList.add('dark');
  }

  // ===== MODO VOZ =====
  if (localStorage.getItem('voiceMode') === 'off') {
    const mic = document.querySelector('.icon.mic');
    if (mic) mic.style.display = 'none';
  }

  // ===== TAMAÑO DE LETRA =====
  const size = localStorage.getItem('fontSize');
  if (size) {
    document.body.style.fontSize = size + 'px';
  }

});

function redirigirMiPago(event) {
  event.preventDefault();

  const mensaje = document.getElementById("mensaje-redirigiendo");
  mensaje.classList.remove("oculto");
  mensaje.classList.add("visible");

  setTimeout(() => {
    window.open("https://www.uv.mx/mipago/", "_blank");
    mensaje.classList.remove("visible");
    mensaje.classList.add("oculto");
  }, 1500);
}


function cerrarSesion(event) {
  event.preventDefault();

  // 🔐 Borrar datos de sesión
  localStorage.removeItem("usuarioActivo");
  localStorage.removeItem("horarioFinal");

  // (opcional) Si guardas algo más del login, bórralo aquí
  // localStorage.clear(); ← NO recomendado si usas preferencias

  // 🚪 Redirigir al login
  window.location.replace("../index.html");
}



