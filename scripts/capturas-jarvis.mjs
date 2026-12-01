// Uso: en JARVIS/apps/web, `npx vite --host 127.0.0.1 --port 5175`; después `node scripts/capturas-jarvis.mjs <carpeta-salida>`.
// JARVIS sin servidor: la interfaz real con respuestas de demostración inventadas (mismas formas que sus pruebas).
import { chromium } from "file:///X:/PABLO/PROYECTO/portfolio/node_modules/@playwright/test/index.mjs";
const out = process.argv[2];
const BASE = "http://127.0.0.1:5175";
const pad = (n) => String(n).padStart(2, "0");
const d = new Date(); const iso = (x) => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
const TODAY = iso(d); const month = TODAY.slice(0, 7);
const addDays = (n) => { const x = new Date(d); x.setDate(x.getDate() + n); return iso(x); };
const shift = (m, k) => { const [y, mo] = m.split("-").map(Number); const x = new Date(y, mo - 1 + k, 1); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}`; };
const SESSION = { user: { username: "demo", display_name: "Demo" }, csrf_token: "demo" };
const ev = (id, titulo, dia, ini, fin, extra = {}) => ({ id, clave: `${id}:${dia}`, titulo, inicio: "", fin: "", dia, hora_inicio: ini, hora_fin: fin, todo_el_dia: false, lugar: null, notas: null, repetir: null, repetir_hasta: null, aviso_minutos: null, ...extra });
const task = (id, titulo, extra = {}) => ({ id, titulo, notas: null, prioridad: "media", fecha_limite: TODAY, hora: null, estado: "pendiente", objetivo_id: null, vencida: false, completada: null, ...extra });
const EVENTS = [
  ev(1, "Reunión de equipo", TODAY, "09:30", "10:30", { lugar: "Oficina" }),
  ev(2, "Revisar contratos", TODAY, "12:00", "13:00"),
  ev(3, "Gimnasio", TODAY, "19:00", "20:00", { repetir: "semanal" }),
  ev(4, "Dentista", addDays(1), "17:00", "18:00", { lugar: "Clínica" }),
  ev(5, "Comida familiar", addDays(2), "14:00", "16:00"),
  ev(6, "Presentación del proyecto", addDays(3), "11:00", "12:30"),
];
const TASKS = [task(10, "Enviar informe mensual", { prioridad: "alta" }), task(11, "Renovar el seguro del coche"), task(12, "Preparar la presentación", { fecha_limite: addDays(3) })];
const RANGE = { desde: TODAY, hasta: addDays(6), eventos: EVENTS, tareas: TASKS, tareas_vencidas: [], tareas_sin_fecha: [task(13, "Ordenar fotos del viaje", { fecha_limite: null })], recordatorios: [], conflictos: [] };
const PLAN = { dia: TODAY, dia_texto: "", eventos: EVENTS.filter((e) => e.dia === TODAY), huecos_libres: [{ desde: "10:30", hasta: "12:00", minutos: 90 }, { desde: "13:00", hasta: "19:00", minutos: 360 }], tareas_para_hacer: TASKS.slice(0, 2), conflictos: [] };
const CATS = [
  { id: 1, name: "Supermercado", kind: "gasto", keywords: [], color: "" }, { id: 2, name: "Transporte", kind: "gasto", keywords: [], color: "" },
  { id: 3, name: "Vivienda", kind: "gasto", keywords: [], color: "" }, { id: 4, name: "Ocio", kind: "gasto", keywords: [], color: "" },
  { id: 5, name: "Restaurantes", kind: "gasto", keywords: [], color: "" }, { id: 9, name: "Nómina", kind: "ingreso", keywords: [], color: "" },
];
const daily = Array.from({ length: 30 }, (_, i) => ({ day: i + 1, cents: [1, 3, 6, 9, 12, 15, 18, 21, 24, 27].includes(i) ? 2000 + ((i * 3517) % 9000) : 0 }));
const REPORT = {
  month, income_cents: 240000, expense_cents: 138640, balance_cents: 101360, savings_rate: 42, count: 34, uncategorized: 0,
  expense_by_category: [
    { category_id: 3, category: "Vivienda", cents: 65000 }, { category_id: 1, category: "Supermercado", cents: 31240 },
    { category_id: 2, category: "Transporte", cents: 16800 }, { category_id: 5, category: "Restaurantes", cents: 14600 }, { category_id: 4, category: "Ocio", cents: 11000 },
  ],
  income_by_category: [{ category_id: 9, category: "Nómina", cents: 240000 }], daily_expense: daily,
  previous: { month: shift(month, -1), income_cents: 240000, expense_cents: 152300 },
  top_expenses: [], subscriptions_monthly_cents: 2797,
  budgets: [
    { id: 1, category_id: 1, category: "Supermercado", limit_cents: 35000, spent_cents: 31240, percent: 89, alert_percent: 80 },
    { id: 2, category_id: 5, category: "Restaurantes", limit_cents: 20000, spent_cents: 14600, percent: 73, alert_percent: 80 },
  ],
};
const STATS = { series: Array.from({ length: 12 }, (_, i) => ({ month: shift(month, i - 11), income_cents: 240000, expense_cents: 120000 + ((i * 7919) % 40000) })), months_with_data: 12, avg_expense_cents: 139000, avg_income_cents: 240000, avg_saving_cents: 101000 };
const tx = (id, desc, cents, cat, day, kind = "gasto") => ({ id, date: `${month}-${pad(day)}`, kind, amount_cents: cents, description: desc, category_id: null, category: cat, account: "", notes: null, source: "importacion", import_id: null });
const TXS = { items: [tx(1, "Nómina", 240000, "Nómina", 1, "ingreso"), tx(2, "Alquiler", 65000, "Vivienda", 2), tx(3, "Mercado", 8420, "Supermercado", 4), tx(4, "Gasolina", 6000, "Transporte", 6), tx(5, "Cena con amigos", 4800, "Restaurantes", 9)], total: 5, income_cents: 240000, expense_cents: 84220 };

function reply(url) {
  const p = new URL(url).pathname.replace(/^\/api/, "");
  if (p === "/auth/me") return SESSION;
  if (p === "/health") return { status: "ok", version: "0.1.0", database: "ok", server_time: "" };
  if (p.startsWith("/agenda/range")) { const q = new URL(url).searchParams; const a = q.get("desde") ?? TODAY, b = q.get("hasta") ?? a; return { ...RANGE, desde: a, hasta: b, eventos: EVENTS.filter((e) => e.dia >= a && e.dia <= b), tareas: TASKS.filter((t) => t.fecha_limite >= a && t.fecha_limite <= b) }; }
  if (p.startsWith("/agenda/plan")) return PLAN;
  if (p === "/agenda/tasks") return TASKS;
  if (p === "/agenda/goals") return [{ id: 5, objetivo: "Correr una media maratón", tareas: 6, hechas: 2, pendientes: [] }];
  if (p.startsWith("/agenda/reminders")) return [];
  if (p === "/finance/overview") return { month, income_cents: 240000, expense_cents: 138640, balance_cents: 101360, budgets_over: [], bills_pending: 1, bills_overdue: 0, next_bill: { concept: "Recibo de la luz", due_date: addDays(5), amount_cents: 6420 }, next_subscription: { name: "Música", next_charge: addDays(9), amount_cents: 1099 }, has_data: true };
  if (p.startsWith("/finance/report")) return REPORT;
  if (p.startsWith("/finance/stats")) return STATS;
  if (p === "/finance/categories") return CATS;
  if (p.startsWith("/finance/transactions")) return TXS;
  return null;
}

const browser = await chromium.launch();
for (const [name, path, dev] of [["inicio", "/", "d"], ["agenda", "/agenda", "d"], ["finanzas", "/finanzas", "d"], ["inicio-movil", "/", "m"], ["finanzas-movil", "/finanzas", "m"]]) {
  const ctx = await browser.newContext(dev === "d" ? { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "dark", locale: "es-ES" } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: "dark", locale: "es-ES" });
  const page = await ctx.newPage();
  const misses = new Set();
  await page.route("**/api/**", async (route) => {
    const body = reply(route.request().url());
    if (body === null) misses.add(new URL(route.request().url()).pathname);
    await route.fulfill({ status: body === null ? 404 : 200, contentType: "application/json", body: JSON.stringify(body ?? { detail: "demo" }) });
  });
  const errs = []; page.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log(name, "sin respuesta:", [...misses].join(", ") || "-", errs.length ? "errores: " + errs.join(" | ") : "");
  await ctx.close();
}
await browser.close();
