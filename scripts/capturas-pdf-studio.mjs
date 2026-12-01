// Uso: node scripts/capturas-pdf-studio.mjs <carpeta-temporal> <carpeta-salida> (con PS_EXE = electron.exe local; ver scripts/run-electron.mjs de PDF Studio).
// Capturas de PDF Studio Local a 2× con un perfil temporal y una copia del PDF de ejemplo (datos ficticios).
import { copyFile, rm, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { _electron as electron } from "file:///X:/PABLO/PROYECTO/PABLOPDF/node_modules/playwright-core/index.mjs";

const root = "X:/PABLO/PROYECTO/PABLOPDF";
const work = process.argv[2], out = process.argv[3];
await rm(work, { recursive: true, force: true }); await mkdir(work, { recursive: true });
const doc = join(work, "contrato.pdf");
await copyFile(join(root, "tests/.tmp/fixtures/texto.pdf"), doc);

const app = await electron.launch({
  ...(process.env.PS_EXE ? { executablePath: process.env.PS_EXE } : {}),
  args: [join(root, "out/main/index.js"), `--user-data-dir=${join(work, "perfil")}`, doc],
  env: { ...process.env, PS_E2E_AUTOCONFIRM: "1" },
});
const win = await app.firstWindow();
await app.evaluate(({ BrowserWindow }) => { const w = BrowserWindow.getAllWindows()[0]; w.setContentSize(1440, 900); w.center(); });
const cdp = await win.context().newCDPSession(win);
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
await win.waitForSelector(".pdfViewer .page canvas", { timeout: 40000 });
await win.waitForSelector(".thumb canvas", { timeout: 20000 });
await win.waitForTimeout(1500);
const shot = async (name) => { await win.waitForTimeout(1200); const { data } = await cdp.send("Page.captureScreenshot", { format: "png" }); (await import("node:fs")).writeFileSync(join(out, name + ".png"), Buffer.from(data, "base64")); console.log("✓", name); };
const tool = async (label) => { await win.locator(".nav-rail .side-item", { hasText: label }).first().click(); };

console.log("herramientas:", JSON.stringify(await win.locator(".nav-rail .side-item").allInnerTexts()));
await tool("Organizar"); await shot("organizar");
for (const [label, name] of [["Editar", "editar"], ["Comentar", "comentar"], ["Convertir", "convertir"], ["OCR", "ocr"], ["Firmar", "firmar"], ["Proteger", "proteger"]]) {
  try { await tool(label); await shot(name); } catch (e) { console.log("✖", name, String(e).slice(0, 100)); }
}
// Tema oscuro con el documento abierto.
await win.getByTitle(/tema/i).first().click().catch(() => {});
await tool("Organizar"); await shot("oscuro");
await app.close();
