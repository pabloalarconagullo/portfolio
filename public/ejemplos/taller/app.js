// Taller Vidal: presupuesto que se recalcula y comparador de antes y después.
// Sin JavaScript se ven los precios en la tabla y el comparador queda a la mitad.
(() => {
  const euros = (n) => `${Math.round(n).toLocaleString("es-ES")} €`;

  // ── Presupuesto: suma de servicios × tipo de coche (más mano de obra en coches grandes). ──
  const form = document.querySelector("[data-quote]");
  if (form) {
    const out = form.querySelector("output");
    const update = () => {
      const car = form.querySelector('input[name="coche"]:checked');
      const picked = [...form.querySelectorAll('input[name="servicio"]:checked')];
      const sum = picked.reduce((t, i) => t + Number(i.value), 0) * Number(car.value);
      const carName = car.parentElement.childNodes[1].textContent.trim();
      out.querySelector(".total").textContent = picked.length ? euros(sum) : "0 €";
      out.querySelector("small").textContent = picked.length
        ? `${picked.map((i) => i.dataset.name).join(", ")}. ${carName}. IVA incluido.`
        : "Marca al menos un servicio.";
    };
    form.addEventListener("change", update);
    update();
  }

  // ── Antes y después: el deslizador mueve el corte. Funciona con ratón, dedo y flechas. ──
  for (const input of document.querySelectorAll("[data-ba]")) {
    const box = input.closest(".ba");
    const set = () => {
      box.style.setProperty("--pos", `${input.value}%`);
      input.setAttribute("aria-valuetext", `${input.value} % antes, ${100 - input.value} % después`);
    };
    input.addEventListener("input", set);
    set();
  }
})();
