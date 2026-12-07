// Casa Ventura: lo que se puede tocar. Sin JavaScript se ve todo: los cuatro menús, la carta
// entera y el formulario (que entonces no hace nada).
(() => {
  const now = new Date();
  const today = now.getDay(); // 0 = domingo
  const weekdays = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  // ── Menú del día: pestañas, abiertas en el día de hoy (o el martes si hoy no hay menú). ──
  const tabs = [...document.querySelectorAll('.menu-dia [role="tab"]')];
  const panels = [...document.querySelectorAll('.menu-dia [role="tabpanel"]')];
  const select = (tab, focus = false) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    }
    for (const p of panels) p.hidden = p.id !== tab.getAttribute("aria-controls");
    if (focus) tab.focus();
  };
  if (tabs.length) {
    const todayTab = tabs.find((t) => t.dataset.day === String(today));
    if (todayTab) todayTab.insertAdjacentHTML("beforeend", ' <span class="today">hoy</span>');
    const note = document.querySelector("[data-menu-note]");
    if (note && !todayTab) note.textContent = `Hoy, ${weekdays[today]}, no hay menú del día: os enseñamos el del martes.`;
    select(todayTab || tabs[0]);
    for (const t of tabs) t.addEventListener("click", () => select(t));
    document.querySelector('.menu-dia [role="tablist"]').addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(tabs[(to + tabs.length) % tabs.length], true);
    });
  }

  // ── Filtro de alérgenos: se pueden combinar; un plato sale si cumple todos los marcados. ──
  const labels = { sg: "Sin gluten", veg: "Vegetariano", sl: "Sin lactosa" };
  const dishes = [...document.querySelectorAll(".carta li[data-tags]")];
  for (const li of dishes) {
    const tags = li.dataset.tags.split(" ").filter(Boolean);
    if (tags.length) li.insertAdjacentHTML("beforeend", `<span class="tags">${tags.map((t) => labels[t]).join(" · ")}</span>`);
  }
  const buttons = [...document.querySelectorAll(".filters button")];
  const count = document.querySelector(".filter-count");
  const filter = () => {
    const on = buttons.filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.dataset.tag);
    let shown = 0;
    for (const li of dishes) {
      const tags = li.dataset.tags.split(" ");
      li.hidden = !on.every((t) => tags.includes(t));
      if (!li.hidden) shown++;
    }
    // Un grupo sin platos visibles esconde también su título.
    for (const ul of document.querySelectorAll(".carta ul")) {
      const h3 = ul.previousElementSibling;
      if (h3?.tagName === "H3") h3.hidden = ![...ul.children].some((li) => !li.hidden);
    }
    count.textContent = on.length ? `${shown} de ${dishes.length} platos y bebidas: ${on.map((t) => labels[t].toLowerCase()).join(" y ")}.` : "";
  };
  for (const b of buttons) {
    b.addEventListener("click", () => {
      b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
      filter();
    });
  }

  // ── Reserva: las horas salen del horario real de cada día; se confirma en pantalla. ──
  const form = document.querySelector("[data-book]");
  if (!form) return;
  const hours = JSON.parse(document.querySelector("[data-hours]").getAttribute("data-hours"));
  const toMin = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return (h === 0 ? 24 : h) * 60 + m;
  };
  const toHHMM = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = (value) => {
    const [y, m, d] = value.split("-").map(Number);
    return new Date(y, m - 1, d);
  };

  const day = form.elements.dia;
  const hour = form.elements.hora;
  const error = form.querySelector(".err");
  const ok = document.querySelector(".reserva .ok");

  // Primer turno posible: hoy si queda alguno, si no el siguiente día que abra.
  const slotsFor = (date) => {
    const isToday = iso(date) === iso(now);
    const minNow = now.getHours() * 60 + now.getMinutes() + 60; // con una hora de margen
    const out = [];
    for (const [a, b] of hours[date.getDay()] || []) {
      // Última reserva una hora antes del cierre.
      for (let t = toMin(a); t <= toMin(b) - 60; t += 30) if (!isToday || t >= minNow) out.push(toHHMM(t));
    }
    return out;
  };
  const fillHours = () => {
    hour.innerHTML = "";
    if (!day.value) {
      hour.add(new Option("Elige día primero", ""));
      return;
    }
    const slots = slotsFor(parse(day.value));
    if (!slots.length) {
      hour.add(new Option("Ese día no hay mesas", ""));
      return;
    }
    for (const s of slots) hour.add(new Option(s, s));
  };

  day.min = iso(now);
  const first = new Date(now);
  for (let i = 0; i < 8 && !slotsFor(first).length; i++) first.setDate(first.getDate() + 1);
  day.value = iso(first);
  fillHours();
  day.addEventListener("change", fillHours);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let msg = "";
    if (!day.value) msg = "Elige el día.";
    else if (parse(day.value) < parse(iso(now))) msg = "Ese día ya ha pasado.";
    else if (!(hours[parse(day.value).getDay()] || []).length) msg = `Los ${weekdays[parse(day.value).getDay()]} cerramos: elige otro día.`;
    else if (!hour.value) msg = "No quedan horas libres ese día: elige otro.";
    else if (!form.elements.nombre.value.trim()) msg = "Escribe tu nombre para la reserva.";
    error.hidden = !msg;
    error.textContent = msg;
    if (msg) {
      (msg.includes("nombre") ? form.elements.nombre : msg.includes("hora") ? hour : day).focus();
      return;
    }
    const when = parse(day.value).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    const n = Number(form.elements.personas.value);
    ok.innerHTML = `<b>Mesa reservada (de prueba)</b><p>${when}, a las ${hour.value}, ${n} ${n === 1 ? "persona" : "personas"}, a nombre de ${form.elements.nombre.value.trim().replace(/[<>&"]/g, "")}.</p><p>En vuestra web, la reserva os llegaría por WhatsApp o correo y el cliente recibiría la confirmación.</p>`;
    ok.hidden = false;
    ok.focus();
  });
})();
