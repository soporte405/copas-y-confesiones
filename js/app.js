// ==========================================
// ESTADO DEL JUEGO
// ==========================================
const estado = {
  jugadores: [],
  indiceJugador: 0,
  modoActual: null,
  mazoActivo: [],
  indiceCarta: 0,
  modoTragos: true
};

const NOMBRES_MODOS = {
  rompehielos: "🧊 Rompehielos",
  previa: "🍻 Previa / Fiesta",
  parejas: "❤️ Parejas / Citas",
  sinfiltro: "🌶️ Sin Filtro",
  yonunca: "🍺 Yo Nunca"
};

const ESTILOS_TIPO = {
  pregunta: {
    clase: "tipo-pregunta",
    etiqueta: "🤔 PREGUNTA"
  },
  reto: {
    clase: "tipo-reto",
    etiqueta: "🔥 RETO"
  },
  votacion: {
    clase: "tipo-votacion",
    etiqueta: "🗳️ VOTACIÓN"
  },
  comodin: {
    clase: "tipo-comodin",
    etiqueta: "🃏 COMODÍN"
  },
  yonunca: {
    clase: "tipo-yonunca",
    etiqueta: "🍺 YO NUNCA"
  }
};

// ==========================================
// REFERENCIAS AL DOM (ELEMENTOS HTML)
// ==========================================
const pantallaInicio = document.getElementById("pantalla-inicio");
const pantallaJuego = document.getElementById("pantalla-juego");

const inputJugador = document.getElementById("input-jugador");
const btnAgregar = document.getElementById("btn-agregar");
const listaJugadores = document.getElementById("lista-jugadores");
const checkTragos = document.getElementById("check-tragos");
const botonesModo = document.querySelectorAll(".btn-modo");

const btnVolver = document.getElementById("btn-volver");
const indicadorMazo = document.getElementById("indicador-mazo");
const contadorCartas = document.getElementById("contador-cartas");
const nombreTurno = document.getElementById("nombre-turno");

const cartaActiva = document.getElementById("carta-activa");
const etiquetaTipo = document.getElementById("etiqueta-tipo");
const textoCarta = document.getElementById("texto-carta");
const penalizacionCarta = document.getElementById("penalizacion-carta");

const btnCambiar = document.getElementById("btn-cambiar");
const btnSiguiente = document.getElementById("btn-siguiente");

// ==========================================
// GESTIÓN DE JUGADORES
// ==========================================
function agregarJugador() {
  const nombre = inputJugador.value.trim();
  if (!nombre) return;

  if (!estado.jugadores.includes(nombre)) {
    estado.jugadores.push(nombre);
    renderizarJugadores();
  }

  inputJugador.value = "";
  inputJugador.focus();
}

function eliminarJugador(indice) {
  estado.jugadores.splice(indice, 1);
  renderizarJugadores();
}

function renderizarJugadores() {
  listaJugadores.innerHTML = "";
  estado.jugadores.forEach((nombre, idx) => {
    const tag = document.createElement("span");
    tag.className = "tag-jugador";
    tag.innerHTML = `${nombre} <span>✕</span>`;
    tag.title = "Toca para quitar";
    tag.addEventListener("click", () => eliminarJugador(idx));
    listaJugadores.appendChild(tag);
  });
}

btnAgregar.addEventListener("click", agregarJugador);
inputJugador.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    agregarJugador();
  }
});

// ==========================================
// BARAJAR Y PREPARAR MAZO
// ==========================================
function barajarArreglo(array) {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function iniciarJuego(modo) {
  const baseMazo = MAZOS[modo];
  if (!baseMazo || baseMazo.length === 0) return;

  if (estado.jugadores.length < 2) {
    estado.jugadores = ["Jugador 1", "Jugador 2"];
    renderizarJugadores();
  }

  estado.modoActual = modo;
  estado.modoTragos = checkTragos.checked;
  estado.mazoActivo = barajarArreglo(baseMazo);
  estado.indiceCarta = 0;
  estado.indiceJugador = 0;

  indicadorMazo.textContent = NOMBRES_MODOS[modo] || modo;
  actualizarBotonCambiar();

  pantallaInicio.classList.remove("activa");
  pantallaJuego.classList.add("activa");

  mostrarCartaActual();
}

function actualizarBotonCambiar() {
  if (estado.modoTragos) {
    btnCambiar.textContent = "🔄 Cambiar (Toma 1)";
  } else {
    btnCambiar.textContent = "🔄 Cambiar carta";
  }
}

function obtenerOtroJugador(jugadorActual) {
  if (estado.jugadores.length <= 1) return "alguien más";
  const candidatos = estado.jugadores.filter((j) => j !== jugadorActual);
  const azar = Math.floor(Math.random() * candidatos.length);
  return candidatos[azar];
}

function formatearTexto(plantilla, jugadorActual) {
  const otroJugador = obtenerOtroJugador(jugadorActual);
  return plantilla
    .replaceAll("{jugador}", jugadorActual)
    .replaceAll("{otro}", otroJugador);
}

function formatearPenalizacion(cantidadTragos) {
  if (estado.modoTragos) {
    const palabra = cantidadTragos === 1 ? "trago" : "tragos";
    return `O cumple / toma ${cantidadTragos} ${palabra} 🍻`;
  }
  return "Sin tragos: cumple un reto o pasa turno 🎯";
}

function mostrarCartaActual() {
  if (estado.indiceCarta >= estado.mazoActivo.length) {
    estado.mazoActivo = barajarArreglo(MAZOS[estado.modoActual]);
    estado.indiceCarta = 0;
  }

  const carta = estado.mazoActivo[estado.indiceCarta];
  const jugadorActual = estado.jugadores[estado.indiceJugador % estado.jugadores.length];
  const estilo = ESTILOS_TIPO[carta.tipo] || ESTILOS_TIPO.pregunta;

  cartaActiva.className = `carta ${estilo.clase}`;
  etiquetaTipo.textContent = estilo.etiqueta;
  textoCarta.textContent = formatearTexto(carta.texto, jugadorActual);
  penalizacionCarta.textContent = formatearPenalizacion(carta.tragos);

  nombreTurno.textContent = jugadorActual;
  contadorCartas.textContent = `${estado.indiceCarta + 1} / ${estado.mazoActivo.length}`;

  cartaActiva.classList.remove("animar-carta");
  void cartaActiva.offsetWidth;
  cartaActiva.classList.add("animar-carta");
}

function avanzarTurno() {
  estado.indiceCarta++;
  estado.indiceJugador++;
  mostrarCartaActual();
}

// ==========================================
// EVENTOS DE NAVEGACIÓN Y JUEGO
// ==========================================
botonesModo.forEach((btn) => {
  btn.addEventListener("click", () => {
    const modo = btn.getAttribute("data-modo");
    iniciarJuego(modo);
  });
});

btnSiguiente.addEventListener("click", avanzarTurno);

btnCambiar.addEventListener("click", () => {
  estado.indiceCarta++;
  mostrarCartaActual();
});

btnVolver.addEventListener("click", () => {
  pantallaJuego.classList.remove("activa");
  pantallaInicio.classList.add("activa");
});

// ==========================================
// CONTADOR GLOBAL DE VISITAS (1 POR PESTAÑA)
// ==========================================
async function actualizarVisitasGlobales() {
  const elVisitas = document.getElementById("visitas-globales");
  if (!elVisitas) return;

  const namespace = "copas-confesiones-blady";
  const key = "visitas";
  const claveSesion = `visita_contada_${namespace}`;
  const yaContoEnEstaPestana = sessionStorage.getItem(claveSesion) === "1";

  const endpoint = yaContoEnEstaPestana
    ? `https://abacus.jasoncameron.dev/get/${namespace}/${key}`
    : `https://abacus.jasoncameron.dev/hit/${namespace}/${key}`;

  try {
    const respuesta = await fetch(endpoint);
    const datos = await respuesta.json();

    if (datos && typeof datos.value === "number") {
      elVisitas.textContent = datos.value.toLocaleString("es-PE");
      if (!yaContoEnEstaPestana) {
        sessionStorage.setItem(claveSesion, "1");
      }
    }
  } catch (error) {
    elVisitas.textContent = "—";
  }
}

actualizarVisitasGlobales();
