function comandosAyuda(comando) {

  // 🔙 Regresar a configuración
  if (
    comando.includes("regresar") ||
    comando.includes("volver") ||
    comando.includes("volver a configuracion")
  ) {
    hablar("Regresando a configuración");
    window.location.href = "configuracion.html";
    return;
  }

  // ❓ Abrir ayuda específica
  if (comando.includes("como agrego una materia")) {
    hablar("Para agregar una materia ve a la sección de inscripción");
    return;
  }

  hablar("Comando no reconocido en ayuda");
}
