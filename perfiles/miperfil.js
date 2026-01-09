function comandosMiPerfil(comando) {

  if (comando.includes("regresar") || comando.includes("volver")) {
    hablarYRedirigir(
      "Regresando a inicio",
      "../inicio/inicio.html"
    );
    return;
  }

  hablar("Comando no reconocido en mi perfil");
}
