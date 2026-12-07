import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const demos = ["bar", "taller", "fisio", "peluqueria"];

test.describe("webs de ejemplo por sector", () => {
  for (const slug of demos) {
    test(`${slug}: es un ejemplo marcado, sin indexar y sin contactos reales`, async ({ page }) => {
      const res = await page.goto(`/ejemplos/${slug}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator(".demo-banner")).toContainText("negocio ficticio");
      await expect(page.locator(".demo-banner a")).toHaveAttribute("href", "/negocios");
      // Ningún enlace llama, escribe o abre WhatsApp: los botones solo explican qué harían.
      await expect(page.locator('a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me"]')).toHaveCount(0);
    });
  }

  test("los botones explican qué harían y el horario dice si está abierto", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-04T13:00:00")); // viernes, 13:00
    await page.goto("/ejemplos/bar");
    await expect(page.locator("[data-hours]")).toHaveText("Abierto ahora · cierra a las 16:00");
    await page.getByRole("button", { name: "Llamar" }).first().click();
    await expect(page.getByRole("status")).toContainText("llamaría");

    await page.clock.setFixedTime(new Date("2026-12-07T10:00:00")); // lunes, cierra
    await page.goto("/ejemplos/bar");
    await expect(page.locator("[data-hours]")).toHaveText("Cerrado · abre mañana a las 12:30");
  });

  test("las animaciones de scroll no dan errores y todo acaba visible", async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(String(e)));
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    for (const slug of demos) {
      await page.goto(`/ejemplos/${slug}`, { waitUntil: "networkidle" });
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= height; y += 400) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(1500);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(2000);
      const hidden = await page.evaluate(() =>
        [...document.querySelectorAll("main h1, main h2, main p, main li")]
          .filter((el) => Number(getComputedStyle(el).opacity) < 0.99)
          .map((el) => el.textContent?.trim().slice(0, 40)),
      );
      if (hidden.length) problems.push(`${slug}: quedan ocultos ${hidden.join(" | ")}`);
    }
    expect(problems).toEqual([]);
  });

  test("piezas propias de cada negocio", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-07T10:00:00")); // lunes
    await page.goto("/ejemplos/bar");
    await expect(page.locator('tr[data-days="1"]')).toHaveAttribute("data-today", "");
    await expect(page.locator("[data-today-date]")).toHaveText("Lunes, 7 de diciembre");

    await page.goto("/ejemplos/taller");
    await expect(page.locator("td.price").first()).toContainText("69 €");
    await page.locator(".msg").scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 600);
    await expect(page.locator(".track li[data-on]")).toHaveCount(5);

    await page.goto("/ejemplos/fisio");
    const zonas = page.locator("#zonas");
    await zonas.getByRole("button", { name: "Rodilla" }).click();
    await expect(page.locator("#z-rodilla")).toBeVisible();
    await expect(page.locator("#z-espalda")).toBeHidden();
    await expect(zonas.getByRole("button", { name: "Rodilla" })).toHaveAttribute("aria-pressed", "true");
  });

  test("bar: menú del día, alérgenos y reserva de mesa", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-10T13:00:00")); // jueves
    await page.goto("/ejemplos/bar");
    await expect(page.locator('.menu-dia [role="tab"][aria-selected="true"]')).toContainText("hoy");
    await expect(page.locator('.menu-dia [role="tabpanel"]:visible')).toHaveCount(1);
    await page.locator('.filters button[data-tag="veg"]').click();
    await expect(page.locator(".filter-count")).toContainText("vegetariano");
    const form = page.locator("[data-book]");
    await form.locator('[name="dia"]').fill("2026-12-14"); // lunes, cerrado
    await form.locator('[name="nombre"]').fill("Ana");
    await form.getByRole("button", { name: "Confirmar reserva" }).click();
    await expect(form.locator(".err")).toContainText("cerramos");
    await form.locator('[name="dia"]').fill("2026-12-12");
    await form.getByRole("button", { name: "Confirmar reserva" }).click();
    await expect(page.locator(".reserva .ok")).toContainText("Mesa reservada (de prueba)");
  });

  test("taller: presupuesto al momento y comparador", async ({ page }) => {
    await page.goto("/ejemplos/taller");
    const quote = page.locator("[data-quote]");
    await quote.getByRole("radio", { name: /SUV/ }).check();
    await quote.getByRole("checkbox", { name: /Aceite/ }).check();
    await quote.getByRole("checkbox", { name: /Pre-ITV/ }).check();
    await expect(quote.locator(".total")).toContainText("122 €");
    const range = page.locator("[data-ba]");
    await range.focus();
    await page.keyboard.press("End");
    await expect(range).toHaveAttribute("aria-valuetext", /100/);
  });

  test("fisio: calendario de citas y ejercicios por zona", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-09T12:10:00")); // miércoles
    await page.goto("/ejemplos/fisio");
    const cal = page.locator("[data-cal]");
    await expect(cal.locator("[data-cal-title]")).toHaveText("Semana del 7 de diciembre al 11 de diciembre");
    await cal.getByRole("button", { name: "Reservar este hueco" }).click();
    await expect(cal.locator(".book-msg")).toContainText("Elige primero");
    await cal.locator("input:not(:disabled)").first().check({ force: true });
    await cal.getByRole("button", { name: "Reservar este hueco" }).click();
    await expect(cal.locator(".book-msg")).toContainText("Cita reservada (de prueba)");
    await cal.getByRole("button", { name: "Semana siguiente" }).click();
    await expect(cal.locator("[data-cal-title]")).toContainText("14 de diciembre");
    await page.locator("#ejercicios").getByRole("button", { name: "Hombro" }).click();
    await expect(page.locator(".ex:visible h3").first()).toHaveText("Péndulo");
  });

  test("peluquería: reserva en tres pasos y tarjeta regalo", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-09T12:10:00"));
    await page.goto("/ejemplos/peluqueria");
    const form = page.locator("[data-book]");
    // Hasta elegir servicio, los pasos 2 y 3 están bloqueados.
    await expect(form.getByRole("radio", { name: /Alba/ })).toBeDisabled();
    await form.getByRole("checkbox", { name: /Mechas/ }).check();
    await form.getByRole("checkbox", { name: /Hidratación/ }).check();
    // Sergio no hace color: no se le puede elegir para unas mechas.
    await expect(form.getByRole("radio", { name: /Sergio/ })).toBeDisabled();
    await expect(form.locator('[data-sum="total"]')).toHaveText("87 €");
    await expect(form.locator('[data-sum="duracion"]')).toHaveText("3 h");
    await form.getByRole("button", { name: "Confirmar cita" }).click();
    await expect(form.locator(".msg")).toHaveText("Elige el día.");
    await form.locator("[data-days] button").nth(1).click();
    await form.locator("[data-times] button").first().click();
    await form.getByRole("button", { name: "Confirmar cita" }).click();
    await expect(form.locator(".msg")).toContainText("Cita reservada (de prueba)");
    await page.locator('[data-gift] [data-amount="80"]').click();
    await page.locator("[data-gift] input").fill("Marta");
    await expect(page.locator(".gift .card")).toContainText("80 €");
    await expect(page.locator(".gift .card")).toContainText("Para Marta");
  });

  test("no están en el sitemap y /negocios enlaza las cuatro", async ({ page, request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("/ejemplos/");
    await page.goto("/negocios");
    for (const slug of demos) await expect(page.locator(`#ejemplos a[href="/ejemplos/${slug}"]`)).toHaveCount(1);
  });

  test("accesibilidad y sin errores, en móvil y escritorio", async ({ page }) => {
    // Las animaciones son decorativas: el contraste se mide con el contenido en su sitio.
    await page.emulateMedia({ reducedMotion: "reduce" });
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    for (const slug of demos)
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/ejemplos/${slug}`, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (overflow > 0) problems.push(`${slug} ${width}px desborda ${overflow}px`);
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        problems.push(...violations.map((v) => `${slug} ${width}px ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`));
      }
    expect(problems).toEqual([]);
  });
});

test.describe("primera pantalla de /negocios", () => {
  test("dice qué, para quién y por cuánto, con ejemplos y contacto sin bajar (móvil)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/negocios");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText("Webs para bares, talleres y comercios");
    await expect(page.locator("header[data-hide-mobile-cta]")).toContainText("350 €");
    // Al menos una web de ejemplo y el botón de llamar, dentro de la primera pantalla.
    await expect(page.locator(".hero-sites-strip a").first()).toBeInViewport();
    await expect(page.getByRole("link", { name: /^Llamar/ }).first()).toBeInViewport();
  });

  test("en escritorio, el selector cambia la web completa y su enlace", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/negocios");
    const phone = page.locator(".hero-site");
    await expect(phone).toBeInViewport();
    await expect(phone).toHaveAttribute("href", "/ejemplos/bar");
    await page.getByRole("button", { name: "Taller" }).click();
    await expect(page.getByRole("button", { name: "Taller" })).toHaveAttribute("aria-pressed", "true");
    await expect(phone).toHaveAttribute("href", "/ejemplos/taller");
    await expect(phone.locator(".hero-browser img[data-active]")).toHaveAttribute("src", /taller-completa/);
    // La captura es la web entera (mucho más alta que ancha), no solo la primera pantalla.
    const ratio = await phone.locator(".hero-browser img[data-active]").evaluate((i) => (i as HTMLImageElement).naturalHeight / (i as HTMLImageElement).naturalWidth);
    expect(ratio).toBeGreaterThan(1.5);
  });
});

test("portada: menú corto con «Para negocios» y acceso a los trabajos desde la primera pantalla", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Principal" });
  await expect(nav.getByRole("link")).toHaveText(["Proyectos", "Servicios", "Precios", "Para negocios", "Contacto"]);
  const link = page.locator(".hero").getByRole("link", { name: /Ver trabajos y ejemplos/ });
  await expect(link).toHaveAttribute("href", "/#proyectos");
  await expect(link).toBeInViewport();
  await expect(page.locator(".hero .t-label").first()).toHaveText(/^Diseño web para negocios/);
});
