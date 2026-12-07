// Webs de ejemplo: los botones de llamar, WhatsApp y reservar no llevan a ningún sitio real.
// Al pulsarlos se explica qué harían en la web del negocio, en un aviso que se anuncia a los
// lectores de pantalla (role="status").
(() => {
  const toast = document.createElement("div");
  toast.className = "demo-toast";
  toast.setAttribute("role", "status");
  document.body.append(toast);

  let timer = 0;
  document.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-demo]") : null;
    if (!button) return;
    toast.textContent = button.getAttribute("data-demo");
    toast.setAttribute("data-open", "");
    clearTimeout(timer);
    timer = setTimeout(() => toast.removeAttribute("data-open"), 3200);
  });

  // «Abierto ahora» a partir del horario: data-hours='{"1":[["12:00","16:00"]],…}' (0 = domingo).
  // Sin JavaScript se queda el texto escrito en el HTML, que remite al horario completo.
  const days = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const minutes = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  };
  for (const el of document.querySelectorAll("[data-hours]")) {
    const hours = JSON.parse(el.getAttribute("data-hours"));
    const now = new Date();
    const today = now.getDay();
    const t = now.getHours() * 60 + now.getMinutes();
    const open = (hours[today] || []).find(([a, b]) => t >= minutes(a) && t < minutes(b));
    if (open) {
      el.textContent = `Abierto ahora · cierra a las ${open[1]}`;
      el.setAttribute("data-state", "open");
      continue;
    }
    let next = null;
    for (let d = 0; d < 7 && !next; d++) {
      const day = (today + d) % 7;
      const slot = (hours[day] || []).find(([a]) => d > 0 || minutes(a) > t);
      if (slot) next = { d, day, at: slot[0] };
    }
    el.setAttribute("data-state", "closed");
    el.textContent = !next
      ? "Cerrado"
      : next.d === 0
        ? `Cerrado · abre hoy a las ${next.at}`
        : next.d === 1
          ? `Cerrado · abre mañana a las ${next.at}`
          : `Cerrado · abre el ${days[next.day]} a las ${next.at}`;
  }

  // Fila de hoy en la tabla de horario: <tr data-days="2 3 4"> (0 = domingo).
  const today = String(new Date().getDay());
  for (const row of document.querySelectorAll("tr[data-days]")) {
    if (row.getAttribute("data-days").split(" ").includes(today)) row.setAttribute("data-today", "");
  }

  // Fecha de hoy escrita a mano en la pizarra: «Domingo, 7 de diciembre».
  for (const el of document.querySelectorAll("[data-today-date]")) {
    const text = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    el.textContent = text.charAt(0).toUpperCase() + text.slice(1);
  }
})();
