// ==========================
// 🎤 CONFIGURACIÓN VOZ
// ==========================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = "es-MX";
recognition.continuous = false;
recognition.interimResults = false;




// ==========================
// 🔊 HABLAR
// ==========================
function hablar(texto) {
  const msg = new SpeechSynthesisUtterance(texto);
  msg.lang = "es-MX";
  speechSynthesis.cancel();
  speechSynthesis.speak(msg);
}

// ==========================
// 📍 PÁGINA ACTUAL (data-page)
// ==========================
function paginaActual() {
  return document.body.dataset.page;
}

// ==========================
// 🎧 INICIAR VOZ
// ==========================


function iniciarVozSeguro() {

  if (localStorage.getItem("voiceMode") === "off") {
    alert("El modo de voz está desactivado");
    return;
  }

  try {
    recognition.start();
    mostrarEscuchando();
    console.log("🎤 Micrófono iniciado");
  } catch (e) {
    console.warn("Reconocimiento ya activo");
  }
}








function comandosGlobales(comando) {

  if (comando.includes("ir a inicio")) {
    hablar("Yendo a inicio");
    window.location.href = "../inicio/inicio.html";
    return true;
  }

  if (comando.includes("ir a inscripción") || comando.includes("ir a inscripcion")) {
    hablar("Yendo a inscripción");
    window.location.href = "../inscripcion/inscripcion.html";
    return true;
  }

  if (comando.includes("ir a oferta")) {
    hablar("Yendo a oferta educativa");
    window.location.href = "../inicio/oferta.html";
    return true;
  }

  if (comando.includes("ir a configuración") || comando.includes("ir a configuracion")) {
    hablar("Yendo a configuración");
    window.location.href = "../configuración/configuracion.html";
    return true;
  }

  if (comando.includes("mi pago") || comando.includes("mipago")) {
    hablar("Redirigiendo a MiPago");
    window.open("https://www.uv.mx/mipago/", "_blank");
    return true;
  }

  if (comando.includes("cerrar sesión") || comando.includes("cerrar sesion")) {
    hablar("Cerrando sesión");
    localStorage.removeItem("usuarioActivo");
    window.location.href = "../index.html";
    return true;
  }

    // 👤 PERFIL DEL USUARIO
  if (
    comando === "perfil" ||
    comando.includes("ir a perfil") ||
    comando.includes("ir a mi perfil")
  ) {
    hablar("Abriendo tu perfil");
    window.location.href = "../perfiles/miperfil.html";
    return true;
  }


  return false;
}


// ==========================
// 🎧 EVENTOS DE VOZ
// ==========================
recognition.onresult = (event) => {
  localStorage.setItem("permisoMicrofono", "true");

  ocultarEscuchando();

  let comando = event.results[0][0].transcript.toLowerCase().trim();
  console.log("🎙️", comando);

  // 1️⃣ COMANDOS GLOBALES (NAVEGACIÓN, MIPAGO, LOGOUT)
if (comandosGlobales(comando)) return;

const pagina = paginaActual();

// 2️⃣ COMANDOS POR PÁGINA
if (pagina === "inicio.html" && typeof comandosInicio === "function") {
  comandosInicio(comando);
}
else if (pagina === "inscripcion.html" && typeof comandosInscripcion === "function") {
  comandosInscripcion(comando);
}
else if (pagina === "oferta.html" && typeof comandosOferta === "function") {
  comandosOferta(comando);
}
else if (pagina === "configuracion.html" && typeof comandosConfiguracion === "function") {
  comandosConfiguracion(comando);
}

else if (pagina === "ayuda.html" && typeof comandosAyuda === "function") {
  comandosAyuda(comando);
}

else if (pagina === "miperfil.html" && typeof comandosMiPerfil === "function") {
  comandosMiPerfil(comando);
}



else {
  hablar("Comando no disponible en esta sección");
}

};

recognition.onstart = () => {
  console.log("✅ Reconocimiento activo");
  mostrarEscuchando();
};


recognition.onerror = () => {
  ocultarEscuchando();
  hablar("No pude escucharte");
};

recognition.onend = () => {
  console.log("🛑 Reconocimiento detenido");
  ocultarEscuchando();
};






// ==========================
// 👁️ UI ESCUCHANDO
// ==========================
function mostrarEscuchando() {
  const ui = document.getElementById("voice-ui");
  if (ui) ui.classList.remove("oculto");
}

function ocultarEscuchando() {
  const ui = document.getElementById("voice-ui");
  if (ui) ui.classList.add("oculto");
}




// ==========================
// 🔁 SINCRONIZAR UI CONFIGURACIÓN
// ==========================
function activarModoOscuroUI() {
  document.body.classList.add("dark");
  localStorage.setItem("darkMode", "on");
  const sw = document.getElementById("darkSwitch");
  if (sw) sw.classList.add("active");
}

function desactivarModoOscuroUI() {
  document.body.classList.remove("dark");
  localStorage.setItem("darkMode", "off");
  const sw = document.getElementById("darkSwitch");
  if (sw) sw.classList.remove("active");
}

function activarVozUI() {
  localStorage.setItem("voiceMode", "on");
  const sw = document.getElementById("voiceSwitch");
  if (sw) sw.classList.add("active");
  const mic = document.querySelector(".icon.mic");
  if (mic) mic.style.display = "block";
}

function desactivarVozUI() {
  localStorage.setItem("voiceMode", "off");
  const sw = document.getElementById("voiceSwitch");
  if (sw) sw.classList.remove("active");
  const mic = document.querySelector(".icon.mic");
  if (mic) mic.style.display = "none";
}

// 🔄 OCULTAR VOICE UI AL CARGAR CUALQUIER PÁGINA
document.addEventListener("DOMContentLoaded", () => {
  ocultarEscuchando();
});

// 🛑 APAGAR COMPLETAMENTE EL MODO VOZ
// 🛑 APAGAR COMPLETAMENTE EL MODO VOZ
function apagarVoz() {
  localStorage.setItem("voiceMode", "off");

  try {
    recognition.stop(); // ✅ stop, NO abort
  } catch (e) {}
  ocultarEscuchando();
}

function hablarYRedirigir(texto, url) {
  const msg = new SpeechSynthesisUtterance(texto);
  msg.lang = "es-MX";

  msg.onend = () => {
    window.location.href = url;
  };

  speechSynthesis.cancel();
  speechSynthesis.speak(msg);
}


