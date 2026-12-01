# Portfolio · «Del problema a la herramienta»

Portfolio personal de desarrollo web. Dos superficies que se apilan como hojas de un expediente: tinta azul nocturna
() y papel blanco frío, con el ultramar de la marca para la acción y la lima solo como señal (foco, selección,
botón principal). Una sola familia tipográfica, Archivo variable, usada con su eje de anchura: expandida para titulares,
normal para leer. El atrevimiento está en el hero: el nombre a todo el ancho y tres ventanas con capturas reales que se
mueven con el cursor. Cada proyecto destacado lleva el color de su propia interfaz como escenario.

Stack: Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. Animaciones con GSAP (ScrollTrigger y
SplitText) y scroll suave con Lenis; las entradas sencillas y la entrada del hero son CSS.

## Comandos

```bash
npm install        # solo la primera vez
npm run dev        # desarrollo en http://localhost:3000
npm run build      # compilación de producción
npm start          # sirve la compilación (requiere build)
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run test:e2e   # pruebas de extremo a extremo (compila y arranca producción en el puerto 3456)
```

Las pruebas (`tests/e2e/site.spec.ts`, Playwright + axe-core) recorren todas las páginas del sitemap y comprueban:
errores de consola, red e hidratación; accesibilidad WCAG 2.2 AA en claro y oscuro; SEO básico; enlaces internos;
desbordamiento horizontal de 320 a 1440 px; menú móvil; botón fijo de móvil; filtros; formulario; teclado;
servicios (pestañas con teclado y acordeón móvil), proyectos destacados y movimiento reducido. Si defines `RESEND_API_KEY`, la prueba del formulario se salta para no enviar correos.

## Qué tienes que personalizar

Todo el contenido está en `content/`. Lo que falta se ve en la web como una marca **«Pendiente: …»** con borde
discontinuo, para que no se publique sin querer.

| Archivo | Qué |
|---|---|
| `content/site.ts` | Rol y presentación «Sobre mí» (**PROPUESTOS**), nombre, ubicación, **dominio** (`url`), correo, canales (WhatsApp, agenda…), perfiles, disponibilidad, rangos de presupuesto y datos legales (titular, NIF, dirección). |
| `content/site.ts` → `hero` y `about` | Titular, entradilla, descripción para buscadores, frase de «Sobre mí», forma de trabajar y tecnologías. Textos **PROPUESTOS**. |
| `content/services.ts` | Siete servicios (problema, para quién, qué desarrollo, qué aporta y proyectos que lo demuestran) y los cinco pasos del proceso. Textos **PROPUESTOS**. |
| `content/projects.ts` | Proyectos. Los textos salen de los README de tus carpetas en `X:\PABLO\PROYECTO` y las capturas de sus propias pruebas o de la app arrancada en local con datos de ejemplo ficticios. Revisa que todo sea publicable. |
| `src/app/privacidad`, `src/app/aviso-legal` | Textos legales **provisionales**: revísalos antes de publicar. |

### Proyectos: puntos a revisar antes de publicar

- **Web corporativa de la asesoría (`cym-web`)**: visible sin nombrar al cliente, sin captura ni enlace (aún no está
  publicada). Confirma con el cliente que puedes mostrarla; si no, pon `visible: false`.
- **Web profesional y Graduado Social Red**: capturas tomadas de las webs publicadas el 28-10-2026. La de la web
  profesional muestra la calculadora con datos de ejemplo.
- **¿Quién ha matado a Dodi?**: se muestra con el crédito a Murdoku (Manuel Garand). El enlace «Jugar» apunta a
  `https://quien-ha-matado-a-dodi.vercel.app` (la URL que declara el propio juego).
- **Repositorios privados**: ningún proyecto enlaza a código. Añade enlaces en `links` solo si son públicos.
- No hay fechas, clientes, testimonios ni cifras de uso: no constan en ningún sitio. Añádelos solo si son reales.
- Todos los proyectos tienen captura salvo la web de la asesoría. Las de LEXLABORAL, LocalPDF, JobPilot, Clasificador, Actas,
  Mi Día y Elementos esenciales se tomaron el 28-10-2026 arrancando cada app en local; las que necesitan datos llevan
  datos de ejemplo ficticios (en el clasificador, sobre una copia aislada, sin la base de datos real). La web profesional y Caso Dodi
  se recapturaron el 12-11-2026 con su versión actual; JARVIS (con un usuario de demostración y una base de datos vacía en una
  carpeta temporal), Reacción inversa y el Panel de visitas (con sus datos de demostración) también son de esa fecha. Trading Simulator Pro
  (modo local, precios de prueba), PricePilot y All4Plans (versiones de desarrollo con datos de demostración) y la web de boda (invitados
  ficticios; sin nombres de los novios) se capturaron el 12-11-2026. Para destacar otro a página completa,
  añade su captura en `src/assets/projects/`, impórtala en `content/projects.ts`, pon `featured: true` y, si quieres,
  notas con `at: { x, y }` (porcentaje sobre la imagen).

### Mientras `site.url` sea `null`

- `robots.txt` bloquea la indexación y las páginas llevan `noindex`.
- Las URL absolutas (sitemap, Open Graph, canonical) usan `http://localhost:3000`.

## Integraciones que requieren credenciales

**Formulario de contacto (Resend).** Copia `.env.example` a `.env.local` y rellena:

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=tu@correo.es
CONTACT_FROM_EMAIL="Portfolio <hola@tudominio.es>"   # dominio verificado en Resend
```

Sin estas variables el formulario **no envía nada**. Valida los datos, dice que el envío no está conectado y ofrece
abrir el correo con el mensaje ya escrito (si has configurado `site.email`). El envío real con Resend no se ha probado
porque no hay clave en este equipo.

## Archivos principales

- `src/app/page.tsx`: portada (hero, proyectos, servicios, proceso, sobre mí, contacto).
- `src/app/proyectos/page.tsx` y `src/app/proyectos/[slug]/page.tsx`: índice filtrable y caso de cada proyecto.
- `src/app/contacto/page.tsx` y `src/app/actions.ts`: página de contacto y acción de servidor del formulario.
- `src/components/hero.tsx` y `hero-stage.tsx`: primera pantalla y paralaje de las ventanas con el cursor.
- `src/components/selected-work.tsx`: los seis proyectos destacados (`selectedSlugs` y `tone` en `content/projects.ts`).
- `src/components/services-explorer.tsx`: servicios en pestañas (escritorio) y acordeón (móvil).
- `src/app/globals.css`: tokens de color (superficies `.theme-night`, `.theme-paper`), tipografía y estilos del sistema.

## Accesibilidad y rendimiento

- Sin JavaScript la web se lee entera: nada se oculta hasta que el script confirma que puede mostrarlo.
- Animaciones con GSAP y Lenis (`src/components/motion/`), declaradas con atributos:
  - `data-split="lines"`: los títulos de sección suben por líneas desde detrás de una máscara. Al terminar se restaura el texto original.
  - `data-parallax`: el elemento se desplaza más despacio que la página. `data-magnetic`: botones que siguen al puntero.
    `data-cursor`: la etiqueta «Ver caso» sigue al puntero sobre las capturas.
  - `data-process`: en escritorio, la línea de tiempo se queda fija mientras el scroll rellena el progreso y enciende
    cada paso.
  - Los precios cuentan hasta su importe al aparecer y al cambiar de grupo; la cabecera se aparta al bajar y vuelve
    al subir; barra de progreso de lectura en la portada y en los casos.
- Animaciones CSS:
  - Los bloques suben al llegar a ellos; las capturas se descubren de abajo arriba con un ligero zoom; los
    principios de «Sobre mí» dibujan su filete. Se controla con
    `data-reveal` (`""`, `"fade"`, `"figure"`, `"rule"`) y `--i` para escalonar; lo activa
    `src/components/reveal-observer.tsx`.
  - Al abrir un caso desde la portada, su captura viaja a la nueva página (View Transitions de React, Chromium,
    Safari y Firefox recientes; en el resto el cambio es normal).
  - Solo se oculta lo que espera fuera de la pantalla: sin JavaScript todo se ve.
- Con «reducir movimiento» no se carga Lenis ni se ejecuta ninguna animación de GSAP: no hay animaciones de entrada,
  trazos animados ni transiciones de página, y el scroll no es suave.
- Enlace para saltar al contenido, foco visible, menú móvil que se cierra con Esc y devuelve el foco, errores del
  formulario asociados a cada campo.
- Páginas estáticas salvo `/contacto` (lee `?proyecto=`). Imágenes optimizadas con `next/image` (AVIF/WebP) y
  fuentes autoalojadas con `next/font`.

## Capturas de los proyectos

Las capturas de los proyectos destacados están a 2× (2880×1800 en escritorio, 1170×2532 en móvil) y en WebP, en
`src/assets/projects/<slug>/`. Se rehacen con:

- `node scripts/capturas.mjs gsr web dodi`: webs publicadas (Graduado Social Red, web profesional, Caso Dodi).
- `node scripts/capturas.mjs apt`: A Pie de Tierra, con su compilación servida en local (`npm run build` y
  `npx astro preview --host 127.0.0.1 --port 4321` en su carpeta).
- `node scripts/capturas.mjs trading`: Trading Simulator Pro en su modo local (`npm run dev:local`, datos en memoria y
  precios de prueba). En la unidad de red X: sus workspaces de npm no se instalan: hay que copiar el código a un disco local.
- `scripts/capturas-pdf-studio.mjs` (Electron con un perfil temporal y su PDF de ejemplo) y `scripts/capturas-jarvis.mjs`
  (interfaz de JARVIS sin servidor, con respuestas de demostración inventadas).

`SOLO=<nombre>` repite una sola captura. Nunca se capturan datos reales: solo modos de demostración o datos de ejemplo.
La foto de «Sobre mí» es la misma que publica la web profesional.
