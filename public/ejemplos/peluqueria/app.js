// Estudio Alba: antes y después, reserva en tres pasos y tarjeta regalo con vista previa.
(() => {
  const euros = (n) => `${n.toLocaleString("es-ES")} €`;
  const dur = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

  // ── Antes y después. ──
  for (const input of document.querySelectorAll("[data-ba]")) {
    const box = input.closest(".ba");
    const set = () => {
      box.style.setProperty("--pos", `${input.value}%`);
      input.setAttribute("aria-valuetext", `${input.value} % antes, ${100 - input.value} % después`);
    };
    input.addEventListener("input", set);
    set();
  }

  // ── Tarjeta regalo: la vista previa cambia con el importe y el nombre. ──
  const gift = document.querySelector("[data-gift]");
  if (gift) {
    const amountOut = document.querySelector("[data-gift-amount]");
    const toOut = document.querySelector("[data-gift-to]");
    const amounts = [...gift.querySelectorAll("[data-amount]")];
    for (const b of amounts) {
      b.addEventListener("click", () => {
        for (const x of amounts) x.setAttribute("aria-pressed", String(x === b));
        amountOut.textContent = euros(Number(b.dataset.amount));
      });
    }
    gift.elements.para.addEventListener("input", (e) => {
      const name = e.target.value.trim();
      toOut.textContent = name ? `Para ${name}` : "Tarjeta regalo";
    });
  }

  // ── Reserva en tres pasos. ──
  const form = document.querySelector("[data-book]");
  if (!form) return;
  const hours = JSON.parse(document.querySelector("[data-hours]").getAttribute("data-hours"));
  const step2 = form.querySelector('[data-step="2"]');
  const step3 = form.querySelector('[data-step="3"]');
  const daysBox = form.querySelector("[data-days]");
  const timesBox = form.querySelector("[data-times]");
  const sum = (k) => form.querySelector(`[data-sum="${k}"]`);
  const msg = form.querySelector(".msg");
  const now = new Date();
  const toMin = (s) => s.split(":").map(Number).reduce((h, m) => h * 60 + m);
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const key = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const busy = (k) => [...k].reduce((h, c) => (h * 33 + c.charCodeAt(0)) >>> 0, 5) % 10 < 3;
  let day = null;
  let time = null;

  const picked = () => [...form.querySelectorAll('input[name="servicio"]:checked')];
  const minutes = () => picked().reduce((t, i) => t + Number(i.dataset.min), 0);
  const stylist = () => form.querySelector('input[name="estilista"]:checked');

  // Los próximos 10 días que abre el estudio.
  const openDays = [];
  for (let i = 0, d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); openDays.length < 10 && i < 30; i++) {
    if ((hours[d.getDay()] || []).length) openDays.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }

  const renderDays = () => {
    daysBox.innerHTML = "";
    for (const d of openDays) {
      const b = document.createElement("button");
      b.type = "button";
      const wd = d.toLocaleDateString("es-ES", { weekday: "short" }).replace(".", "");
      b.innerHTML = `${wd.charAt(0).toUpperCase() + wd.slice(1)} ${d.getDate()}<small>${d.toLocaleDateString("es-ES", { month: "short" }).replace(".", "")}</small>`;
      b.setAttribute("aria-label", d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }));
      b.setAttribute("aria-pressed", String(Boolean(day) && key(day) === key(d)));
      b.addEventListener("click", () => {
        day = d;
        time = null;
        renderDays();
        renderTimes();
        update();
      });
      daysBox.append(b);
    }
  };

  const renderTimes = () => {
    timesBox.innerHTML = "";
    if (!day) {
      timesBox.innerHTML = "<p>Elige un día para ver las horas libres.</p>";
      return;
    }
    const need = minutes();
    const isToday = key(day) === key(now);
    let n = 0;
    for (const [a, b] of hours[day.getDay()] || []) {
      for (let t = toMin(a); t + need <= toMin(b); t += 30) {
        if (isToday && t <= now.getHours() * 60 + now.getMinutes() + 30) continue;
        if (busy(`${key(day)} ${t} ${stylist().value}`)) continue;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = hhmm(t);
        btn.setAttribute("aria-pressed", String(time === t));
        btn.addEventListener("click", () => {
          time = t;
          renderTimes();
          update();
        });
        timesBox.append(btn);
        n++;
      }
    }
    if (!n) timesBox.innerHTML = "<p>Ese día no queda hueco para todo lo que has elegido. Prueba otro día.</p>";
  };

  // Solo se pueden elegir estilistas que hagan todo lo marcado.
  const filterStylists = () => {
    const kinds = picked().map((i) => i.dataset.kind);
    for (const r of form.querySelectorAll('input[name="estilista"]')) {
      const can = kinds.every((k) => r.dataset.kinds.split(" ").includes(k));
      r.disabled = !can;
      if (!can && r.checked) form.querySelector('input[name="estilista"]').checked = true;
    }
  };

  const update = () => {
    const list = picked();
    const has = list.length > 0;
    step2.disabled = !has;
    step3.disabled = !has;
    const m = minutes();
    sum("servicios").textContent = has ? list.map((i) => i.value).join(", ") : "Elige al menos uno";
    sum("estilista").textContent = has ? stylist().value : "—";
    sum("duracion").textContent = has ? dur(m) : "—";
    sum("total").textContent = euros(list.reduce((t, i) => t + Number(i.dataset.price), 0));
    sum("cuando").textContent = day && time !== null ? `${day.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}, ${hhmm(time)}–${hhmm(time + m)}` : "—";
    msg.textContent = "";
    msg.className = "msg";
  };

  form.addEventListener("change", (e) => {
    if (e.target.name === "servicio") filterStylists();
    time = null; // cambia la duración o la persona: la hora elegida puede no valer
    renderTimes();
    update();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const problem = !picked().length ? "Elige al menos un servicio." : !day ? "Elige el día." : time === null ? "Elige la hora." : "";
    if (problem) {
      msg.className = "msg err";
      msg.textContent = problem;
      msg.focus();
      return;
    }
    msg.className = "msg";
    msg.textContent = "Cita reservada (de prueba). En vuestra web, entraría en vuestra agenda y la clienta recibiría un recordatorio el día antes.";
    msg.focus();
  });

  renderDays();
  renderTimes();
  update();
})();
