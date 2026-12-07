# Página /negocios y PDF de presentación alineados — diseño

Fecha: 2026-12-07

## Para qué

Pablo va a enviar correos de primer contacto a negocios locales (bares, restaurantes, talleres,
fisios, comercios de Elche y alrededores). El dueño del negocio abre el correo, mira el PDF
adjunto y pulsa el enlace. Lo que vea tiene que contar **lo mismo** que el PDF y estar pensado
para él, no para un cliente técnico.

Hoy la web y el PDF se contradicen (precios, qué incluye cada plan, dominio incluido o no) y la
web promete cosas que una persona sola no puede cumplir (soporte 24/7, gestor dedicado,
revisiones ilimitadas).

## Objetivos

- Página nueva `/negocios` en el portfolio, enlazada desde los correos y el PDF.
- Una sola fuente de precios para toda la web: los del PDF.
  - Web básica: una página con lo esencial · 1 semana · 350 € + IVA
  - Web completa: varias páginas y contenido editable · 2 semanas · 700 € + IVA
  - Mantenimiento (opcional): alojamiento, copias y cambios · 20 €/mes
  - Pago 50 % / 50 %, una ronda de cambios, dominio .es aparte (~10 €/año), factura por Malt posible.
- PDF corregido: enlace a `/negocios`, correo de contacto y enlaces que se puedan pulsar.

## Lo que no se hace

- No se reorienta el resto del portfolio: portada, proyectos y «Sobre mí» siguen como escaparate
  técnico (Malt, clientes técnicos).
- No se conecta el formulario de contacto (sigue con mailto); `/negocios` usa teléfono,
  WhatsApp y correo.
- No se crea todavía una web de muestra por sector.

## Lo que lo haría un fracaso

- Que el cliente vea dos precios distintos para lo mismo.
- Promesas que Pablo no puede cumplir trabajando solo.
- Aspecto de plantilla genérica o una página lenta en el móvil.

## Opciones consideradas

1. **Página `/negocios` aparte (ELEGIDA por Pablo).** Poco trabajo; conserva el portfolio técnico.
2. Reorientar todo el portfolio a negocios locales. Más coherente, pero pierde el escaparate
   técnico que sirve en Malt.

## Diseño

**Contenido** en `content/negocios.ts` (textos, pasos, garantías, trabajos). Los precios salen de
`content/pricing.ts`, rehecho con los tres planes del PDF; la sección «Precios» de la portada
usa los mismos datos, de modo que no puede haber dos cifras distintas.

**Orden de `/negocios`** (el mismo que el PDF, para que se reconozca):

```
[Hero]  Webs rápidas y a medida para que os encuentren y os elijan.
        1–2 semanas · Desde 350 € · 100 % móvil      [Llamar] [WhatsApp]
[Qué hago]            webs para negocios · herramientas · visibilidad en Google
[Trabajos recientes]  capturas: web profesional, asesoría, A Pie de Tierra, GSR
[Precios]             3 tarjetas + condiciones de pago
[Cómo trabajamos]     4 pasos
[Lo que garantizo]    rápida · segura · probada · legal · vuestra
[¿Hablamos?]          teléfono, WhatsApp, correo
```

Trato de «vosotros», como el PDF. Se reutilizan los componentes y estilos que ya existen
(Section, tarjetas de precios, capturas webp). Entra en el sitemap y lleva título y descripción
propios.

**PDF** (`~/Documents/Malt/presentacion-pablo-alarcon.html` → PDF con Chrome headless):
- Pie: teléfono, correo, `/negocios` y Malt como enlaces pulsables.
- Trabajos recientes: Trading Simulator Pro (no le dice nada a un bar) se sustituye por la web
  de la asesoría (cym-web), sin nombres reales.
- Debe seguir cabiendo en un A4.

## Decisiones de Claude (corregibles)

- La portada también pasa a los precios del PDF (si no, la contradicción sigue en la web).
- Botón de WhatsApp con el 622 957 892 en `/negocios`.
- Cambiar Trading Simulator por la web de la asesoría en el PDF.

## Pendiente de Pablo

- Qué correo aparece en la página y en el PDF (dominio propio, Gmail o contacto@graduadosocialred.es).
- Publicar: el despliegue a workers.dev lo lanza Pablo (`npm run deploy` en ~/portfolio-deploy).

## Comprobación

lint, tipos, build y e2e de Playwright (incluida una prueba nueva de `/negocios` en móvil: sin
desbordamiento, precios iguales a los del PDF); revisión visual del PDF en una sola página.
