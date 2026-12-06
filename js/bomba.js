// ==========================================
// LÓGICA DEL MINIJUEGO: LA BOMBA
// ==========================================

const CATEGORIAS_BOMBA = [
  "Marcas de autos",
  "Cosas que haces cuando no tienes plata",
  "Canciones para cantar a todo pulmón",
  "Excusas clásicas para llegar tarde",
  "Comidas rápidas que salvan una resaca",
  "Cosas que encuentras en una mochila o cartera",
  "Películas o series famosas",
  "Palabras que usas cuando algo sale mal",
  "Cosas que dan vergüenza ajena",
  "Sabores de helado o gaseosa",
  "Cosas prohibidas en un examen",
  "Apodos o formas de decirle a un amigo"
];

// Referencias al DOM de La Bomba
const pantallaBomba = document.getElementById("pantalla-bomba");
const btnAbrirBomba = document.getElementById("btn-abrir-bomba");
const btnVolverBomba = document.getElementById("btn-volver-bomba");

const categoriaBomba = document.getElementById("categoria-bomba");
const iconoBomba = document.getElementById("icono-bomba");
const estadoBomba = document.getElementById("estado-bomba");
const instruccionBomba = document.getElementById("instruccion-bomba");
const btnIniciarBomba = document.getElementById("btn-iniciar-bomba");

let temporizadorBomba = null;
let bombaActiva = false;
let categoriasDisponibles = [];

function barajarCategorias() {
  categoriasDisponibles = [...CATEGORIAS_BOMBA];
  for (let i = categoriasDisponibles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [categoriasDisponibles[i], categoriasDisponibles[j]] = [
      categoriasDisponibles[j],
      categoriasDisponibles[i]
    ];
  }
}

function obtenerCategoriaBomba() {
  if (categoriasDisponibles.length === 0) {
    barajarCategorias();
  }
  return categoriasDisponibles.pop();
}

function limpiarTemporizadorBomba() {
  if (temporizadorBomba) {
    clearTimeout(temporizadorBomba);
    temporizadorBomba = null;
  }
  bombaActiva = false;
  iconoBomba.classList.remove("tic-tac");
  iconoBomba.classList.remove("explotada");
}

function abrirBomba() {
  limpiarTemporizadorBomba();
  barajarCategorias();

  categoriaBomba.textContent = "Toca iniciar para ver la categoría";
  iconoBomba.textContent = "💣";
  estadoBomba.textContent = "LISTA";
  instruccionBomba.textContent =
    "Cuando inicie, digan una palabra de la categoría y pasen el celular rápido. ¡El tiempo es secreto!";
  btnIniciarBomba.textContent = "🔥 Encender Bomba";
  btnIniciarBomba.disabled = false;

  pantallaInicio.classList.remove("activa");
  pantallaBomba.classList.add("activa");
}

function iniciarBomba() {
  if (bombaActiva) return;

  limpiarTemporizadorBomba();
  bombaActiva = true;

  const cat = obtenerCategoriaBomba();
  categoriaBomba.textContent = cat;
  iconoBomba.textContent = "💣";
  iconoBomba.classList.add("tic-tac");
  estadoBomba.textContent = "¡CORRIENDO!";
  instruccionBomba.textContent = "Di algo de la categoría y pasa el celular antes de que explote...";
  btnIniciarBomba.textContent = "⏳ Bomba activa...";
  btnIniciarBomba.disabled = true;

  // Duración aleatoria entre 14 y 28 segundos
  const milisegundos = Math.floor(Math.random() * (28000 - 14000 + 1)) + 14000;

  temporizadorBomba = setTimeout(() => {
    explotarBomba();
  }, milisegundos);
}

function explotarBomba() {
  bombaActiva = false;
  iconoBomba.classList.remove("tic-tac");
  iconoBomba.classList.add("explotada");
  iconoBomba.textContent = "💥";
  estadoBomba.textContent = "¡BOOOOM!";

  const sinTragos = typeof estado !== "undefined" && estado.modoTragos === false;
  instruccionBomba.textContent = sinTragos
    ? "¡Te explotó en la mano! Cumple un reto rápido del grupo."
    : "¡Te explotó en la mano! Toma 2 tragos por lento.";

  if (navigator.vibrate) {
    navigator.vibrate([180, 80, 260]);
  }

  btnIniciarBomba.textContent = "🔄 Nueva Ronda";
  btnIniciarBomba.disabled = false;
}

// Eventos
btnAbrirBomba.addEventListener("click", abrirBomba);

btnVolverBomba.addEventListener("click", () => {
  limpiarTemporizadorBomba();
  pantallaBomba.classList.remove("activa");
  pantallaInicio.classList.add("activa");
});

btnIniciarBomba.addEventListener("click", iniciarBomba);