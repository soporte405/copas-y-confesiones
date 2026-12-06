// ==========================================
// LÓGICA DEL MINIJUEGO: T-O-D-I-T-O
// ==========================================

const REGLAS_TODITO = {
  1: {
    letra: "T",
    titulo: "¡Tomas tú!",
    conTragos: "Te tocó a ti. Toma 1 trago.",
    sinTragos: "Te tocó a ti. Cumple 1 reto rápido que proponga el grupo."
  },
  2: {
    letra: "O",
    titulo: "¡Obedeces!",
    conTragos: "El grupo o el jugador de tu derecha te pone una regla o reto rápido.",
    sinTragos: "El grupo o el jugador de tu derecha te pone un reto o prenda rápida."
  },
  3: {
    letra: "D",
    titulo: "¡Toma tu Derecha!",
    conTragos: "La persona sentada inmediatamente a tu derecha toma 1 trago.",
    sinTragos: "La persona sentada inmediatamente a tu derecha cumple 1 reto."
  },
  4: {
    letra: "I",
    titulo: "¡Toma tu Izquierda!",
    conTragos: "La persona sentada inmediatamente a tu izquierda toma 1 trago.",
    sinTragos: "La persona sentada inmediatamente a tu izquierda cumple 1 reto."
  },
  5: {
    letra: "T",
    titulo: "¡Todos toman!",
    conTragos: "¡Salud general! Todos en la mesa levantan su vaso y toman.",
    sinTragos: "¡Todos participan! Todos en la mesa cumplen una regla o reto rápido."
  },
  6: {
    letra: "O",
    titulo: "¡Ordenas a alguien!",
    conTragos: "Tú mandas: elige a cualquier jugador de la mesa para que tome.",
    sinTragos: "Tú mandas: elige a cualquier jugador de la mesa para que cumpla un reto."
  }
};

// Referencias al DOM de Todito
const pantallaTodito = document.getElementById("pantalla-todito");
const btnAbrirTodito = document.getElementById("btn-abrir-todito");
const btnVolverTodito = document.getElementById("btn-volver-todito");

const turnoTodito = document.getElementById("turno-todito");
const dadoVisual = document.getElementById("dado-visual");
const letraTodito = document.getElementById("letra-todito");
const tituloTodito = document.getElementById("titulo-todito");
const descTodito = document.getElementById("desc-todito");
const btnLanzarDado = document.getElementById("btn-lanzar-dado");

let indiceTurnoTodito = 0;
let lanzando = false;
let intervaloDado = null;
let timeoutTurno = null;

function limpiarAnimacionTodito() {
  if (intervaloDado) {
    clearInterval(intervaloDado);
    intervaloDado = null;
  }
  if (timeoutTurno) {
    clearTimeout(timeoutTurno);
    timeoutTurno = null;
  }
  lanzando = false;
  btnLanzarDado.disabled = false;
  dadoVisual.classList.remove("girando");
}

function obtenerDescripcionRegla(regla) {
  const usaTragos = typeof estado === "undefined" || estado.modoTragos !== false;
  return usaTragos ? regla.conTragos : regla.sinTragos;
}

function abrirTodito() {
  limpiarAnimacionTodito();

  if (typeof estado !== "undefined" && estado.jugadores.length < 2) {
    estado.jugadores = ["Jugador 1", "Jugador 2"];
    if (typeof renderizarJugadores === "function") renderizarJugadores();
  }

  indiceTurnoTodito = 0;
  actualizarTurnoTodito();

  dadoVisual.textContent = "🎲";
  letraTodito.textContent = "?";
  tituloTodito.textContent = "Lanza el dado";
  descTodito.textContent = "Toca el botón para girar el dado y descubrir qué letra te toca.";

  pantallaInicio.classList.remove("activa");
  pantallaTodito.classList.add("activa");
}

function actualizarTurnoTodito() {
  const lista = (typeof estado !== "undefined" && estado.jugadores.length > 0)
    ? estado.jugadores
    : ["Jugador 1", "Jugador 2"];
  turnoTodito.textContent = lista[indiceTurnoTodito % lista.length];
}

function lanzarDadoTodito() {
  if (lanzando) return;
  limpiarAnimacionTodito();
  lanzando = true;
  btnLanzarDado.disabled = true;
  dadoVisual.classList.add("girando");

  let vueltas = 0;
  intervaloDado = setInterval(() => {
    const temp = Math.floor(Math.random() * 6) + 1;
    dadoVisual.textContent = temp;
    vueltas++;

    if (vueltas >= 10) {
      clearInterval(intervaloDado);
      intervaloDado = null;
      dadoVisual.classList.remove("girando");

      const resultado = Math.floor(Math.random() * 6) + 1;
      const regla = REGLAS_TODITO[resultado];

      dadoVisual.textContent = resultado;
      letraTodito.textContent = regla.letra;
      tituloTodito.textContent = regla.titulo;
      descTodito.textContent = obtenerDescripcionRegla(regla);

      if (navigator.vibrate) navigator.vibrate(60);

      timeoutTurno = setTimeout(() => {
        indiceTurnoTodito++;
        actualizarTurnoTodito();
        lanzando = false;
        btnLanzarDado.disabled = false;
        timeoutTurno = null;
      }, 900);
    }
  }, 65);
}

// Eventos
btnAbrirTodito.addEventListener("click", abrirTodito);

btnVolverTodito.addEventListener("click", () => {
  limpiarAnimacionTodito();
  pantallaTodito.classList.remove("activa");
  pantallaInicio.classList.add("activa");
});

btnLanzarDado.addEventListener("click", lanzarDadoTodito);