function comandosInicio(comando) {

  if (comando.includes("ir a inscripción") || comando.includes("inscripción")) {
    hablar("Abriendo inscripción");
    window.location.href = "../inscripcion/inscripcion.html";
  }

  else if (comando.includes("oferta educativa") || comando.includes("oferta")) {
    hablar("Abriendo oferta educativa");
    window.location.href = "oferta.html";
  }

  else if (comando.includes("configuración")) {
    hablar("Abriendo configuración");
    window.location.href = "../configuración/configuracion.html";
  }

  else {
    hablar("No reconocí el comando");
  }
}
