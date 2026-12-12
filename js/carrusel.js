// Carrusel de imágenes AcaVibe: rota automáticamente cada 5 segundos.
{
  const pista = document.getElementById("pista");
  const slides = pista.querySelectorAll(".slide");
  const puntos = document.querySelectorAll(".carrusel .puntos button");
  const barra = document.querySelector(".carrusel .barra");
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let actual = 0;
  let temporizador = null;

  function ir(n) {
    actual = (n + slides.length) % slides.length;
    pista.scrollTo({ left: pista.clientWidth * actual, behavior: reducido ? "auto" : "smooth" });
    marcar();
    reiniciar();
  }

  function marcar() {
    puntos.forEach((p, i) => p.classList.toggle("activo", i === actual));
    barra.classList.remove("corre");
    void barra.offsetWidth; // reinicia la animación de la barra
    if (!reducido) barra.classList.add("corre");
  }

  function reiniciar() {
    clearInterval(temporizador);
    if (!reducido) temporizador = setInterval(() => ir(actual + 1), 5000);
  }

  document.querySelector(".carrusel .anterior").addEventListener("click", () => ir(actual - 1));
  document.querySelector(".carrusel .siguiente").addEventListener("click", () => ir(actual + 1));
  puntos.forEach((p, i) => p.addEventListener("click", () => ir(i)));
  pista.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); ir(actual + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(actual - 1); }
  });

  // Si el usuario desliza con el dedo, actualiza el punto activo
  let espera;
  pista.addEventListener("scroll", () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const n = Math.round(pista.scrollLeft / pista.clientWidth);
      if (n !== actual) { actual = n; marcar(); reiniciar(); }
    }, 120);
  });

  // Pausa al pasar el mouse
  const carrusel = document.querySelector(".carrusel");
  carrusel.addEventListener("mouseenter", () => { clearInterval(temporizador); barra.classList.remove("corre"); });
  carrusel.addEventListener("mouseleave", () => { marcar(); reiniciar(); });

  window.addEventListener("resize", () => pista.scrollTo({ left: pista.clientWidth * actual }));

  marcar();
  reiniciar();
}
