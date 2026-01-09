function comandosConfiguracion(comando) {


  if (comando.includes("ayuda") || comando.includes("ir a ayuda")) {
    hablar("Abriendo la sección de ayuda");
    window.location.href = "ayuda.html";
    return;
  }

  if (comando.includes("activar modo oscuro")) {
    activarModoOscuroUI();
    hablar("Modo oscuro activado");
    return;
  }

  if (comando.includes("apagar modo oscuro")) {
    desactivarModoOscuroUI();
    hablar("Modo oscuro desactivado");
    return;
  }

  if (comando.includes("activar modo de voz")) {
    activarVozUI();
    hablar("Modo de voz activado");
    return;
  }

  if (comando.includes("apagar modo de voz")) {
    desactivarVozUI();
    hablar("Modo de voz desactivado");
    return;
  }

  hablar("Comando no reconocido en configuración");
}
