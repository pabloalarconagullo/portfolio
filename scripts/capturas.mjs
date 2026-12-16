/**
 * Capturas de los proyectos para el portfolio, en alta resolución.
 *
 *   node scripts/capturas.mjs [grupo…]      p. ej. `node scripts/capturas.mjs gsr dodi`
 *
 * Escritorio: 1440×900 a 2× (2880×1800). Móvil: 390×844 a 3×. Se guardan en WebP en
 * src/assets/projects/<slug>/<nombre>.webp. Los grupos «local» necesitan la app arrancada antes
 * (ver BASES): nunca se capturan datos reales, solo modos de demostración o datos de ejemplo.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = (slug) => path.join(root, "src/assets/projects", slug);

const DESKTOP = { width: 1440, height: 900, dpr: 2 };
const MOBILE = { width: 390, height: 844, dpr: 3, mobile: true };

/** Direcciones de las apps que se arrancan en local para capturarlas. */
const BASES = {
  apiedetierra: process.env.APT_URL ?? "http://127.0.0.1:4321",
  trading: process.env.TRADING_URL ?? "http://127.0.0.1:5173",
  cym: process.env.CYM_URL ?? "http://127.0.0.1:4318",
  p360: process.env.P360_URL ?? "http://127.0.0.1:3099",
  letra: process.env.LETRA_URL ?? "http://127.0.0.1:4320",
};

/** Rechaza avisos de cookies si aparecen (nunca acepta analítica). */
async function rejectCookies(page) {
  for (const name of [/^Rechazar/i, /^Solo necesarias/i]) {
    const button = page.getByRole("button", { name }).first();
    if (await button.isVisible().catch(() => false)) {
      await button.click();
      await page.waitForTimeout(400);
      return;
    }
  }
}

const groups = {
  gsr: {
    slug: "graduado-social-red",
    shots: [
      { name: "inicio", url: "https://graduadosocialred.es/", device: DESKTOP },
      { name: "recursos", url: "https://graduadosocialred.es/recursos.html", device: DESKTOP },
      {
        name: "calculadora",
        url: "https://graduadosocialred.es/recursos/calculadora-indemnizacion-despido.html",
        device: DESKTOP,
        // Datos de ejemplo inventados: el cálculo se hace en el navegador y no se envía nada.
        before: async (page) => {
          await page.getByLabel("Fecha de inicio").fill("2016-03-01");
          await page.getByLabel(/Fecha de extinción/).fill("2026-10-15");
          await page.getByLabel(/Salario bruto/).first().fill("2100");
          await page.getByRole("button", { name: "Calcular todas las indemnizaciones" }).click();
          await page.waitForTimeout(800);
          await page.getByRole("button", { name: "Calcular todas las indemnizaciones" }).evaluate((b) =>
            window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 140),
          );
        },
      },
      { name: "normativa", url: "https://graduadosocialred.es/normativa.html", device: DESKTOP },
      { name: "movil", url: "https://graduadosocialred.es/", device: MOBILE },
    ],
  },
  web: {
    slug: "pablo-alarcon",
    shots: [
      { name: "inicio", url: "https://pablo-alarcon.vercel.app/", device: DESKTOP },
      { name: "que-hago", url: "https://pablo-alarcon.vercel.app/que-hago", device: DESKTOP },
      { name: "nomina", url: "https://pablo-alarcon.vercel.app/tu-nomina-explicada", device: DESKTOP },
      { name: "movil", url: "https://pablo-alarcon.vercel.app/", device: MOBILE },
      {
        // Imagen principal de la ficha: las notas de content/projects.ts van colocadas sobre ella, así
        // que el encuadre (la etiqueta «Tipo de despido» arriba del todo) debe mantenerse.
        name: "calculadora",
        url: "https://pablo-alarcon.vercel.app/calculadora-indemnizacion-despido",
        device: DESKTOP,
        // Datos de ejemplo inventados: el cálculo se hace en el navegador y no se envía nada.
        before: async (page) => {
          await page.getByLabel("Fecha de inicio en la empresa").fill("2019-03-01");
          await page.getByLabel("Fecha del despido").fill("2026-11-10");
          await page.getByLabel(/Bruto mensual/).fill("1800");
          await page.waitForTimeout(800);
          await page.getByText("Tipo de despido", { exact: true }).first().evaluate((el) =>
            window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 10),
          );
        },
      },
    ],
  },
  // Local: en CYM-WEB, `npm run build` y `npx next start -H 127.0.0.1 -p 4318`. Sin «Equipo» ni
  // «Nosotros»: ahí salen nombres de personas reales. Las calculadoras llevan sus datos de ejemplo.
  cym: {
    slug: "cym-web",
    local: true,
    shots: [
      { name: "inicio", url: `${BASES.cym}/`, device: DESKTOP },
      { name: "servicio", url: `${BASES.cym}/servicios/asesoria-laboral/`, device: DESKTOP, scroll: 330 },
      { name: "factura", url: `${BASES.cym}/herramientas/factura-iva-irpf/`, device: DESKTOP, scroll: 600 },
      { name: "coste-trabajador", url: `${BASES.cym}/herramientas/coste-trabajador/`, device: DESKTOP, scroll: 640 },
      { name: "calendario", url: `${BASES.cym}/calendario-fiscal/`, device: DESKTOP, scroll: 620 },
      { name: "movil", url: `${BASES.cym}/`, device: MOBILE },
    ],
  },
  // Local: en «A pie de tierra/web», `npm run build` y `npx astro preview --host 127.0.0.1 --port 4321`.
  apt: {
    slug: "a-pie-de-tierra",
    local: true,
    shots: [
      { name: "portada", path: "/", device: DESKTOP, at: 0 },
      { name: "labranza", path: "/", device: DESKTOP, at: 0.3 },
      { name: "vendimia", path: "/", device: DESKTOP, at: 0.42 },
      // Se busca la maceración y se avanza un poco: queda la escena siguiente, «Crianza», ya entera.
      { name: "crianza", path: "/", device: DESKTOP, seek: "Maceración larga" },
      { name: "vinos", path: "/vinos/", device: DESKTOP },
      { name: "movil", path: "/", device: MOBILE, at: 0 },
    ].map((s) => ({
      ...s,
      url: BASES.apiedetierra + s.path,
      // Aviso de mayoría de edad y, en la portada narrativa, posición del recorrido.
      before: async (page) => {
        const enter = page.getByRole("button", { name: "Sí, entrar" });
        if (await enter.isVisible().catch(() => false)) await enter.click();
        if (s.seek) {
          // Escenas fijadas: se avanza por tramos hasta que el texto de la escena está a la vista.
          const h = await page.evaluate(() => document.body.scrollHeight);
          for (let f = 0.3; f < 0.95; f += 0.01) {
            await page.evaluate((y) => window.scrollTo(0, y), Math.round(h * f));
            await page.waitForTimeout(350);
            if (await page.getByText(s.seek).first().isVisible().catch(() => false)) {
              // Un poco más, para que la escena termine de entrar.
              await page.evaluate((y) => window.scrollTo(0, y), Math.round(h * (f + 0.03)));
              break;
            }
          }
        }
        if (s.at) {
          const h = await page.evaluate(() => document.body.scrollHeight);
          await page.evaluate((y) => window.scrollTo(0, y), Math.round(h * s.at));
        }
      },
    })),
  },
  // Local: en trading-simulator-pro, `npm run dev:local` (datos en memoria y precios de prueba).
  // En la unidad de red X: los workspaces de npm no se instalan: copiar el código a un disco local.
  trading: {
    slug: "trading-simulator-pro",
    local: true,
    run: async (browser) => {
      const email = "demo@portfolio.local";
      const base = BASES.trading;
      const api = base.replace(":5173", ":8787");
      const login = async (page) => {
        await page.goto(base + "/");
        await page.getByLabel("Correo electrónico").fill(email);
        await page.getByLabel("Contraseña").fill("local-dev");
        await page.getByRole("button", { name: "Entrar" }).click();
        await page.getByRole("heading", { name: "Panel", level: 1 }).waitFor();
      };
      const buy = async (page, symbol, qty) => {
        await page.goto(`${base}/asset/${symbol}`);
        await page.locator('[data-slot="asset-actions"]').getByRole("button", { name: "Comprar", exact: true }).click();
        const panel = page.getByRole("dialog", { name: `Operar ${symbol}` });
        await panel.getByLabel("Cantidad").fill(String(qty));
        await panel.getByRole("button", { name: "Revisar orden" }).click();
        await page.getByRole("dialog", { name: `Confirmar compra de ${symbol}` }).getByRole("button", { name: "Confirmar compra" }).click();
        await page.getByText(new RegExp(`Orden ejecutada: Compra de ${qty} ${symbol}`)).waitFor();
      };

      const out = [];
      const desk = await newContext(browser, DESKTOP);
      const page = await desk.newPage();
      await login(page);
      // Historial de patrimonio de ejemplo para las estadísticas (solo existe en modo local).
      await page.request.post(`${api}/api/dev/history`, { data: { email, days: 90 } });
      await buy(page, "AAPL", 6);
      await buy(page, "MSFT", 4);
      await buy(page, "NVDA", 10);
      for (const [name, path] of [["ficha", "/asset/AAPL"], ["panel", "/"], ["cartera", "/portfolio"]]) {
        await page.goto(base + path);
        await page.waitForTimeout(3000);
        out.push([name, await page.screenshot()]);
      }
      await page.getByRole("link", { name: "Estadísticas" }).first().click();
      await page.waitForTimeout(3000);
      out.push(["estadisticas", await page.screenshot()]);
      await desk.close();

      const mob = await newContext(browser, MOBILE);
      const phone = await mob.newPage();
      await login(phone);
      await phone.goto(base + "/asset/AAPL");
      await phone.waitForTimeout(3000);
      out.push(["movil", await phone.screenshot()]);
      await mob.close();
      return out;
    },
  },
  // Local: una COPIA de PROTOCOLOS360 (`git archive`) con su propia base de datos vacía y la empresa ficticia
  // de sus pruebas (`npx tsx tests/e2e/seed.ts crear demo@protocolos360.invalid`). Nunca la instalación de uso diario.
  p360: {
    slug: "protocolos360",
    local: true,
    run: async (browser) => {
      const base = BASES.p360;
      const out = [];
      const login = async (device) => {
        const context = await newContext(browser, device);
        const r = await context.request.post(`${base}/api/auth/login`, {
          data: { email: "demo@protocolos360.invalid", password: "PruebaE2E2026" },
          headers: { origin: base },
        });
        if (!r.ok()) throw new Error(`PROTOCOLOS360: acceso ${r.status()}`);
        return context.newPage();
      };
      const shot = async (page, name) => {
        await page.waitForTimeout(1500);
        out.push([name, await page.screenshot()]);
      };

      const page = await login(DESKTOP);
      await page.goto(`${base}/panel`);
      const href = await page.locator('a[href^="/panel/documentos/"]').first().getAttribute("href");
      await page.goto(base + href, { waitUntil: "networkidle" });
      const generate = page.getByRole("button", { name: "Generar documento" });
      if (await generate.isVisible().catch(() => false)) await generate.click();
      await page.getByRole("heading", { name: /Vista previa · versión/ }).waitFor({ timeout: 60_000 });
      const doc = page.url();
      await page.evaluate(() => window.scrollTo(0, 0));
      await shot(page, "documento");
      await page.goto(`${base}/panel/nuevo`);
      await shot(page, "catalogo");
      await page.goto(`${base}/normativa`);
      await shot(page, "normativa");
      await page.context().close();

      const phone = await login(MOBILE);
      await phone.goto(doc);
      await shot(phone, "movil");
      await phone.context().close();
      return out;
    },
  },
  // Local: en adivina-la-norma, `npx serve -l 4320` (es una página estática).
  letra: {
    slug: "letra-pequena",
    local: true,
    shots: [["partida", DESKTOP, 2], ["movil", MOBILE, 1]].map(([name, device, misses]) => ({
      name,
      url: BASES.letra,
      device,
      // Partida empezada: unos fallos para que se vean las pistas.
      before: async (page) => {
        for (let i = 0; i < misses; i++) {
          const options = await page.locator("#lista-normas option").evaluateAll((os) => os.map((o) => o.value));
          await page.locator("#entrada").fill(options[(i * 7 + 3) % options.length]);
          await page.locator("#boton-comprobar").click();
        }
        await page.evaluate(() => document.activeElement?.blur());
      },
    })),
  },
  dodi: {
    slug: "pabloku",
    shots: [
      { name: "inicio", url: "https://quien-ha-matado-a-dodi.vercel.app/", device: DESKTOP },
      { name: "movil", url: "https://quien-ha-matado-a-dodi.vercel.app/", device: MOBILE },
      ...[["partida", DESKTOP], ["partida-movil", MOBILE]].map(([name, device]) => ({
        name,
        url: "https://quien-ha-matado-a-dodi.vercel.app/",
        device,
        // Partida nueva (modo clásico, normal): el caso lo genera el propio juego.
        before: async (page) => {
          await page.getByText("Nuevo expediente").first().click();
          await page.getByRole("button", { name: "Abrir el expediente" }).click();
          await page.waitForTimeout(1500);
        },
      })),
    ],
  },
};

function newContext(browser, d) {
  return browser.newContext({
    viewport: { width: d.width, height: d.height },
    deviceScaleFactor: d.dpr,
    isMobile: !!d.mobile,
    hasTouch: !!d.mobile,
    locale: "es-ES",
    timezoneId: "Europe/Madrid",
  });
}

async function save(slug, name, png) {
  await mkdir(outDir(slug), { recursive: true });
  const file = path.join(outDir(slug), `${name}.webp`);
  await sharp(png).webp({ quality: 86, effort: 6 }).toFile(file);
  console.log("✓", path.relative(root, file));
}

async function shoot(browser, slug, shot) {
  const context = await newContext(browser, shot.device);
  const page = await context.newPage();
  // networkidle puede no llegar en webs con vídeo: basta con que la página responda bien.
  const response = await page.goto(shot.url, { waitUntil: "load", timeout: 60_000 });
  if (!response?.ok()) throw new Error(`${shot.url} respondió ${response?.status() ?? "sin conexión"}`);
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => {});
  await rejectCookies(page);
  if (shot.before) await shot.before(page);
  if (shot.scroll) await page.evaluate((y) => window.scrollTo(0, y), shot.scroll);
  await page.waitForTimeout(shot.wait ?? 2500);
  const png = await page.screenshot({ type: "png" });
  await context.close();
  await save(slug, shot.name, png);
}

const wanted = process.argv.slice(2);
const only = process.env.SOLO; // p. ej. SOLO=calculadora para repetir una sola captura
const selected = wanted.length ? wanted : Object.keys(groups).filter((g) => !groups[g].local);
const browser = await chromium.launch();
for (const key of selected) {
  const group = groups[key];
  if (!group) throw new Error(`Grupo desconocido: ${key}`);
  if (group.run) {
    for (const [name, png] of await group.run(browser)) await save(group.slug, name, png);
    continue;
  }
  for (const shot of group.shots) if (!only || shot.name === only) await shoot(browser, group.slug, shot);
}
await browser.close();

export { BASES, groups };
