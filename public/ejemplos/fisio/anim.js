// Fisioterapia Soler: movimiento tranquilo, como una sesión.
// - Al cargar, la foto se abre despacio desde el centro y el texto llega sin prisa.
// - «¿Dónde te duele?»: un botón por zona; el panel cambia con un fundido corto.
// - Recuperación: al bajar, el brazo sube de 60° a 170° y el arco se rellena semana a semana.
// - Primera visita: la línea que une los pasos se dibuja al recorrerlos.
// El selector funciona siempre; lo demás, solo sin «reducir movimiento».
(() => {
  // Selector de zonas (no depende de las animaciones).
  const buttons = [...document.querySelectorAll(".picker [data-zone]")];
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const b of buttons) {
        const on = b === button;
        b.setAttribute("aria-pressed", String(on));
        const panel = document.getElementById(b.dataset.zone);
        panel.hidden = !on;
        if (on && window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          gsap.fromTo(panel.children, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "sine.out", stagger: 0.05 });
        }
      }
    });
  }

  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const ease = "sine.out";

  gsap
    .timeline({ defaults: { ease } })
    .from(".hero figure", { clipPath: "inset(12% 18% 12% 18% round 6px)", duration: 1.6, ease: "sine.inOut" })
    .from(".hero figure img", { scale: 1.08, duration: 2.2 }, 0)
    .from(".hero h1, .hero .lead, .hero .status, .hero .actions", { y: 18, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.2);

  // Tratamientos: entran fila a fila, muy suave.
  gsap.from(".treatments li", {
    y: 16,
    opacity: 0,
    duration: 0.9,
    ease,
    stagger: 0.1,
    scrollTrigger: { trigger: ".treatments", start: "top 80%" },
  });

  // Arco de movilidad del hombro: de 60° (semana 1) a 170° (semana 6).
  const arm = document.querySelector(".gauge .arm");
  const arc = document.querySelector(".gauge .arc");
  const deg = document.querySelector("[data-deg]");
  const week = document.querySelector("[data-week]");
  const state = { a: 60 };
  const draw = () => {
    const a = Math.round(state.a);
    arm.setAttribute("transform", `rotate(${a} 120 120)`);
    arc.setAttribute("stroke-dasharray", `${a} 180`);
    deg.textContent = `${a}°`;
    week.textContent = `Semana ${1 + Math.round(((a - 60) / 110) * 5)}`;
  };
  draw();
  gsap.to(state, {
    a: 170,
    ease: "none",
    onUpdate: draw,
    scrollTrigger: { trigger: ".rom", start: "top 70%", end: "bottom 45%", scrub: 0.8 },
  });

  // Línea entre los pasos de la primera visita.
  const links = gsap.timeline({ scrollTrigger: { trigger: ".steps", start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
  for (const li of document.querySelectorAll(".steps li:not(:last-child)")) links.fromTo(li, { "--p": 0 }, { "--p": 1, ease: "none" });
  gsap.from(".steps li", {
    opacity: 0,
    x: -10,
    duration: 0.8,
    ease,
    stagger: 0.25,
    scrollTrigger: { trigger: ".steps", start: "top 75%" },
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
