// ==========================================
// BASE DE DATOS DE CARTAS POR MODO
// Tipos válidos: "pregunta", "reto", "votacion", "comodin"
// ==========================================

const MAZOS = {
  rompehielos: [
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿cuál fue tu primera impresión de las personas que están aquí hoy?",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, si pudieras teletransportarte ahora mismo a cualquier lugar, ¿a dónde irías y por qué?",
      tragos: 1
    },
    {
      tipo: "reto",
      texto: "{jugador}, muestra la última foto o meme que guardaste en tu celular.",
      tragos: 2
    },
    {
      tipo: "votacion",
      texto: "¿Quién de este grupo sobreviviría menos en una isla desierta? El más votado responde o cumple.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿cuál es una opinión impopular o algo que a casi todos les gusta pero a ti no?",
      tragos: 1
    },
    {
      tipo: "comodin",
      texto: "¡Comodín! {jugador}, elige a quien quieras para que responda la próxima pregunta en tu lugar.",
      tragos: 1
    },
    {
      tipo: "reto",
      texto: "{jugador}, haz tu mejor imitación de un emoji o de alguien del grupo durante 5 segundos.",
      tragos: 1
    },
    {
      tipo: "votacion",
      texto: "¿Quién de aquí se duerme más rápido en cualquier lugar? El elegido responde.",
      tragos: 1 }  
  ],

  previa: [
    {
      tipo: "reto",
      texto: "{jugador}, haz un brindis improvisado con el grupo o cumple la penalización.",
      tragos: 1
    },
    {
      tipo: "votacion",
      texto: "A la cuenta de 3, señalen a quien creen que aguanta menos tomando. El más señalado toma.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿cuál es la anécdota más vergonzosa que te ha pasado en una reunión o fiesta?",
      tragos: 2
    },
    {
      tipo: "comodin",
      texto: "¡Todos a la vez! Quienes hayan llegado tarde alguna vez o hayan cancelado planes a última hora, toman.",
      tragos: 2
    },
    {
      tipo: "reto",
      texto: "{jugador}, deja que {otro} elija una canción para poner ahorita mismo o toma la penalización.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿a quién de aquí llamarías a las 3 de la mañana si te quedas sin batería o sin plata?",
      tragos: 1
    }
  ],

  parejas: [
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿cuál fue el momento exacto en el que sentiste más conexión o química?",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿qué es algo pequeño que hace {otro} que te encanta, aunque quizá no lo note?",
      tragos: 1
    },
    {
      tipo: "reto",
      texto: "{jugador}, dale un abrazo de 15 segundos sin soltarte a {otro} (o cumple la penalización).",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, si tuviéramos un fin de semana libre sin pendientes ni celular, ¿qué plan armarías?",
      tragos: 1
    },
    {
      tipo: "reto",
      texto: "{jugador}, dile a {otro} un cumplido sincero mirándole a los ojos sin reírte.",
      tragos: 2
    },
    {
      tipo: "comodin",
      texto: "¡Turno doble! {jugador} y {otro} responden juntos: ¿cuál es su mejor recuerdo juntos hasta ahora?",
      tragos: 1
    }
  ],

  sinfiltro: [
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿cuál es una mentira piadosa que dijiste esta semana?",
      tragos: 2
    },
    {
      tipo: "votacion",
      texto: "¿Quién de aquí es más probable que mande un mensaje arrepentido después de tomar? El elegido responde.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, ¿qué es algo que nunca has contado aquí por miedo a que te juzguen?",
      tragos: 3
    },
    {
      tipo: "reto",
      texto: "{jugador}, lee en voz alta tu última búsqueda o el último mensaje que enviaste.",
      tragos: 3
    },
    {
      tipo: "comodin",
      texto: "¡Sin escapatoria! {jugador}, no puedes usar el botón de cambiar en esta carta: confiesa tu mayor debilidad.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "{jugador}, si tuvieras que decir un defecto de {otro} con buena onda, ¿cuál sería?",
      tragos: 2
    }
  ],

  yonunca: [
    {
      tipo: "pregunta",
      texto: "Yo nunca he fingido que entiendo algo en clase o en una reunión para no quedar mal.",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he revisado el celular de otra persona sin permiso.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he dicho 'ya estoy saliendo' cuando todavía ni me había bañado o cambiado.",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he mandado un mensaje al chat equivocado.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he cancelado un plan inventando una excusa porque prefería quedarme en casa.",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he stalkeado a alguien por más de 15 minutos en redes sociales.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he comido algo que se cayó al suelo aplicando la regla de los 5 segundos.",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he fingido estar dormido para evitar hablar o que me pidan un favor.",
      tragos: 1
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he prometido 'no tomar nada hoy' y terminé tomando más de lo planeado.",
      tragos: 2
    },
    {
      tipo: "pregunta",
      texto: "Yo nunca he tenido un crush con alguien que estaba aquí o en mi grupo cercano.",
      tragos: 3
    }
  ]
  
};