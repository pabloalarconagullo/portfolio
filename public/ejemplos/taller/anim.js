// Taller Vidal: movimiento de taller, seco y mecánico.
// - Al cargar, el titular sale renglón a renglón, como un rótulo, y la foto entra en bloque.
// - Precios: las cifras giran como un cuentakilómetros hasta su valor.
// - Pre-ITV: cada casilla se marca al pasar por ella.
// - Seguimiento: la línea avanza con el scroll y enciende cada paso al llegar.
// Con «reducir movimiento» todo aparece en su estado final.
(() => {
  const steps = [...document.querySelectorAll(".track li")];
  const light = (n) => steps.forEach((li, i) => li.toggleAttribute("data-on", i < n));

  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    light(steps.length);
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // Entrada.
  gsap
    .timeline({ defaults: { ease: "power4.out" } })
    .from(".hero h1 .line > span", { yPercent: 105, duration: 0.9, stagger: 0.09 })
    .from(".hero figure", { clipPath: "inset(0 0 0 100%)", duration: 1.1, ease: "power3.inOut" }, 0.15)
    .from(".hero .lead, .hero .status, .hero .actions", { y: 14, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.5);

  // Cuentakilómetros: cada cifra es un rodillo 0-9 (dos vueltas) que se para en su número.
  for (const cell of document.querySelectorAll(".services td.price")) {
    const text = cell.textContent.trim();
    cell.textContent = "";
    const label = document.createElement("span");
    label.className = "sr-only";
    label.textContent = text;
    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    const reels = [];
    for (const ch of text) {
      if (!/\d/.test(ch)) {
        visual.append(ch);
        continue;
      }
      const odo = document.createElement("span");
      odo.className = "odo";
      const reel = document.createElement("span");
      reel.className = "reel";
      for (let k = 0; k < 20; k++) {
        const d = document.createElement("span");
        d.textContent = String(k % 10);
        reel.append(d);
      }
      odo.append(reel);
      visual.append(odo);
      reels.push([reel, Number(ch)]);
    }
    cell.append(label, visual);
    reels.forEach(([reel, digit], i) => {
      gsap.fromTo(
        reel,
        { yPercent: 0 },
        {
          yPercent: -((10 + digit) / 20) * 100,
          duration: 1.4 + i * 0.25,
          ease: "power3.out",
          scrollTrigger: { trigger: cell, start: "top 90%" },
        },
      );
    });
  }

  // Pre-ITV: la marca se dibuja al pasar y se borra si vuelves hacia arriba.
  for (const li of document.querySelectorAll(".checks li")) {
    const tick = li.querySelector(".tick");
    const len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(tick, {
      strokeDashoffset: 0,
      duration: 0.45,
      ease: "power2.out",
      scrollTrigger: { trigger: li, start: "top 62%", toggleActions: "play none none reverse" },
    });
  }

  // Seguimiento de la reparación: vertical en móvil, horizontal en escritorio.
  const mm = gsap.matchMedia();
  mm.add({ wide: "(min-width: 56rem)", narrow: "(max-width: 55.99rem)" }, (ctx) => {
    const { wide } = ctx.conditions;
    gsap.fromTo(
      ".track .fill",
      wide ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 },
      {
        [wide ? "scaleX" : "scaleY"]: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".track",
          start: wide ? "top 75%" : "top 70%",
          end: wide ? "bottom 45%" : "bottom 55%",
          scrub: 0.4,
          onUpdate: (self) => light(Math.round(self.progress * (steps.length - 1)) + (self.progress > 0.02 ? 1 : 0)),
        },
      },
    );
  });

  // Antes y después: el corte hace un vaivén una vez al llegar, para que se vea que se arrastra.
  const ba = document.querySelector("[data-ba]");
  if (ba) {
    const pos = { v: 50 };
    const apply = () => {
      ba.value = Math.round(pos.v);
      ba.dispatchEvent(new Event("input"));
    };
    const sweep = gsap
      .timeline({ scrollTrigger: { trigger: ".ba", start: "top 70%", once: true } })
      .to(pos, { v: 22, duration: 0.9, ease: "power2.inOut", onUpdate: apply })
      .to(pos, { v: 50, duration: 0.9, ease: "power2.inOut", onUpdate: apply });
    // Si la persona lo toca, manda ella: el vaivén se para y no le pisa la posición.
    for (const ev of ["pointerdown", "keydown", "focus"]) ba.addEventListener(ev, () => sweep.kill(), { once: true });
  }

  // El motor se acerca un poco al bajar.
  gsap.fromTo(
    ".where figure img",
    { scale: 1.15 },
    { scale: 1, ease: "none", scrollTrigger: { trigger: ".where", start: "top bottom", end: "bottom 60%", scrub: true } },
  );

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
