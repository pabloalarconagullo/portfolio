# Página /negocios y PDF alineados — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que la web (portada y nueva `/negocios`) y el PDF de presentación cuenten lo mismo, con los precios del PDF, para enlazarlos en correos a negocios locales.

**Architecture:** `content/pricing.ts` pasa a un único grupo con los tres planes del PDF y unas condiciones; lo consumen la sección de precios de la portada y la nueva página `/negocios`, cuyo resto de textos vive en `content/negocios.ts`. El PDF sale de un HTML aparte (fuera del repo) impreso con Chrome headless.

**Tech Stack:** Next.js 16 (App Router) + TypeScript + Tailwind, Playwright + axe; Chrome headless para el PDF.

**Spec:** `docs/superpowers/specs/2026-12-07-pagina-negocios-design.md`

## Global Constraints

- Precios exactos: Web básica 350 € + IVA (1 semana, «Una página con lo esencial»); Web completa 700 € + IVA (2 semanas, «Varias páginas y contenido editable»); Mantenimiento 20 €/mes + IVA («Opcional: alojamiento, copias y cambios»).
- Condiciones exactas: «Pago: 50 % al empezar y 50 % al publicar.» · «Una ronda de cambios incluida.» · «Dominio .es aparte (unos 10 €/año).» · «También puedo facturar a través de Malt.»
- Prohibido en cualquier texto: «24/7», «Gestor dedicado», «ilimitad», «Dominio gratis», «Incluye hosting».
- Correo: `contacto@graduadosocialred.es` (ya en `site.email`). Teléfono `622 957 892` → `tel:+34622957892`; WhatsApp → `https://wa.me/34622957892`.
- `/negocios` trata de «vosotros», como el PDF. Portada y resto de la web no cambian de tono.
- Trabajo en la rama `negocios-y-precios`, PR a `main`; el despliegue lo lanza Pablo.

## Review Focus

- Móvil de 320–390 px: las tarjetas de precio y los botones Llamar/WhatsApp no desbordan (lo cubre la prueba de desbordamiento al estar en el sitemap).
- Con un solo grupo de precios, el selector de grupos no debe mostrarse vacío o con un botón suelto.
- `/contacto?plan=<id antiguo>` (p. ej. `diseno-profesional`, de enlaces ya compartidos) no debe romper: muestra el formulario sin plan.
- Contraste en claro y oscuro de la página nueva (axe en todas las páginas del sitemap).
- El PDF sigue en una sola página A4 y sus enlaces se pueden pulsar.

---

### Task 1: Precios únicos del PDF en la portada

**Files:**
- Modify: `content/pricing.ts` (tipo `Plan`, `pricing`)
- Modify: `src/components/pricing-section.tsx`
- Test: `tests/e2e/site.spec.ts` (sustituir la prueba «precios: el selector cambia de grupo…», línea ~230)

**Interfaces:**
- Produces: `Plan` gana `time?: string`; `pricing.terms: string[]`; `pricing.groups` con un único grupo `{ id: "webs", label: "Webs para negocios", plans: [web-basica, web-completa, mantenimiento] }`. Ids: `web-basica`, `web-completa` (`featured: true`), `mantenimiento` (`per: "mes"`). `getPlan`, `planLabel`, `formatPrice`, `formatPriceWithVat` sin cambios de firma.

- [ ] **Step 1: Reescribir la prueba de precios**

```ts
test("precios: los tres planes del PDF y cada uno llega al formulario", async ({ page }) => {
  await page.goto("/#precios");
  const planes = page.locator("#planes");
  await expect(planes).toContainText("350 €");
  await expect(planes).toContainText("700 €");
  await expect(planes).toContainText("20 €");
  await expect(planes).toContainText("/mes");
  await expect(planes).toContainText("24,20 €/mes con IVA incluido");
  await expect(page.locator("#precios")).toContainText("50 % al empezar y 50 % al publicar");
  for (const banned of ["24/7", "Gestor dedicado", "ilimitad", "Dominio gratis"]) await expect(page.locator("#precios")).not.toContainText(banned);
  await expect(page.getByRole("group", { name: "Tipo de servicio" })).toHaveCount(0);
  await page.getByRole("link", { name: /^Elegir este plan: Web completa/ }).click();
  await expect(page).toHaveURL(/\/contacto\?plan=web-completa$/);
  await expect(page.getByText("Te interesa el plan")).toContainText("Web completa · Webs para negocios (700 € + IVA)");
});

test("un plan antiguo en la URL no rompe el formulario", async ({ page }) => {
  await page.goto("/contacto?plan=diseno-profesional");
  await expect(page.getByText("Te interesa el plan")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /enviar/i })).toBeVisible();
});
```

- [ ] **Step 2: Ejecutar y ver que falla** — `npx playwright test -g "precios|plan antiguo"` → FAIL (sale 500 €).

- [ ] **Step 3: Datos** — en `content/pricing.ts`: el grupo y los ids de arriba, `time` «1 semana» / «2 semanas» / «Mensual», descripciones exactas de Global Constraints, `terms` con las cuatro condiciones exactas, `taxNote` igual que ahora. Características (texto propuesto, corregible por Pablo):
  - Web básica: «Carta o servicios, horario y mapa», «Botones de llamar, WhatsApp y reservar o pedir cita», «Reseñas de Google», «Pensada primero para el móvil», «Aviso legal, privacidad y cookies».
  - Web completa: «Todo lo de la web básica», «Varias páginas: servicios, carta, galería…», «Contenido que podéis cambiar vosotros», «Textos pensados para las búsquedas de vuestra zona», «Ficha de Google revisada y enlazada».
  - Mantenimiento: «Alojamiento de la web», «Copias de seguridad y actualizaciones», «Pequeños cambios de textos y fotos», «Sin permanencia».
  Actualizar el comentario de cabecera (quitar la referencia a websbybaltuki).

- [ ] **Step 4: Sección** — en `pricing-section.tsx`: no pintar el selector si `pricing.groups.length < 2`; mostrar `plan.time` junto al nombre; intro «Tres opciones claras, con el precio final con IVA a la vista.»; bajo las tarjetas, `pricing.terms` como lista junto a `taxNote`.

- [ ] **Step 5: Pasar** — `npx playwright test -g "precios|plan antiguo"` → PASS; `npm run lint && npm run typecheck` sin errores.

- [ ] **Step 6: Commit** — `git add content/pricing.ts src/components/pricing-section.tsx tests/e2e/site.spec.ts && git commit -m "Precios de la web iguales a los del PDF"`

### Task 2: Página /negocios

**Files:**
- Create: `content/negocios.ts`, `src/app/negocios/page.tsx`
- Modify: `content/site.ts` (`channels`), `src/app/sitemap.ts`, `src/components/site-footer.tsx` (enlace «Webs para negocios»)
- Test: `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `pricing`, `formatPrice`, `formatPriceWithVat` (Task 1); `getProject(slug)` de `content/projects.ts`; `Section` de `src/components/section.tsx`.
- Produces: `negocios` = `{ headline, intro, stats: {value,label}[], services: {title,text}[], workSlugs: string[], steps: {title,text}[], guarantees: {title,text}[], cta: {title,text} }`; `site.channels` = Teléfono (`tel:+34622957892`, «622 957 892») y WhatsApp (`https://wa.me/34622957892`, «WhatsApp»).

- [ ] **Step 1: Prueba**

```ts
test("/negocios cuenta lo mismo que el PDF", async ({ page }) => {
  await page.goto("/negocios");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Webs rápidas y a medida");
  for (const t of ["350 €", "700 €", "20 €", "1–2 semanas", "Desde 350 €", "Cómo trabajamos"]) await expect(page.locator("main")).toContainText(t);
  await expect(page.getByRole("link", { name: /llamar/i }).first()).toHaveAttribute("href", "tel:+34622957892");
  await expect(page.getByRole("link", { name: /whatsapp/i }).first()).toHaveAttribute("href", "https://wa.me/34622957892");
  await expect(page.locator('a[href="mailto:contacto@graduadosocialred.es"]').first()).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Trading Simulator");
});
```
Y añadir `"/negocios"` a la lista de la prueba «el sitemap incluye las páginas fijas».

- [ ] **Step 2: Ver que falla** — `npx playwright test -g "negocios|sitemap incluye"` → FAIL (404).

- [ ] **Step 3: Contenido** — `content/negocios.ts` con los textos del PDF tal cual (titular, intro, 3 cifras, «Qué hago» 01-03, 4 pasos, 5 garantías, «¿Hablamos?»). `workSlugs`: `["pablo-alarcon", "cym-web", "a-pie-de-tierra", "graduado-social-red"]`.

- [ ] **Step 4: Página** — `src/app/negocios/page.tsx`: `metadata` (title «Webs para negocios de Elche y alrededores», description ≤160 caracteres, canonical `/negocios`); secciones en el orden del spec con `Section` y las clases/temas existentes; trabajos con `image` y enlace a `/proyectos/<slug>`; precios como tarjetas estáticas (sin selector ni animación) y `pricing.terms`; botones Llamar, WhatsApp y correo arriba y al final. `/negocios` en el sitemap con prioridad 0.9.

- [ ] **Step 5: Pasar todo** — `npm run lint && npm run typecheck && npx playwright test` → todo PASS (incluye axe claro/oscuro, consola y desbordamiento en `/negocios`).

- [ ] **Step 6: Commit** — `git add content src tests && git commit -m "Página /negocios con la oferta para negocios locales"`

### Task 3: PDF de presentación

**Files:**
- Modify: `~/Documents/Malt/presentacion-pablo-alarcon.html` (fuera del repo; copia previa a `presentacion-pablo-alarcon.antes-2026-12-07.html`)
- Regenerate: `~/Documents/Malt/Pablo-Alarcon-Desarrollo-web.pdf`

- [ ] **Step 1:** Pie: teléfono `tel:`, `contacto@graduadosocialred.es` (`mailto:`), `portfolio-pablo.pabloalarcon.workers.dev/negocios` y Malt, todos como `<a href>`.
- [ ] **Step 2:** «Trabajos recientes»: Trading Simulator Pro → «Web de una asesoría» / «Web corporativa con calculadoras y calendario fiscal.» / «Next.js · formulario · SEO», sin nombre del cliente.
- [ ] **Step 3:** Generar con Chrome headless `--print-to-pdf --no-pdf-header-footer` y comprobar: 1 página (contar `/Type /Page` = 1), el texto contiene «contacto@graduadosocialred.es» y «/negocios», y los enlaces existen (`/URI` en el PDF ≥ 4). Revisión visual leyendo el PDF.

### Task 4: Comprobación final y PR

- [ ] `npm run lint && npm run typecheck && npx playwright test` en limpio → todo PASS.
- [ ] Push de `negocios-y-precios`, PR con título y descripción reales (qué cambia, cómo se ha probado, que el despliegue lo lanza Pablo), fusión con `gh pr merge --squash`.
- [ ] Avisar a Pablo de que lance `! npm run deploy` en `~/portfolio-deploy` y, tras desplegar, verificar en producción `/negocios` 200 y la portada con 700 €.
