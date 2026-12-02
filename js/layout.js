/* =========================================================
   layout.js · Cabecera, menú, pie y navegación compartidos.
   Cada página solo necesita:
     <body data-page="id-de-la-pagina">
     <div id="site-header"></div> ... <div id="site-footer"></div>
   y este script. Así el menú se escribe UNA sola vez.
   ========================================================= */

// Orden de las subpáginas de la Situación de Aprendizaje.
// Se usa para el submenú y para los botones «anterior / siguiente».
const PAGINAS_SDA = [
  { id: "sda-presentacion", url: "sda-presentacion.html", titulo: "Presentación y datos generales" },
  { id: "sda-concrecion",   url: "sda-concrecion.html",   titulo: "Concreción curricular" },
  { id: "sda-secuenciacion",url: "sda-secuenciacion.html",titulo: "Secuenciación (8 sesiones)" },
  { id: "sda-metodologia",  url: "sda-metodologia.html",  titulo: "Metodología y entorno" },
  { id: "sda-planes",       url: "sda-planes.html",       titulo: "Planes, proyectos y ODS" },
  { id: "sda-diversidad",   url: "sda-diversidad.html",   titulo: "Atención a la diversidad" },
  { id: "sda-evaluacion",   url: "sda-evaluacion.html",   titulo: "Evaluación y rúbrica" },
];

// Logotipo: una granada (la fruta) con una onda sonora dentro.
const LOGO_SVG = `
<svg viewBox="0 0 48 48" aria-hidden="true">
  <path d="M19 9l2-5 3 4 3-4 2 5" fill="none" stroke="#c9973f" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="24" cy="27" r="17" fill="#8e1b2e"/>
  <path d="M11 27h4l2-5 3 11 3-15 3 17 3-12 2 4h6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const CHEVRON = `<svg class="chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

function pintarCabecera(paginaActual) {
  const enSda = paginaActual.startsWith("sda-");
  const actual = (id) => (id === paginaActual ? ' aria-current="page"' : "");

  const submenu = PAGINAS_SDA
    .map((p) => `<li><a href="${p.url}"${actual(p.id)}>${p.titulo}</a></li>`)
    .join("");

  document.getElementById("site-header").outerHTML = `
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="site-header">
    <div class="container">
      <a class="logo" href="index.html">${LOGO_SVG}
        <span>Los 12 sonidos de Granada<small>MÚSICA · 1.º ESO</small></span>
      </a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="nav-principal">Menú</button>
      <nav class="nav" id="nav-principal" aria-label="Principal">
        <ul>
          <li><a href="index.html"${actual("inicio")}>Inicio</a></li>
          <li><a href="equipo.html"${actual("equipo")}>Nuestro equipo</a></li>
          <li><a href="contexto.html"${actual("contexto")}>Contexto</a></li>
          <li><a href="programacion.html"${actual("programacion")}>Programación didáctica</a></li>
          <li class="dropdown${enSda ? " activo" : ""}">
            <button aria-expanded="false" aria-haspopup="true">Situación de aprendizaje ${CHEVRON}</button>
            <ul class="submenu">${submenu}</ul>
          </li>
        </ul>
      </nav>
    </div>
  </header>`;
}

function pintarPie() {
  const enlaces = PAGINAS_SDA.slice(0, 4).map((p) => `<li><a href="${p.url}">${p.titulo}</a></li>`).join("");
  const enlaces2 = PAGINAS_SDA.slice(4).map((p) => `<li><a href="${p.url}">${p.titulo}</a></li>`).join("");

  document.getElementById("site-footer").outerHTML = `
  <footer class="site-footer azulejo">
    <div class="container">
      <div>
        <p class="marca-pie">Los 12 sonidos de Granada</p>
        <p>Programación de Música para 1.º de ESO (Andalucía · LOMLOE), elaborada por <a href="equipo.html">estudiantes del Máster de Profesorado de Música de la UGR (Grupo 8)</a> para el <a href="contexto.html">Colegio Juan XXIII Zaidín</a>.<br>
        Situación de aprendizaje de la Unidad 11: <em>Granada suena en el siglo XXI</em>.</p>
        <p>⬇ Descargar la SdA en PDF: <a href="docs/sda-extendida.pdf" download="SdA Granada suena en el siglo XXI - version extendida.pdf">versión extendida</a> · <a href="docs/sda-reducida.pdf" download="SdA Granada suena en el siglo XXI - version reducida.pdf">versión reducida</a></p>
      </div>
      <div><h4>Situación de aprendizaje</h4><ul>${enlaces}</ul></div>
      <div><h4>&nbsp;</h4><ul>${enlaces2}</ul></div>
      <p class="creditos">Ilustraciones propias inspiradas en la Alhambra, el Albaicín y Sierra Nevada.</p>
    </div>
  </footer>`;
}

// Botones «anterior / siguiente» al final de cada subpágina de la SdA.
function pintarNavegacionSda(paginaActual) {
  const hueco = document.getElementById("sda-nav");
  if (!hueco) return;
  const i = PAGINAS_SDA.findIndex((p) => p.id === paginaActual);
  const ant = PAGINAS_SDA[i - 1];
  const sig = PAGINAS_SDA[i + 1];
  hueco.outerHTML = `
  <nav class="sda-nav container" aria-label="Apartados de la situación de aprendizaje">
    ${ant ? `<a href="${ant.url}"><small>← Anterior</small><strong>${ant.titulo}</strong></a>`
          : `<a href="programacion.html"><small>← Volver</small><strong>Los 12 sonidos</strong></a>`}
    ${sig ? `<a class="sig" href="${sig.url}"><small>Siguiente →</small><strong>${sig.titulo}</strong></a>`
          : `<a class="sig" href="index.html"><small>Fin →</small><strong>Volver al inicio</strong></a>`}
  </nav>`;
}

function activarMenus() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav-principal");
  toggle.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    toggle.setAttribute("aria-expanded", abierto);
  });

  const dropdown = document.querySelector(".dropdown");
  const boton = dropdown.querySelector("button");
  boton.addEventListener("click", (e) => {
    e.stopPropagation();
    const abierto = dropdown.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
  });
  // Cerrar el desplegable al pulsar fuera o con Escape
  document.addEventListener("click", () => dropdown.classList.remove("abierto"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { dropdown.classList.remove("abierto"); boton.focus(); }
  });
}

// Animación de aparición al hacer scroll
function activarRevelado() {
  const elementos = document.querySelectorAll(".revelar");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  elementos.forEach((el) => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  const pagina = document.body.dataset.page || "";
  pintarCabecera(pagina);
  pintarPie();
  pintarNavegacionSda(pagina);
  activarMenus();
  activarRevelado();
});
