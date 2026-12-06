// ==========================================
// LÓGICA DEL MINIJUEGO: EL REY DE LA COPA
// ==========================================

const PALOS_COPA = [
  { simbolo: "♠️", color: "negro" },
  { simbolo: "♥️", color: "rojo" },
  { simbolo: "♦️", color: "rojo" },
  { simbolo: "♣️", color: "negro" }
];

const REGLAS_COPA = {
  A: {
    titulo: "🌊 Cascada",
    tragos: "Todos empiezan a tomar a la vez. Nadie puede parar hasta que pare quien tiene a su derecha.",
    retos: "Todos hacen una pose o gesto en cadena; nadie para hasta que pare quien tiene a su derecha."
  },
  "2": {
    titulo: "👉 Tú tomas",
    tragos: "Te tocó a ti. Toma 1 trago.",
    retos: "Te tocó a ti. Cumple un reto rápido que elija el grupo."
  },
  "3": {
    titulo: "🍻 Todos toman",
    tragos: "¡Salud general! Todos en la mesa toman 1 trago.",
    retos: "¡Todos participan! El último en aplaudir cumple un reto rápido."
  },
  "4": {
    titulo: "👇 Suelo / Mesa",
    tragos: "¡Todos tocan la mesa o el suelo! El último en hacerlo toma 1 trago.",
    retos: "¡Todos tocan la mesa o el suelo! El último en hacerlo hace 5 sentadillas."
  },
  "5": {
    titulo: "🧔 Chicos",
    tragos: "Toman todos los chicos de la mesa (o la mitad izquierda si son todos iguales).",
    retos: "Los chicos hacen un brindis inventado o una mueca graciosa."
  },
  "6": {
    titulo: "👩 Chicas",
    tragos: "Toman todas las chicas de la mesa (o la mitad derecha si son todos iguales).",
    retos: "Las chicas eligen a alguien para que cuente un chiste corto."
  },
  "7": {
    titulo: "🙌 Cielo / Arriba",
    tragos: "¡Todos levantan una mano al cielo! El último en levantarla toma 1 trago.",
    retos: "¡Todos levantan una mano al cielo! El último en levantarla dice un trabalenguas."
  },
  "8": {
    titulo: "🤝 Compañero",
    tragos: "Elige a un compañero: cada vez que tú tomes, esa persona también toma (hasta que salga otro 8).",
    retos: "Elige a un compañero: deberán hablar con acento extranjero por 2 turnos."
  },
  "9": {
    titulo: "🎤 Rima",
    tragos: "Di una palabra; por turnos dicen una que rime. Quien se trabe o repita toma 1 trago.",
    retos: "Di una palabra; por turnos dicen una que rime. Quien se trabe cumple un reto."
  },
  "10": {
    titulo: "🗂️ Categoría",
    tragos: "Elige una categoría (ej. marcas de autos). Van diciendo una por turno; quien falle toma.",
    retos: "Elige una categoría (ej. comidas). Van diciendo una por turno; quien falle cumple reto."
  },
  J: {
    titulo: "📜 Crea una Regla",
    tragos: "Inventa una regla para toda la partida (ej. prohibido decir 'sí'). Quien la rompa toma.",
    retos: "Inventa una regla para toda la partida (ej. hablar sin mostrar los dientes). Quien falle cumple reto."
  },
  Q: {
    titulo: "❓ Preguntas",
    tragos: "Hazle una pregunta a cualquiera. Si responde normal en vez de responder con otra pregunta, toma.",
    retos: "Hazle una pregunta a cualquiera. Si responde normal en vez de con otra pregunta, cumple reto."
  },
  K: {
    titulo: "👑 ¡El Rey de la Copa!",
    tragos: "Echa un chorrito de tu bebida en la copa central. ¡Quien saque el 4.º Rey se la toma entera!",
    retos: "¡Salió un Rey! Quien saque el 4.º Rey cumple el reto final elegido por toda la mesa."
  }
};

// Referencias al DOM de El Rey de la Copa
const pantallaReyCopa = document.getElementById("pantalla-reycopa");
const btnAbrirReyCopa = document.getElementById("btn-abrir-reycopa");
const btnVolverReyCopa = document.getElementById("btn-volver-reycopa");

const contadorCopa = document.getElementById("contador-copa");
const turnoCopa = document.getElementById("turno-copa");
const contadorReyes = document.getElementById("contador-reyes");

const naipeVisual = document.getElementById("naipe-visual");
const naipeValorTop = document.getElementById("naipe-valor-top");
const naipePaloCentro = document.getElementById("naipe-palo-centro");
const naipeValorBottom = document.getElementById("naipe-valor-bottom");

const tituloReglaCopa = document.getElementById("titulo-regla-copa");
const descReglaCopa = document.getElementById("desc-regla-copa");
const btnSacarCopa = document.getElementById("btn-sacar-copa");

let mazo52 = [];
let reyesSacados = 0;
let indiceTurnoCopa = 0;

function crearYBarajarMazo52() {
  const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const baraja = [];

  for (const palo of PALOS_COPA) {
    for (const valor of valores) {
      baraja.push({
        valor,
        simbolo: palo.simbolo,
        color: palo.color
      });
    }
  }

  for (let i = baraja.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [baraja[i], baraja[j]] = [baraja[j], baraja[i]];
  }

  return baraja;
}

function actualizarTurnoCopa() {
  const lista = (typeof estado !== "undefined" && estado.jugadores.length > 0)
    ? estado.jugadores
    : ["Jugador 1", "Jugador 2"];
  turnoCopa.textContent = lista[indiceTurnoCopa % lista.length];
}

function abrirReyCopa() {
  if (typeof estado !== "undefined" && estado.jugadores.length < 2) {
    estado.jugadores = ["Jugador 1", "Jugador 2"];
    if (typeof renderizarJugadores === "function") renderizarJugadores();
  }

  mazo52 = crearYBarajarMazo52();
  reyesSacados = 0;
  indiceTurnoCopa = 0;

  contadorCopa.textContent = "52 / 52";
  contadorReyes.textContent = "👑 Reyes: 0 / 4";
  actualizarTurnoCopa();

  // Naipe inicial boca arriba de bienvenida
  naipeVisual.className = "naipe-carta negro";
  naipeValorTop.textContent = "K";
  naipePaloCentro.textContent = "👑";
  naipeValorBottom.textContent = "K";

  tituloReglaCopa.textContent = "Baraja lista (52 cartas)";
  descReglaCopa.textContent = "Toca 'Sacar Carta' para revelar tu naipe y su regla.";
  btnSacarCopa.textContent = "🃏 Sacar Carta";

  pantallaInicio.classList.remove("activa");
  pantallaReyCopa.classList.add("activa");
}

function sacarCartaCopa() {
  // Si se acabaron las 52 cartas, reiniciamos baraja y reyes
  if (mazo52.length === 0) {
    mazo52 = crearYBarajarMazo52();
    reyesSacados = 0;
  }

  const carta = mazo52.pop();
  const regla = REGLAS_COPA[carta.valor];
  const sinTragos = typeof estado !== "undefined" && estado.modoTragos === false;

  // Actualizar naipe visual
  naipeVisual.className = `naipe-carta ${carta.color}`;
  naipeValorTop.textContent = `${carta.valor} ${carta.simbolo}`;
  naipePaloCentro.textContent = carta.simbolo;
  naipeValorBottom.textContent = `${carta.valor} ${carta.simbolo}`;

  // Disparar animación del naipe
  naipeVisual.classList.remove("animar-naipe");
  void naipeVisual.offsetWidth;
  naipeVisual.classList.add("animar-naipe");

  // Contar reyes
  if (carta.valor === "K") {
    reyesSacados++;
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
  } else if (navigator.vibrate) {
    navigator.vibrate(40);
  }

  contadorReyes.textContent = `👑 Reyes: ${reyesSacados} / 4`;
  contadorCopa.textContent = `${mazo52.length} / 52`;

  // Mostrar regla
  if (carta.valor === "K" && reyesSacados === 4) {
    tituloReglaCopa.textContent = "👑💥 ¡CUARTO REY! LA COPA ES TUYA";
    descReglaCopa.textContent = sinTragos
      ? "¡Sacaste el último Rey! Cumple el castigo mayor elegido por todo el grupo."
      : "¡Sacaste el 4.º Rey! Te toca tomarte la copa central completa.";
  } else {
    tituloReglaCopa.textContent = `${carta.valor} - ${regla.titulo}`;
    descReglaCopa.textContent = sinTragos ? regla.retos : regla.tragos;
  }

  // Preparar siguiente turno y texto del botón
  indiceTurnoCopa++;
  actualizarTurnoCopa();

  btnSacarCopa.textContent = mazo52.length === 0
    ? "🔄 Barajar de nuevo (52)"
    : "🃏 Sacar Siguiente Carta";
}

// Eventos
btnAbrirReyCopa.addEventListener("click", abrirReyCopa);

btnVolverReyCopa.addEventListener("click", () => {
  pantallaReyCopa.classList.remove("activa");
  pantallaInicio.classList.add("activa");
});

btnSacarCopa.addEventListener("click", sacarCartaCopa);