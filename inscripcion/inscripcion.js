
let esperandoConfirmacion = false;
let esperandoConfirmacionVoz = false;


function comandosInscripcion(comando) {

  if (comando.startsWith("seleccionar horario de")) {
  const materiaDicha = normalizarMateria(
    comando.replace("seleccionar horario de", "")
  );

  const card = [...document.querySelectorAll(".card")]
    .find(c => normalizarMateria(c.dataset.materia) === materiaDicha);

  if (card) {
    abrirHorario(card.dataset.materia);
    hablar(`Selecciona el horario de ${card.dataset.materia}`);
  } else {
    hablar("No encontré esa materia");
  }
}


  else if (comando.startsWith("añadir")) {
  const materiaDicha = normalizarMateria(
    comando.replace("añadir", "")
  );

  const card = [...document.querySelectorAll(".card")]
    .find(c => normalizarMateria(c.dataset.materia) === materiaDicha);

  if (card) {
    agregarMateria(card.dataset.materia);
    hablar(`Materia ${card.dataset.materia} añadida`);
  } else {
    hablar("No encontré esa materia");
  }
}


  else if (comando.startsWith("quitar")) {
  const pedido = comando.replace("quitar", "").trim();

  const materia = Object.keys(horarioSeleccionado).find(
  m =>
    normalizarMateria(m).includes(normalizarMateria(pedido))
);


  if (!materia) {
    hablar("No encontré esa materia en tu horario");
    return;
  }

  quitarMateria(materia);
  hablar(`Materia ${materia} eliminada`);
}


  else if (comando.includes("finalizar inscripción")) {

  // 🚫 NO permitir finalizar sin materias
  if (Object.keys(horarioSeleccionado).length === 0) {
    hablar("No puedes finalizar la inscripción porque no has agregado ninguna materia");
    return;
  }

  document.getElementById("confirmarOverlay").style.display = "flex";
  esperandoConfirmacion = true;

  hablar("¿Deseas finalizar la inscripción? Di confirmar o cancelar");

  // 🎤 volver a escuchar después de hablar
  setTimeout(() => {
    iniciarVozSeguro();
  }, 1400);
}



else if (comando === "confirmar" && esperandoConfirmacion) {

  if (Object.keys(horarioSeleccionado).length === 0) {
    hablar("No se puede confirmar la inscripción sin materias");
    esperandoConfirmacion = false;
    return;
  }

  confirmarFinalizacion();
  esperandoConfirmacion = false;
  hablar("Inscripción finalizada correctamente");
}



else if (comando === "cancelar" && esperandoConfirmacion) {
  cancelarFinalizacion();

  esperandoConfirmacion = false;
  esperandoConfirmacionVoz = false;

  hablar("Finalización cancelada");
}



  else {
    hablar("No reconocí el comando");
  }
}

// Normalizar texto
function normalizarMateria(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\b\w/g, l => l.toUpperCase()) // ← ESTO ES LO QUE FALTABA
    .trim();
}



