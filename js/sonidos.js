/* =========================================================
   sonidos.js · Las 12 unidades didácticas («los 12 sonidos»).
   Pinta las tarjetas y hace que cada unidad «suene» con una nota.
   Idea: 12 unidades = 12 semitonos de la escala cromática.
   ========================================================= */

const UNIDADES = [
  { n: 1,  titulo: "Sonidos secretos «granadinos»",     centro: "Sonido, silencio y paisajes sonoros" },
  { n: 2,  titulo: "El eco de la Alhambra",             centro: "Cualidades del sonido" },
  { n: 3,  titulo: "El código musical nazarí",          centro: "Notación musical y primeros elementos del lenguaje musical" },
  { n: 4,  titulo: "El latido del Darro",               centro: "Pulso, acento y compás" },
  { n: 5,  titulo: "El murmullo de las fuentes",        centro: "Melodías y armonías" },
  { n: 6,  titulo: "El canto del Albaicín",             centro: "Expresión vocal e interpretación" },
  { n: 7,  titulo: "OrGranalogía",                      centro: "Organología en Granada" },
  { n: 8,  titulo: "El Sacromonte",                     centro: "Patrimonio musical (andaluz)" },
  { n: 9,  titulo: "Unión musical",                     centro: "Cultura musical en Granada" },
  { n: 10, titulo: "De los trovadores a Manuel de Falla", centro: "Recorrido histórico musical" },
  { n: 11, titulo: "Granada suena en el siglo XXI",     centro: "Música urbana actual", sda: "sda-presentacion.html" },
  { n: 12, titulo: "Pintando Granada",                  centro: "Componer e interpretar una creación musical" },
];

/**
 * Devuelve la frecuencia (en Hz) de la nota que «suena» en cada unidad.
 *
 * @param {number} numero  Número de la unidad, del 1 al 12.
 * @returns {number}       Frecuencia en hercios (Hz).
 *
 * TODO (te toca a ti): ahora todas las unidades suenan igual (La 440 Hz).
 * Pistas:
 *  - En la afinación temperada, subir 1 semitono multiplica la frecuencia por 2^(1/12).
 *  - La4 = 440 Hz; Do4 (Do central) ≈ 261.63 Hz.
 *  - Decide en qué nota empieza la unidad 1 y si recorres la escala cromática
 *    (12 semitonos seguidos) o prefieres otra escala (p. ej. una frigia,
 *    muy flamenca, aunque tiene 7 notas y tendrías que pasar a la octava siguiente).
 *  - En JavaScript: Math.pow(2, x) o 2 ** x.
 */
function frecuenciaDeUnidad(numero) {
  return 440;
}

/* ---------- Audio (Web Audio API) ---------- */
let ctxAudio = null;

// Una nota corta tipo «pulsada» (como una guitarra o unas placas)
function sonarNota(frecuencia, inicio = 0, duracion = 0.9) {
  // El navegador solo permite crear audio tras un clic del usuario
  ctxAudio ??= new (window.AudioContext || window.webkitAudioContext)();
  const t = ctxAudio.currentTime + inicio;

  const osc = ctxAudio.createOscillator();
  const armonico = ctxAudio.createOscillator();
  const volumen = ctxAudio.createGain();

  osc.type = "triangle";
  armonico.type = "sine";
  osc.frequency.value = frecuencia;
  armonico.frequency.value = frecuencia * 2; // octava superior, da brillo

  // Envolvente: ataque rápido y caída exponencial
  volumen.gain.setValueAtTime(0.0001, t);
  volumen.gain.exponentialRampToValueAtTime(0.35, t + 0.015);
  volumen.gain.exponentialRampToValueAtTime(0.0001, t + duracion);

  osc.connect(volumen);
  armonico.connect(volumen);
  volumen.connect(ctxAudio.destination);
  osc.start(t); armonico.start(t);
  osc.stop(t + duracion); armonico.stop(t + duracion);
}

function iluminar(tarjeta, retrasoSeg) {
  setTimeout(() => {
    tarjeta.classList.add("sonando");
    setTimeout(() => tarjeta.classList.remove("sonando"), 450);
  }, retrasoSeg * 1000);
}

/* ---------- Pintar tarjetas ---------- */
function pintarSonidos() {
  const contenedor = document.getElementById("sonidos");
  contenedor.innerHTML = UNIDADES.map((u) => `
    <article class="sonido${u.sda ? " actual" : ""}" data-n="${u.n}">
      ${u.sda ? '<span class="badge">Situación de aprendizaje</span>' : ""}
      <div class="num">${u.n}</div>
      <span class="nota">${Math.round(frecuenciaDeUnidad(u.n))} Hz</span>
      <h3>${u.titulo}</h3>
      <p class="centro">${u.centro}</p>
      <div class="acciones">
        <button class="btn-sonar" type="button" aria-label="Escuchar el sonido de la unidad ${u.n}">▶ Escuchar</button>
        ${u.sda ? `<a class="btn-sonar" href="${u.sda}">Ver SdA →</a>` : ""}
      </div>
    </article>`).join("");

  contenedor.addEventListener("click", (e) => {
    const boton = e.target.closest("button.btn-sonar");
    if (!boton) return;
    const tarjeta = boton.closest(".sonido");
    sonarNota(frecuenciaDeUnidad(Number(tarjeta.dataset.n)));
    iluminar(tarjeta, 0);
  });

  // Botón «tocar los 12 seguidos»
  document.getElementById("tocar-todos")?.addEventListener("click", () => {
    const tarjetas = contenedor.querySelectorAll(".sonido");
    UNIDADES.forEach((u, i) => {
      sonarNota(frecuenciaDeUnidad(u.n), i * 0.28, 0.6);
      iluminar(tarjetas[i], i * 0.28);
    });
  });
}

document.addEventListener("DOMContentLoaded", pintarSonidos);
