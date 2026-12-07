// Fisioterapia Soler: ejercicios por zona y reserva en un calendario semanal.
// Sin JavaScript se ven todos los ejercicios y el calendario remite al teléfono.
(() => {
  // ── Ejercicios: un botón por zona; solo se ve la lista elegida. ──
  const exButtons = [...document.querySelectorAll("[data-ex]")];
  const showEx = (btn) => {
    for (const b of exButtons) {
      const on = b === btn;
      b.setAttribute("aria-pressed", String(on));
      document.getElementById(b.dataset.ex).hidden = !on;
    }
  };
  for (const b of exButtons) b.addEventListener("click", () => showEx(b));
  if (exButtons.length) showEx(exButtons[0]);

  // ── Calendario: huecos de una hora dentro del horario; algunos ya están ocupados. ──
  const form = document.querySelector("[data-cal]");
  if (!form) return;
  const hours = JSON.parse(document.querySelector("[data-hours]").getAttribute("data-hours"));
  const grid = form.querySelector("[data-cal-grid]");
  const title = form.querySelector("[data-cal-title]");
  const prev = form.querySelector("[data-cal-prev]");
  const next = form.querySelector("[data-cal-next]");
  const msg = form.querySelector(".book-msg");
  const now = new Date();
  const toMin = (hhmm) => hhmm.split(":").map(Number).reduce((h, m) => h * 60 + m);
  const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  // Ocupado o libre, siempre igual para el mismo día y hora (no cambia al recargar).
  const busy = (key) => [...key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 10 < 4;

  // Lunes de la semana que toca: la actual, o la siguiente si ya es fin de semana.
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dow = monday.getDay();
  monday.setDate(monday.getDate() + (dow === 0 ? 1 : dow === 6 ? 2 : 1 - dow));
  let week = 0;
  const maxWeek = 3;

  const render = () => {
    const start = new Date(monday);
    start.setDate(start.getDate() + week * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 4);
    const fmt = (d) => d.toLocaleDateString("es-ES", { day: "numeric", month: "long" });
    title.textContent = `Semana del ${fmt(start)} al ${fmt(end)}`;
    prev.disabled = week === 0;
    next.disabled = week === maxWeek;
    grid.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const day = new Date(start);
      day.setDate(day.getDate() + i);
      const fs = document.createElement("fieldset");
      const name = day.toLocaleDateString("es-ES", { weekday: "long" });
      fs.innerHTML = `<legend>${name.charAt(0).toUpperCase() + name.slice(1)}<span>${fmt(day)}</span></legend><div class="slots"></div>`;
      const slots = fs.querySelector(".slots");
      const isToday = iso(day) === iso(now);
      for (const [a, b] of hours[day.getDay()] || []) {
        for (let t = toMin(a); t + 60 <= toMin(b); t += 60) {
          const key = `${iso(day)}T${hhmm(t)}`;
          const past = day < new Date(now.getFullYear(), now.getMonth(), now.getDate()) || (isToday && t <= now.getHours() * 60 + now.getMinutes());
          const taken = past || busy(key);
          const label = document.createElement("label");
          label.innerHTML = `<input type="radio" name="hueco" value="${key}"${taken ? " disabled" : ""}><span>${hhmm(t)}<span class="sr-only">${taken ? ", ocupado" : ", libre"}</span></span>`;
          slots.append(label);
        }
      }
      if (!slots.children.length) slots.innerHTML = '<p class="none">Cerrado</p>';
      grid.append(fs);
    }
  };
  prev.addEventListener("click", () => {
    week = Math.max(0, week - 1);
    render();
  });
  next.addEventListener("click", () => {
    week = Math.min(maxWeek, week + 1);
    render();
  });
  render();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const picked = form.querySelector('input[name="hueco"]:checked');
    msg.hidden = false;
    if (!picked) {
      msg.className = "book-msg err";
      msg.innerHTML = "<b>Elige primero un hueco libre en el calendario.</b>";
      grid.querySelector("input:not(:disabled)")?.focus();
      return;
    }
    const [d, t] = picked.value.split("T");
    const [y, m, dd] = d.split("-").map(Number);
    const when = new Date(y, m - 1, dd).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    msg.className = "book-msg";
    msg.innerHTML = `<b>Cita reservada (de prueba): ${when}, a las ${t}.</b><p>${form.elements.tratamiento.value}. En vuestra web, la cita entraría en vuestra agenda y el paciente recibiría un recordatorio el día antes.</p>`;
    picked.disabled = true;
    picked.checked = false;
    msg.focus();
  });
})();
