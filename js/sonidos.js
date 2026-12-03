/* =========================================================
   sonidos.js · Las 12 unidades didácticas («los 12 sonidos»).
   Pinta las tarjetas y asocia a cada unidad su propio audio
   (carpeta /audio). Un único reproductor compartido: al pulsar
   otra unidad, la anterior se detiene.
   ========================================================= */

const UNIDADES = [
  { n: 1,  titulo: "Sonidos secretos «granadinos»",     centro: "Sonido, silencio y paisajes sonoros",                          audio: "audio/unidad-01.mp3" },
  { n: 2,  titulo: "El eco de la Alhambra",             centro: "Cualidades del sonido",                                        audio: "audio/unidad-02.wav" },
  { n: 3,  titulo: "El código musical nazarí",          centro: "Notación musical y primeros elementos del lenguaje musical",  audio: "audio/unidad-03.wav" },
  { n: 4,  titulo: "El latido del Darro",               centro: "Pulso, acento y compás",                                       audio: "audio/unidad-04.mp3" },
  { n: 5,  titulo: "El murmullo de las fuentes",        centro: "Melodías y armonías",                                          audio: "audio/unidad-05.mp3" },
  { n: 6,  titulo: "El canto del Albaicín",             centro: "Expresión vocal e interpretación",                             audio: "audio/unidad-06.wav" },
  { n: 7,  titulo: "OrGranalogía",                      centro: "Organología en Granada",                                       audio: "audio/unidad-07.wav" },
  { n: 8,  titulo: "El Sacromonte",                     centro: "Patrimonio musical (andaluz)",                                 audio: "audio/unidad-08.mp3" },
  { n: 9,  titulo: "Unión musical",                     centro: "Cultura musical en Granada",                                   audio: "audio/unidad-09.wav" },
  { n: 10, titulo: "De los trovadores a Manuel de Falla", centro: "Recorrido histórico musical",                                audio: "audio/unidad-10.mp3" },
  { n: 11, titulo: "Granada suena en el siglo XXI",     centro: "Música urbana actual",                                         audio: "audio/unidad-11.mp3", sda: "sda-presentacion.html" },
  { n: 12, titulo: "Pintando Granada",                  centro: "Componer e interpretar una creación musical",                 audio: "audio/unidad-12.wav" },
];

/* ---------- Reproductor compartido ---------- */
// preload="none": no se descarga nada hasta que alguien pulsa «Escuchar»
// (algunos audios pesan decenas de MB).
const reproductor = new Audio();
reproductor.preload = "none";
let tarjetaActual = null;

function formatoTiempo(seg) {
  if (!isFinite(seg)) return "0:00";
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function marcarTarjeta(tarjeta, estado) {
  // estado: "sonando" | "pausa" | null
  tarjeta.classList.toggle("sonando", estado === "sonando");
  const boton = tarjeta.querySelector("button.btn-sonar");
  boton.textContent = estado === "sonando" ? "❚❚ Pausa" : "▶ Escuchar";
  boton.setAttribute("aria-pressed", estado === "sonando");
  tarjeta.querySelector(".progreso").hidden = estado === null;
}

function alternarAudio(tarjeta) {
  const unidad = UNIDADES[Number(tarjeta.dataset.n) - 1];

  // Misma tarjeta: pausa / continúa
  if (tarjeta === tarjetaActual) {
    if (reproductor.paused) reproductor.play(); else reproductor.pause();
    return;
  }

  // Otra tarjeta: detener la anterior y cargar el nuevo audio
  if (tarjetaActual) marcarTarjeta(tarjetaActual, null);
  tarjetaActual = tarjeta;
  reproductor.src = unidad.audio;
  tarjeta.querySelector(".tiempo").textContent = "Cargando…";
  reproductor.play().catch(() => {
    tarjeta.querySelector(".tiempo").textContent = "No se pudo reproducir";
  });
}

reproductor.addEventListener("play",  () => tarjetaActual && marcarTarjeta(tarjetaActual, "sonando"));
reproductor.addEventListener("pause", () => tarjetaActual && marcarTarjeta(tarjetaActual, "pausa"));
reproductor.addEventListener("ended", () => { if (tarjetaActual) marcarTarjeta(tarjetaActual, null); tarjetaActual = null; });
reproductor.addEventListener("timeupdate", () => {
  if (!tarjetaActual) return;
  const { currentTime: t, duration: d } = reproductor;
  tarjetaActual.querySelector(".barra-audio span").style.width = d ? `${(t / d) * 100}%` : "0";
  tarjetaActual.querySelector(".tiempo").textContent = `${formatoTiempo(t)} / ${formatoTiempo(d)}`;
});

/* ---------- Pintar tarjetas ---------- */
function pintarSonidos() {
  const contenedor = document.getElementById("sonidos");
  contenedor.innerHTML = UNIDADES.map((u) => `
    <article class="sonido${u.sda ? " actual" : ""}" data-n="${u.n}">
      ${u.sda ? '<span class="badge">Situación de aprendizaje</span>' : ""}
      <div class="num">${u.n}</div>
      <span class="nota">Unidad didáctica ${u.n}</span>
      <h3>${u.titulo}</h3>
      <p class="centro">${u.centro}</p>
      <div class="progreso" hidden>
        <div class="barra-audio" aria-label="Posición del audio. Pulsa para saltar"><span></span></div>
        <small class="tiempo"></small>
      </div>
      <div class="acciones">
        <button class="btn-sonar" type="button" aria-pressed="false" aria-label="Escuchar el audio de la unidad ${u.n}">▶ Escuchar</button>
        ${u.sda ? `<a class="btn-sonar" href="${u.sda}">Ver SdA →</a>` : ""}
      </div>
    </article>`).join("");

  contenedor.addEventListener("click", (e) => {
    const tarjeta = e.target.closest(".sonido");
    if (!tarjeta) return;

    if (e.target.closest("button.btn-sonar")) {
      alternarAudio(tarjeta);
      return;
    }
    // Clic en la barra de progreso: saltar a ese punto
    const barra = e.target.closest(".barra-audio");
    if (barra && tarjeta === tarjetaActual && reproductor.duration) {
      const r = barra.getBoundingClientRect();
      reproductor.currentTime = ((e.clientX - r.left) / r.width) * reproductor.duration;
    }
  });
}

document.addEventListener("DOMContentLoaded", pintarSonidos);
