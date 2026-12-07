// Estudio Alba: movimiento editorial, preciso como un corte.
// - Al cargar, una línea fina cruza la foto y la foto se abre desde ella hacia arriba y abajo.
// - Al bajar, la franja de palabras se desliza en horizontal (sin secuestrar el scroll).
// - La foto del estudio se descubre de arriba abajo, como una cortina, y se asienta.
// Con «reducir movimiento» todo está quieto y visible.
(() => {
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap
    .timeline({ defaults: { ease: "power3.inOut" } })
    .from(".hero h1", { opacity: 0, y: 24, duration: 1.1, ease: "power3.out" }, 0)
    .to(".hero .blade", { scaleX: 1, duration: 0.7 }, 0.1)
    .from(".hero .cut", { clipPath: "inset(50% 0 50% 0)", duration: 1.2 }, 0.75)
    .to(".hero .blade", { opacity: 0, duration: 0.3 }, 0.85)
    .from(".hero .cut img", { scale: 1.1, duration: 1.8, ease: "power2.out" }, 0.75)
    .from(".hero .lead, .hero .status, .hero .actions", { opacity: 0, y: 12, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0.5);

  // Franja: se desplaza hacia la izquierda mientras cruza la pantalla.
  gsap.fromTo(
    ".band p",
    { xPercent: 0 },
    { xPercent: -28, ease: "none", scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: 0.5 } },
  );

  // Servicios: cada columna entra con su filete.
  gsap.from(".menu ul", {
    clipPath: "inset(0 100% 0 0)",
    duration: 1,
    ease: "power3.inOut",
    stagger: 0.12,
    scrollTrigger: { trigger: ".menu", start: "top 80%" },
  });

  // El estudio: cortina de arriba abajo y la foto se asienta.
  gsap.from(".split figure", {
    clipPath: "inset(0 0 100% 0)",
    duration: 1.3,
    ease: "power3.inOut",
    scrollTrigger: { trigger: ".split", start: "top 75%" },
  });
  gsap.fromTo(
    ".split img",
    { scale: 1.18 },
    { scale: 1, ease: "none", scrollTrigger: { trigger: ".split", start: "top bottom", end: "bottom 40%", scrub: true } },
  );

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
