/* =========================================================
   galeria.js · Amplía las fotos marcadas con [data-ampliar]
   en un <dialog> nativo (cierra con Esc, botón × o clic fuera).
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const visor = document.getElementById("visor");
  if (!visor) return;
  const img = visor.querySelector("img");
  const pie = visor.querySelector("p");

  document.querySelectorAll("[data-ampliar]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const original = boton.querySelector("img");
      img.src = original.src;
      img.alt = original.alt;
      pie.textContent = boton.closest("figure")?.querySelector("figcaption")?.textContent || "";
      visor.showModal();
    });
  });

  visor.querySelector(".cerrar").addEventListener("click", () => visor.close());
  // Clic en el fondo oscuro (fuera de la imagen) también cierra
  visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
});
