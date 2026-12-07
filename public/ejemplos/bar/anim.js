// Casa Ventura: movimiento de tasca, sin prisa.
// - Al cargar, la foto de la sala se descubre de arriba abajo y el nombre sube a su sitio.
// - Al bajar, la foto se queda un poco atrás (paralaje), los platos del día se «escriben» en la
//   pizarra, los puntos de la carta se trazan del plato al precio y la paella gira en su plato.
// Con «reducir movimiento» no se anima nada: todo está en su sitio desde el principio.
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const ease = "expo.out";

    // Entrada: una sola secuencia.
    gsap
      .timeline({ defaults: { ease } })
      .from(".hero .photo", { clipPath: "inset(0 0 100% 0)", duration: 1.3 })
      .from(".hero .photo img", { scale: 1.12, duration: 1.8 }, 0)
      .from(".hero h1", { yPercent: 40, opacity: 0, duration: 1.1 }, 0.45)
      .from(".hero .under > *", { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.7);

    // La sala se queda atrás al bajar.
    gsap.to(".hero .photo img", {
      yPercent: 7,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    // Pizarra: cada plato aparece de izquierda a derecha, como escrito con tiza.
    gsap.from("#hoy li", {
      clipPath: "inset(0 100% 0 0)",
      duration: 1.1,
      ease: "power2.inOut",
      stagger: 0.35,
      scrollTrigger: { trigger: "#hoy .slate", start: "top 75%" },
    });

    // Carta: puntos que van del plato al precio, línea a línea.
    for (const dots of document.querySelectorAll(".carta .dots")) {
      gsap.from(dots, {
        scaleX: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: dots.closest("li"), start: "top 88%" },
      });
    }

    // La paella gira mientras se recorre la carta.
    gsap.to(".pan img", {
      rotation: 120,
      ease: "none",
      scrollTrigger: { trigger: ".carta", start: "top 80%", end: "bottom 20%", scrub: 0.6 },
    });

    // Galería: cada foto se descubre de arriba abajo, como una persiana que se sube.
    gsap.from(".gallery figure", {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.1,
      ease: "power3.inOut",
      stagger: 0.12,
      scrollTrigger: { trigger: ".gallery", start: "top 80%" },
    });

    // Agenda: cada fila entra desde la izquierda.
    gsap.from(".agenda li", {
      x: -24,
      opacity: 0,
      duration: 0.8,
      ease,
      stagger: 0.1,
      scrollTrigger: { trigger: ".agenda", start: "top 85%" },
    });

    // Reseñas: llegan una detrás de otra.
    gsap.from(".reviews figure", {
      y: 30,
      opacity: 0,
      duration: 0.9,
      ease,
      stagger: 0.12,
      scrollTrigger: { trigger: ".reviews", start: "top 80%" },
    });
  });

  // Las fuentes y la foto cambian alturas: recalcular las posiciones cuando estén.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
