// ==========================================
// LÓGICA DEL MINIJUEGO: EL IMPOSTOR
// ==========================================

const PACKS_IMPOSTOR = {
  general: {
    nombre: "General / Reunión",
    palabras: [
      "Pizza", "Karaoke", "Playa", "Resaca", "Gym", "Cine", "Aeropuerto",
      "Camping", "Concierto", "Tacos", "Metro / Bus", "Cumpleaños",
      "Ascensor", "Hospital", "Casino", "Boda", "Examen", "Fiesta en casa"
    ]
  },
  comida: {
    nombre: "Comidas y Antojos",
    palabras: [
      "Ceviche", "Pollo a la brasa", "Salchipapa", "Chifa", "Helado",
      "Café", "Hamburguesa", "Empanada", "Leche de tigre", "Chicharrón",
      "Maracuyá", "Pan con chicharrón"
    ]
  },
  lugares: {
    nombre: "Lugares",
    palabras: [
      "Discoteca", "Mercado", "Universidad", "Estadio", "Mirador",
      "Hotel", "Biblioteca", "Plaza", "Terminal", "Oficina"
    ]
  }
};

const pantallaImpostor = document.getElementById("pantalla-impostor");
const btnAbrirImpostor = document.getElementById("btn-abrir-impostor");
const btnVolverImpostor = document.getElementById("btn-volver-impostor");

const impPackSelect = document.getElementById("imp-pack");
const impEstadoRonda = document.getElementById("imp-estado-ronda");
const impJugadorActual = document.getElementById("imp-jugador-actual");
const impTarjetaRol = document.getElementById("imp-tarjeta-rol");
const impEtiquetaRol = document.getElementById("imp-etiqueta-rol");
const impTextoRol = document.getElementById("imp-texto-rol");
const impPistaRol = document.getElementById("imp-pista-rol");

const btnImpRevelar = document.getElementById("btn-imp-revelar");
const btnImpSiguiente = document.getElementById("btn-imp-siguiente");
const btnImpMostrarImpostor = document.getElementById("btn-imp-mostrar-impostor");
const btnImpNuevaRonda = document.getElementById("btn-imp-nueva-ronda");

let impJugadores = [];
let impTurnoIdx = 0;
let impIndiceImpostor = 0;
let impPalabraSecreta = "";
let impRolVisible = false;
let impFaseDebate = false;

function obtenerJugadoresImpostor() {
  if (typeof estado !== "undefined" && Array.isArray(estado.jugadores) && estado.jugadores.length >= 3) {
    return [...estado.jugadores];
  }
  if (typeof estado !== "undefined" && Array.isArray(estado.jugadores) && estado.jugadores.length > 0) {
    const base = [...estado.jugadores];
    const extras = ["Jugador A", "Jugador B", "Jugador C"];
    let i = 0;
    while (base.length < 3) {
      if (!base.includes(extras[i])) base.push(extras[i]);
      i++;
    }
    return base;
  }
  return ["Jugador 1", "Jugador 2", "Jugador 3"];
}

function elegirPalabraImpostor(packKey) {
  const pack = PACKS_IMPOSTOR[packKey] || PACKS_IMPOSTOR.general;
  const lista = pack.palabras;
  return lista[Math.floor(Math.random() * lista.length)];
}

function prepararTurnoImpostor() {
  impRolVisible = false;
  impFaseDebate = false;

  impJugadorActual.textContent = impJugadores[impTurnoIdx];
  impEstadoRonda.textContent = `Turno ${impTurnoIdx + 1} de ${impJugadores.length}`;

  impTarjetaRol.className = "imp-card oculta";
  impEtiquetaRol.textContent = "🔒 ROL OCULTO";
  impTextoRol.textContent = "Pasa el celular y toca 'Ver mi rol'";
  impPistaRol.textContent = "Asegúrate de que nadie más mire la pantalla.";

  btnImpRevelar.style.display = "inline-flex";
  btnImpRevelar.textContent = "👁️ Ver mi rol";
  btnImpSiguiente.style.display = "none";
  btnImpMostrarImpostor.style.display = "none";
}

function iniciarRondaImpostor() {
  impJugadores = obtenerJugadoresImpostor();
  impTurnoIdx = 0;
  impIndiceImpostor = Math.floor(Math.random() * impJugadores.length);
  impPalabraSecreta = elegirPalabraImpostor(impPackSelect.value);

  prepararTurnoImpostor();
}

function abrirImpostor() {
  iniciarRondaImpostor();
  pantallaInicio.classList.remove("activa");
  pantallaImpostor.classList.add("activa");
}

function alternarRolImpostor() {
  if (impFaseDebate) return;

  if (!impRolVisible) {
    impRolVisible = true;
    const esImpostor = impTurnoIdx === impIndiceImpostor;

    if (esImpostor) {
      impTarjetaRol.className = "imp-card impostor";
      impEtiquetaRol.textContent = "🕵️ ROL SECRETO";
      impTextoRol.textContent = "¡ERES EL IMPOSTOR!";
      impPistaRol.textContent = "No conoces la palabra. Escucha las pistas de los demás y disimula.";
      if (navigator.vibrate) navigator.vibrate([90, 50, 90]);
    } else {
      impTarjetaRol.className = "imp-card civil";
      impEtiquetaRol.textContent = "🗣️ PALABRA SECRETA";
      impTextoRol.textContent = impPalabraSecreta;
      impPistaRol.textContent = "Da una pista sutil sin decir la palabra exacta ni regalársela al impostor.";
      if (navigator.vibrate) navigator.vibrate(35);
    }

    btnImpRevelar.textContent = "🙈 Ocultar rol";
    btnImpSiguiente.style.display = "inline-flex";
    btnImpSiguiente.textContent =
      impTurnoIdx < impJugadores.length - 1
        ? "Siguiente jugador ➔"
        : "Ir a debate y votación ➔";
  } else {
    impRolVisible = false;
    impTarjetaRol.className = "imp-card oculta";
    impEtiquetaRol.textContent = "🔒 ROL OCULTO";
    impTextoRol.textContent = "Toca 'Ver mi rol' para revisar de nuevo";
    impPistaRol.textContent = "Mantén la pantalla oculta de los demás.";
    btnImpRevelar.textContent = "👁️ Ver mi rol";
  }
}

function avanzarJugadorImpostor() {
  if (impTurnoIdx < impJugadores.length - 1) {
    impTurnoIdx++;
    prepararTurnoImpostor();
  } else {
    impFaseDebate = true;
    impEstadoRonda.textContent = "¡Todos listos!";
    impJugadorActual.textContent = "Ronda de preguntas";

    const sinTragos = typeof estado !== "undefined" && estado.modoTragos === false;

    impTarjetaRol.className = "imp-card debate";
    impEtiquetaRol.textContent = "💬 DEBATE EN MESA";
    impTextoRol.textContent = "Hagan preguntas y voten";
    impPistaRol.textContent = sinTragos
      ? "Si atrapan al impostor, cumple un reto. Si se salva, cumplen un reto quienes votaron mal."
      : "Si atrapan al impostor, él toma (o cumple reto). Si se salva, toman quienes votaron mal.";

    btnImpRevelar.style.display = "none";
    btnImpSiguiente.style.display = "none";
    btnImpMostrarImpostor.style.display = "inline-flex";
  }
}

function mostrarSolucionImpostor() {
  const nombreImpostor = impJugadores[impIndiceImpostor];
  impEstadoRonda.textContent = "Resultado de la ronda";
  impJugadorActual.textContent = `Impostor: ${nombreImpostor}`;

  impTarjetaRol.className = "imp-card solucion";
  impEtiquetaRol.textContent = "🎯 REVELACIÓN";
  impTextoRol.textContent = `Palabra: ${impPalabraSecreta}`;
  impPistaRol.textContent = `${nombreImpostor} era el impostor en esta ronda.`;
  btnImpMostrarImpostor.style.display = "none";
}

btnAbrirImpostor.addEventListener("click", abrirImpostor);

btnVolverImpostor.addEventListener("click", () => {
  pantallaImpostor.classList.remove("activa");
  pantallaInicio.classList.add("activa");
});

impPackSelect.addEventListener("change", iniciarRondaImpostor);
btnImpRevelar.addEventListener("click", alternarRolImpostor);
btnImpSiguiente.addEventListener("click", avanzarJugadorImpostor);
btnImpMostrarImpostor.addEventListener("click", mostrarSolucionImpostor);
btnImpNuevaRonda.addEventListener("click", iniciarRondaImpostor);