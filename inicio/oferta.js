function comandosOferta(comando) {

  const texto = normalizarTexto(comando);

  // =========================
  // VER PROFESOR DE MATERIA
  // =========================
  if (texto.startsWith("ver profesor de")) {

    const materiaDicha = texto.replace("ver profesor de", "").trim();

    const card = [...document.querySelectorAll(".card")]
      .find(c =>
        normalizarTexto(c.querySelector("h3").innerText) === materiaDicha
      );

    if (!card) {
      hablar("No encontré esa materia");
      return;
    }

    const linkProfesor = card.querySelector(".btn-profesor");

    if (!linkProfesor) {
      hablar("No hay perfil del profesor disponible");
      return;
    }

    hablar(`Abriendo perfil del profesor de ${card.querySelector("h3").innerText}`);
    window.location.href = linkProfesor.getAttribute("href");
    return;
  }

  // =========================
  // FILTRAR POR ÁREA
  // =========================
  if (texto.includes("area basica")) {
    filtrarArea("basica");
    hablar("Mostrando materias del área básica");
    return;
  }

  if (texto.includes("area disciplinaria")) {
    filtrarArea("disciplinaria");
    hablar("Mostrando materias del área disciplinaria");
    return;
  }

  if (texto.includes("area terminal")) {
    filtrarArea("terminal");
    hablar("Mostrando materias del área terminal");
    return;
  }

  // =========================
  // VER HORARIOS
  // =========================
  if (texto.includes("ver horarios")) {
    verHorarios();
    hablar("Mostrando horarios disponibles");
    return;
  }

  hablar("No reconocí el comando en oferta educativa");
}



// =========================
// NORMALIZAR TEXTO
// =========================
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}


// =========================
// FILTRAR ÁREA
// =========================
function filtrarArea(area) {
  const select = document.getElementById("areaSelect");

  // 🔁 sincronizar el select visual
  if (select) {
    select.value = area;
  }

  document.querySelectorAll(".card").forEach(card => {
    card.style.display =
      area === "todas" || card.dataset.area === area
        ? "block"
        : "none";
  });
}

