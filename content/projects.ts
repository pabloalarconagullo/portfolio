import type { StaticImageData } from "next/image";

import type { ProjectKind } from "./project-kinds";

import actasShot from "@/assets/projects/actas.png";
import clasificadorShot from "@/assets/projects/clasificador.png";
import elementosEsencialesShot from "@/assets/projects/elementos-esenciales.png";
import jobpilotShot from "@/assets/projects/jobpilot.png";
import jurisprudenciaShot from "@/assets/projects/jurisprudencia.png";
import lexlaboralShot from "@/assets/projects/lexlaboral.png";
import localpdfShot from "@/assets/projects/localpdf.png";
import miDiaShot from "@/assets/projects/mi-dia.png";
import panelVisitasShot from "@/assets/projects/panel-visitas.png";
import all4plansShot from "@/assets/projects/all4plans.png";
import pricepilotShot from "@/assets/projects/pricepilot.png";
import reaccionInversaShot from "@/assets/projects/reaccion-inversa.png";
import webBodaShot from "@/assets/projects/web-boda.png";

// Capturas a 2× (scripts/capturas*.mjs, 01-12-2026).
import aPieDeTierraLabranza from "@/assets/projects/a-pie-de-tierra/labranza.webp";
import aPieDeTierraVendimia from "@/assets/projects/a-pie-de-tierra/vendimia.webp";
import aPieDeTierraCrianza from "@/assets/projects/a-pie-de-tierra/crianza.webp";
import aPieDeTierraVinos from "@/assets/projects/a-pie-de-tierra/vinos.webp";
import aPieDeTierraMovil from "@/assets/projects/a-pie-de-tierra/movil.webp";
import pdfStudioOrganizar from "@/assets/projects/pdf-studio/organizar.webp";
import pdfStudioComentar from "@/assets/projects/pdf-studio/comentar.webp";
import pdfStudioFirmar from "@/assets/projects/pdf-studio/firmar.webp";
import pdfStudioOcr from "@/assets/projects/pdf-studio/ocr.webp";
import pdfStudioProteger from "@/assets/projects/pdf-studio/proteger.webp";
import pdfStudioOscuro from "@/assets/projects/pdf-studio/oscuro.webp";
import tradingSimulatorProFicha from "@/assets/projects/trading-simulator-pro/ficha.webp";
import tradingSimulatorProPanel from "@/assets/projects/trading-simulator-pro/panel.webp";
import tradingSimulatorProCartera from "@/assets/projects/trading-simulator-pro/cartera.webp";
import tradingSimulatorProEstadisticas from "@/assets/projects/trading-simulator-pro/estadisticas.webp";
import tradingSimulatorProMovil from "@/assets/projects/trading-simulator-pro/movil.webp";
import graduadoSocialRedRecursos from "@/assets/projects/graduado-social-red/recursos.webp";
import graduadoSocialRedInicio from "@/assets/projects/graduado-social-red/inicio.webp";
import graduadoSocialRedCalculadora from "@/assets/projects/graduado-social-red/calculadora.webp";
import graduadoSocialRedNormativa from "@/assets/projects/graduado-social-red/normativa.webp";
import graduadoSocialRedMovil from "@/assets/projects/graduado-social-red/movil.webp";
import jarvisInicio from "@/assets/projects/jarvis/inicio.webp";
import jarvisFinanzas from "@/assets/projects/jarvis/finanzas.webp";
import jarvisAgenda from "@/assets/projects/jarvis/agenda.webp";
import jarvisMovil from "@/assets/projects/jarvis/movil.webp";
import jarvisFinanzasMovil from "@/assets/projects/jarvis/finanzas-movil.webp";
import pablokuPartida from "@/assets/projects/pabloku/partida.webp";
import pablokuInicio from "@/assets/projects/pabloku/inicio.webp";
import pablokuMovil from "@/assets/projects/pabloku/movil.webp";
import pablokuPartidaMovil from "@/assets/projects/pabloku/partida-movil.webp";
import pabloAlarconInicio from "@/assets/projects/pablo-alarcon/inicio.webp";
import pabloAlarconQueHago from "@/assets/projects/pablo-alarcon/que-hago.webp";
import pabloAlarconNomina from "@/assets/projects/pablo-alarcon/nomina.webp";
import pabloAlarconMovil from "@/assets/projects/pablo-alarcon/movil.webp";
import pabloAlarconCalculadora from "@/assets/projects/pablo-alarcon/calculadora.webp";
import protocolos360Catalogo from "@/assets/projects/protocolos360/catalogo.webp";
import protocolos360Documento from "@/assets/projects/protocolos360/documento.webp";
import protocolos360Normativa from "@/assets/projects/protocolos360/normativa.webp";
import protocolos360Movil from "@/assets/projects/protocolos360/movil.webp";
import letraPequenaPartida from "@/assets/projects/letra-pequena/partida.webp";
import letraPequenaMovil from "@/assets/projects/letra-pequena/movil.webp";
import cymInicio from "@/assets/projects/cym-web/inicio.webp";
import cymServicio from "@/assets/projects/cym-web/servicio.webp";
import cymFactura from "@/assets/projects/cym-web/factura.webp";
import cymCosteTrabajador from "@/assets/projects/cym-web/coste-trabajador.webp";
import cymCalendario from "@/assets/projects/cym-web/calendario.webp";
import cymMovil from "@/assets/projects/cym-web/movil.webp";

/**
 * Proyectos del portfolio.
 *
 * Los textos salen de los README de cada carpeta en X:\PABLO\PROYECTO; las capturas son
 * las que generaron sus propias pruebas o, si no había, se sacaron arrancando cada app con
 * datos de ejemplo ficticios (nunca datos reales de clientes). No hay fechas, clientes ni cifras de uso porque
 * no constan en ningún sitio: añádelos tú si quieres mostrarlos.
 *
 * - `visible: false` oculta un proyecto en toda la web (y en el sitemap).
 * - `featured: true` lo destaca en la portada (necesita `image` y estar en `selectedSlugs`).
 * - `notes[].at` coloca la nota sobre la captura (porcentaje desde la esquina superior izquierda).
 */

export type ProjectNote = {
  text: string;
  at?: { x: number; y: number };
};

export type GalleryShot = { src: StaticImageData; alt: string; caption: string; mobile?: boolean };

export type Project = {
  slug: string;
  title: string;
  kinds: ProjectKind[];
  /** Una línea: qué es. */
  summary: string;
  /** Qué problema resuelve y para quién. */
  problem: string;
  features: string[];
  stack: string[];
  /** Notas técnicas que van al margen. */
  notes: ProjectNote[];
  image?: { src: StaticImageData; alt: string };
  /** Más pantallas para el caso de estudio. `mobile`: captura de móvil (se muestra en un marco de teléfono). */
  gallery?: GalleryShot[];
  links: { label: string; href: string }[];
  /** Crédito o aclaración obligatoria que se muestra junto al proyecto. */
  credit?: string;
  featured?: boolean;
  /** Color del escenario de la captura en la portada (sacado de la propia interfaz). */
  tone?: string;
  visible: boolean;
};

export const projects: Project[] = [
  {
    slug: "graduado-social-red",
    featured: true,
    tone: "#1d3a72",
    title: "Graduado Social Red",
    kinds: ["web"],
    summary: "Portal de divulgación laboral: calculadoras, convenios colectivos, sentencias comentadas y novedades del BOE.",
    problem:
      "Reunir en un solo sitio las herramientas y la actualidad que un despacho laboral consulta a diario, con modelos de escritos, checklists y guías listos para usar.",
    features: [
      "Calculadoras laborales: despido, plazos, sueldo neto, finiquito, paro…",
      "Modelos de escritos editables para descargar en Word",
      "Normativa, convenios colectivos y jurisprudencia comentada",
      "Blog con el resumen mensual de novedades",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "GitHub Actions"],
    notes: [
      { text: "Unas 600 páginas que un generador propio crea a partir de un único HTML maestro.", at: { x: 15.3, y: 20 } },
      { text: "Buscador y filtros por tipo de recurso dentro de la propia página.", at: { x: 10.5, y: 62 } },
      { text: "Cada publicación se despliega sola y solo sube los archivos que han cambiado." },
    ],
    image: {
      src: graduadoSocialRedRecursos,
      alt: "Página de recursos de Graduado Social Red: categorías de herramientas, modelos, checklists y guías, un buscador, filtros por tipo y las primeras calculadoras.",
    },
    links: [{ label: "Visitar la web", href: "https://graduadosocialred.es" }],
    gallery: [
      { src: graduadoSocialRedInicio, alt: "Portada de Graduado Social Red con vídeo de fondo y el titular «Divulgación técnica y actualidad jurídica».", caption: "Portada." },
      { src: graduadoSocialRedCalculadora, alt: "Calculadora de indemnización por despido con datos de ejemplo: importes para cada tipo de extinción y el último día para reclamar.", caption: "Calculadora de despido, con datos de ejemplo." },
      { src: graduadoSocialRedNormativa, alt: "Sección Normativa: laboral, convenios, Seguridad Social, prevención, Inspección y extranjería.", caption: "Normativa ordenada por áreas." },
      { src: graduadoSocialRedMovil, alt: "Portada de Graduado Social Red en el móvil.", caption: "Versión móvil.", mobile: true },
    ],
    visible: true,
  },
  {
    slug: "pablo-alarcon",
    title: "Web profesional de Graduado Social",
    kinds: ["web"],
    summary:
      "Mi web como Graduado Social en Elche y Alicante, con calculadoras de despido y finiquito, un contador de plazos y un traductor de nómina.",
    problem:
      "Explicar a trabajadores y empresas, sin letra pequeña, en qué puedo ayudarles con contratos, nóminas, despidos o una inspección, y facilitar que cuenten su caso.",
    features: [
      "Páginas de servicio: despido, reclamación de cantidad, sanciones, Inspección de Trabajo…",
      "Calculadora de indemnización por despido improcedente u objetivo",
      "Calculadora de finiquito y una página específica para empresas",
      "Asistente «¿Qué hago con mi caso?» que orienta sobre plazos y el siguiente paso",
      "Contador de plazos: eliges el caso y la fecha y ves cuántos días quedan y en qué paso estás",
      "Traductor de nómina: qué significa cada concepto del recibo y qué preguntar a la empresa",
      "Formulario de contacto con el asunto ya elegido desde cada servicio",
      "Preguntas frecuentes y datos estructurados para buscadores",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Lenis", "Motion", "Resend"],
    notes: [
      { text: "La calculadora de despido hace la cuenta en el navegador: no se envía ningún dato." },
      {
        text: "Tramo de 45 días antes del 12/02/2012 y topes de 720 y 1.260 días (art. 56 y DT 11.ª ET)."
      },
      { text: "El resultado sale con su desglose: antigüedad computada, salario diario y días de indemnización." },
      { text: "El botón «Revisar mi caso contigo» abre el formulario con el asunto «Despido» ya elegido." },
    ],
    image: {
      src: pabloAlarconInicio,
      alt: "Portada de la web profesional: el titular «Tus derechos laborales, en buenas manos», la presentación de los servicios, los botones «Cuéntame tu caso» y «Llámame» y mi foto a la derecha.",
    },
    links: [{ label: "Visitar la web", href: "https://pablo-alarcon.vercel.app" }],
    gallery: [
      { src: pabloAlarconCalculadora, alt: "Calculadora de indemnización por despido con datos de ejemplo: tipo de despido, fechas y salario a la izquierda, una calculadora en 3D con la cifra y la curva de días a la derecha y, debajo, la indemnización estimada con su desglose.", caption: "Calculadora de despido, con datos de ejemplo." },
      { src: pabloAlarconQueHago, alt: "Asistente «¿Qué hago con mi caso?»: tres preguntas para orientar plazos y siguiente paso.", caption: "Asistente «¿Qué hago con mi caso?»." },
      { src: pabloAlarconNomina, alt: "Traductor de nómina: se marcan los conceptos del recibo y se explica cada uno.", caption: "Traductor de nómina." },
      { src: pabloAlarconMovil, alt: "Portada de la web profesional en el móvil.", caption: "Versión móvil.", mobile: true },
    ],
    visible: true,
  },
  {
    slug: "a-pie-de-tierra",
    featured: true,
    tone: "#7a5a36",
    title: "A Pie de Tierra",
    kinds: ["web"],
    summary:
      "Web de una bodega de garnacha del valle del Alberche que cuenta, al hacer scroll, el viaje del vino desde la tierra hasta la copa.",
    problem:
      "Presentar una bodega pequeña y sus vinos con una experiencia a la altura de su producto, en español e inglés, y dar a distribuidores y restaurantes las fichas técnicas listas para descargar.",
    features: [
      "Portada narrativa: la viña crece, se vendimia y la botella se descorcha y sirve una copa mientras bajas",
      "Fichas de cada vino con descarga en PDF, fotos de botella y logotipos para profesionales",
      "Mapa interactivo que acerca del valle al pueblo y a cada parcela, galería de fotos y vídeo con subtítulos",
      "Español e inglés en 29 páginas, con datos estructurados para buscadores",
      "Aviso de mayoría de edad y versión sin animaciones para quien prefiere menos movimiento",
    ],
    stack: ["Astro", "TypeScript", "GSAP", "ScrollTrigger", "Lenis", "Canvas", "Cloudflare Workers"],
    notes: [
      {
        text: "Escenas fijadas con GSAP ScrollTrigger y scroll suave con Lenis: todo se puede recorrer hacia atrás."
      },
      { text: "Versión en inglés completa, con hreflang entre cada pareja de páginas." },
      { text: "El vino que cae en la copa se dibuja en canvas según el tiempo de vertido: caída, volumen y ondas." },
      { text: "Sitio estático: sin servidor, cookies ni analítica, y con cabeceras de seguridad propias." },
    ],
    image: {
      src: aPieDeTierraVinos,
      alt: "Página «Los vinos» de A Pie de Tierra: fichas de El Surco, El Surco Blanco y Fuerza Bruta con cada botella sobre una ilustración, sus sellos de puntuación Parker y la zona de cada vino.",
    },
    links: [],
    gallery: [
      { src: aPieDeTierraLabranza, alt: "Escena «Labranza» de la portada: la cepa dibujada crece con el scroll junto a una foto de la viña.", caption: "La viña crece con el scroll: cada escena es un momento del año." },
      { src: aPieDeTierraVendimia, alt: "Escena «Con el fresco» de la portada: vendimia al amanecer con un tractor cargado de cajas de uva.", caption: "Vendimia: fotos de la bodega a pantalla completa." },
      { src: aPieDeTierraCrianza, alt: "Escena de bodega: la cifra «6–8 meses» de crianza en roble francés y castaño asturiano sobre fondo color vino.", caption: "Tipografía de gran formato para los datos de la bodega." },
      { src: aPieDeTierraMovil, alt: "Portada de A Pie de Tierra en el móvil.", caption: "Versión móvil.", mobile: true },
    ],
    credit: "Fotografías, etiquetas y logotipos: Bodega A Pie de Tierra S.L.",
    visible: true,
  },
  {
    slug: "pdf-studio",
    featured: true,
    tone: "#e0522b",
    title: "PDF Studio Local",
    kinds: ["escritorio", "local"],
    summary: "Editor PDF de escritorio, local y privado.",
    problem:
      "Editar, firmar, convertir y proteger documentos con datos personales sin enviarlos a un servicio en la nube. Sin cuentas, sin nube y sin telemetría.",
    features: [
      "Edición directa del texto del PDF, anotaciones e imágenes",
      "Unir, separar, extraer, rotar y reordenar páginas",
      "Conversión a Word, Excel, PowerPoint, HTML e imágenes",
      "OCR local en español e inglés con PDF buscable",
      "Firma visual y firma digital con certificado .p12/.pfx",
      "Cifrado AES-256 y redacción permanente de datos sensibles",
      "Comparación de versiones y operaciones por lotes",
    ],
    stack: ["Electron", "React", "TypeScript", "Vite", "pdf-lib", "MuPDF", "PDF.js", "Tesseract.js", "Vitest"],
    notes: [
      { text: "OCR con Tesseract en local, en español e inglés.", at: { x: 2.9, y: 41 } },
      { text: "Separar, unir y reordenar páginas con pdf-lib y MuPDF.", at: { x: 86, y: 52.5 } },
      { text: "El documento se procesa en el equipo: nunca sale hacia un servidor.", at: { x: 5.5, y: 98.2 } },
    ],
    image: {
      src: pdfStudioOrganizar,
      alt: "PDF Studio Local con un contrato de ejemplo con datos ficticios: barra de herramientas a la izquierda, miniaturas de páginas, el documento en el centro y el panel para organizar páginas a la derecha.",
    },
    links: [],
    gallery: [
      { src: pdfStudioComentar, alt: "Panel «Comentar» de PDF Studio: resaltar, subrayar, notas, formas y estilo.", caption: "Comentarios y dibujo sobre el PDF." },
      { src: pdfStudioFirmar, alt: "Panel «Firmar»: firma visual dibujada, escrita o desde imagen, y firma digital con certificado.", caption: "Firma visual y digital con certificado." },
      { src: pdfStudioOcr, alt: "Panel «OCR»: idiomas del documento, resolución de análisis y páginas con texto.", caption: "OCR local en español e inglés." },
      { src: pdfStudioProteger, alt: "Panel «Proteger»: contraseña de apertura, permisos y redacción.", caption: "Cifrado y permisos." },
      { src: pdfStudioOscuro, alt: "PDF Studio en tema oscuro con el contrato de ejemplo abierto.", caption: "Tema oscuro." },
    ],
    visible: true,
  },
  {
    slug: "protocolos360",
    title: "PROTOCOLOS360",
    kinds: ["web", "local"],
    summary: "Genera los protocolos y la documentación laboral de una empresa a partir de un cuestionario, en PDF y Word.",
    problem:
      "Una empresa necesita protocolo de acoso, registro retributivo, desconexión digital, plan de igualdad… y cada documento depende de su plantilla, su sector y su convenio. La aplicación pregunta lo necesario y redacta cada documento adaptado, con la normativa citada.",
    features: [
      "17 documentos: acoso, LGTBI, desconexión digital, teletrabajo, registro retributivo, plan de igualdad, canal de denuncias…",
      "Cuestionario guiado que reutiliza los datos de la empresa y se guarda solo",
      "Diagnóstico de qué documentos son obligatorios para cada empresa y por qué",
      "Control de calidad de cada documento y comparación entre versiones, palabra a palabra",
      "PDF con índice y campos rellenables, y Word con los mismos estilos",
      "Varias empresas y equipos con roles, pensada también para asesorías",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Vitest", "Playwright"],
    notes: [
      { text: "Redacta con plantillas jurídicas propias, sin IA: la mejora con Claude es opcional." },
      { text: "Los preceptos que cita salen del texto consolidado del BOE, y avisa cuando una norma cambia." },
      { text: "Las respuestas y los documentos se guardan cifrados." },
      { text: "No sustituye la revisión profesional: un documento no consta como aprobado o firmado sin registrar esa actuación." },
    ],
    image: {
      src: protocolos360Catalogo,
      alt: "Pantalla «Crear nuevo documento» con una empresa ficticia: catálogo de protocolos, cada uno con su código y una etiqueta que dice si es obligatorio para esa empresa.",
    },
    links: [],
    gallery: [
      { src: protocolos360Documento, alt: "Documento generado para una empresa ficticia: botones de descarga en PDF y Word, vista previa, estado de tramitación y control de calidad.", caption: "Documento generado, con su control de calidad y su tramitación." },
      { src: protocolos360Normativa, alt: "Biblioteca normativa: leyes que usa la aplicación, con su estado de vigencia y enlace al texto oficial.", caption: "Biblioteca normativa con enlace al texto oficial." },
      { src: protocolos360Movil, alt: "Ficha de un documento en el móvil.", caption: "Versión móvil.", mobile: true },
    ],
    visible: true,
  },
  {
    slug: "pabloku",
    featured: true,
    tone: "#a8323e",
    title: "Caso Dodi",
    kinds: ["juego", "web", "pwa"],
    summary: "Juego web de deducción con aspecto de expediente policial: colocas a cada sospechoso en el plano y descubres al culpable.",
    problem:
      "Un puzle de lógica para jugar en el navegador, también sin conexión, con un caso nuevo cada día y clasificación opcional.",
    features: [
      "Casos por épocas con distintos niveles de dificultad",
      "Modos clásico, contrarreloj y práctica, y el especial «Un testigo miente»",
      "Pistas con coste en la puntuación y modo notas",
      "Caso del día con clasificación opcional",
      "Funciona sin conexión e instalable como aplicación",
    ],
    stack: ["React", "TypeScript", "Vite", "Zustand", "Tailwind CSS", "Supabase", "Vitest", "Playwright"],
    notes: [
      { text: "Cada pista resta puntuación: el jugador decide cuándo pedirla.", at: { x: 90.5, y: 25.2 } },
      { text: "El tablero lo valida un motor de reglas propio, con pruebas unitarias.", at: { x: 54, y: 43 } },
      { text: "La clasificación del caso del día se valida en el servidor." },
    ],
    image: {
      src: pablokuPartida,
      alt: "Partida de Caso Dodi, «Muerte en el Hospital San Rafael»: fichas de sospechosos a la izquierda, plano del hospital por salas en el centro y, a la derecha, pistas, notas y el botón para acusar al culpable.",
    },
    links: [{ label: "Jugar", href: "https://quien-ha-matado-a-dodi.vercel.app" }],
    gallery: [
      { src: pablokuInicio, alt: "Portada de Caso Dodi: expediente con los modos de juego y un plano de ejemplo clavado en un corcho.", caption: "Portada con los modos de juego." },
      { src: pablokuPartidaMovil, alt: "Partida de Caso Dodi en el móvil: plano de un parque de atracciones y las fichas de sospechosos abajo.", caption: "Partida en el móvil.", mobile: true },
      { src: pablokuMovil, alt: "Portada de Caso Dodi en el móvil.", caption: "Portada en el móvil.", mobile: true },
    ],
    credit: "Basado en Murdoku, el puzle de asesinatos creado por Manuel Garand.",
    visible: true,
  },
  {
    slug: "jarvis",
    featured: true,
    tone: "#2563eb",
    title: "JARVIS",
    kinds: ["pwa", "local"],
    summary: "Asistente personal que corre en mi ordenador y se usa desde el móvil como app instalable.",
    problem:
      "Tener en un solo sitio la agenda, las finanzas, los documentos y el correo, con un asistente que trabaja en local: un modelo instalado en el propio ordenador, y la nube solo si la activo.",
    features: [
      "Chat por voz y por texto con un modelo local (Ollama)",
      "Memoria revisable: lo que deduce del chat queda «sin confirmar» hasta que lo aprueba",
      "Agenda, tareas, viajes y lista de la compra",
      "Finanzas con importación de extractos en CSV o Excel y vista previa antes de guardar",
      "Documentos con OCR local y búsqueda dentro del texto",
      "Correo y Telegram: enviar siempre lo confirma el usuario",
      "Copias de seguridad nocturnas que se comprueban",
    ],
    stack: ["Python", "FastAPI", "SQLite", "React", "TypeScript", "Vite", "Ollama", "Tailscale"],
    notes: [
      { text: "Pulsa el núcleo para hablar o escribe: Jarvis responde hablando y vuelve a escuchar.", at: { x: 45.5, y: 31 } },
      { text: "Estado del servidor y de la base de datos, siempre a la vista.", at: { x: 80.5, y: 64 } },
      { text: "Cada cuenta se crea desde la consola: no hay registro público." },
    ],
    image: {
      src: jarvisInicio,
      alt: "Inicio de JARVIS en modo oscuro con un usuario y datos de demostración: saludo, núcleo de voz, campo para escribir, las citas de hoy, el resumen de finanzas y el estado del servidor.",
    },
    links: [],
    gallery: [
      { src: jarvisFinanzas, alt: "Finanzas de JARVIS con datos de demostración: gastos, ingresos, balance, gasto por categoría y por día y presupuestos.", caption: "Finanzas, con datos de demostración." },
      { src: jarvisAgenda, alt: "Agenda de JARVIS con datos de demostración: citas del día, huecos libres, tareas, recordatorios y objetivos.", caption: "Agenda, tareas y objetivos." },
      { src: jarvisMovil, alt: "Inicio de JARVIS en el móvil: núcleo de voz y citas de hoy, con datos de demostración.", caption: "Inicio en el móvil.", mobile: true },
      { src: jarvisFinanzasMovil, alt: "Finanzas de JARVIS en el móvil con datos de demostración.", caption: "Finanzas en el móvil.", mobile: true },
    ],
    visible: true,
  },
  {
    slug: "trading-simulator-pro",
    featured: true,
    tone: "#13a874",
    title: "Trading Simulator Pro",
    kinds: ["web", "pwa"],
    summary: "Simulador de bolsa personal con dinero ficticio: órdenes, cartera, estadísticas y precios de fuentes gratuitas.",
    problem:
      "Practicar la compra y venta de activos sin arriesgar nada. Cada operación se ejecuta de forma virtual, y el precio y la calidad del dato se muestran siempre a la vista.",
    features: [
      "Órdenes de mercado, límite, stop, Stop Loss y Take Profit",
      "Cartera, historial y estadísticas de rendimiento y riesgo",
      "Gráficos con temporalidades de 1 minuto a 1 mes e indicadores",
      "Calidad del dato visible: tiempo real, retrasado u obsoleto; lo obsoleto nunca se opera",
      "Alertas, noticias, calendario de mercados, backtesting y repetición de sesiones",
    ],
    stack: ["TypeScript", "React", "Vite", "Cloudflare Workers", "Hono", "Supabase", "decimal.js", "Vitest", "Playwright"],
    notes: [
      {
        text: "Captura del modo local: los precios son de prueba. En la versión real salen de fuentes gratuitas.",
        at: { x: 35, y: 23 },
      },
      { text: "El navegador nunca envía el precio de una ejecución: lo obtiene el servidor en ese momento.", at: { x: 74, y: 17 } },
      { text: "Todo el efectivo y las posiciones se mueven en una función SQL con bloqueo; todas las tablas tienen RLS." },
    ],
    image: {
      src: tradingSimulatorProFicha,
      alt: "Ficha de Apple (AAPL) en Trading Simulator Pro: precio, compra y venta, botones Comprar y Vender y gráfico de velas diario con volumen. Datos de prueba del modo local.",
    },
    links: [],
    gallery: [
      { src: tradingSimulatorProPanel, alt: "Panel con valor total, efectivo, invertido y la evolución de la cartera frente al S&P 500. Datos de prueba.", caption: "Panel: la cartera frente al S&P 500." },
      { src: tradingSimulatorProCartera, alt: "Cartera con posiciones abiertas en AAPL, MSFT y NVDA y gráficos de reparto por activo, sector y categoría. Datos de prueba.", caption: "Cartera y reparto del riesgo." },
      { src: tradingSimulatorProEstadisticas, alt: "Estadísticas y riesgo: rentabilidad diaria en barras verdes y rojas. Datos de prueba.", caption: "Estadísticas de rendimiento y riesgo." },
      { src: tradingSimulatorProMovil, alt: "Ficha de Apple en el móvil, con los botones Comprar y Vender y la barra de navegación inferior. Datos de prueba.", caption: "Versión móvil instalable.", mobile: true },
    ],
    visible: true,
  },
  {
    slug: "lexlaboral",
    title: "LEXLABORAL",
    kinds: ["web"],
    summary: "Simulador práctico de Derecho del Trabajo y Procedimiento Laboral.",
    problem:
      "Practicar con expedientes ficticios el trabajo profesional de un graduado social: entrevista, análisis, cálculos, prueba, conciliación, demanda, vista y sentencia simulada.",
    features: [
      "Doce expedientes completos con decisiones y consecuencias",
      "Motor de simulación local por fases",
      "Evaluación transparente sin IA, con rúbricas",
      "Modos aprendizaje, examen y estudio",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "IndexedDB", "Vitest", "Playwright"],
    notes: [
      { text: "Sin claves ni servicios de IA en tiempo de ejecución: todo se evalúa en el navegador." },
      { text: "El progreso se guarda en el propio navegador (IndexedDB)." },
    ],
    image: {
      src: lexlaboralShot,
      alt: "Expediente abierto en LEXLABORAL: fases de la tramitación a la izquierda y la entrevista inicial con el cliente, con las preguntas disponibles, a la derecha.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "jurisprudencia",
    title: "Jurisprudencia social",
    kinds: ["local"],
    summary: "Base de conocimiento privada sobre las crónicas de jurisprudencia de la Sala Cuarta del Tribunal Supremo.",
    problem:
      "Consultar años de crónicas en PDF sin perder la referencia exacta: cada respuesta lleva a la página del PDF con el pasaje resaltado, y lo que no consta en la fuente se dice.",
    features: [
      "Importación de colecciones de PDF sin modificar los originales",
      "Detección de resoluciones citadas, ECLI y citas normativas",
      "Búsqueda híbrida con explicación de cada resultado",
      "Asistente que responde solo con pasajes del corpus y citas verificables",
      "Revisión humana de los datos dudosos, con registro de decisiones",
      "Dosieres en DOCX, PDF y Markdown",
    ],
    stack: ["Python", "FastAPI", "PyMuPDF", "Búsqueda semántica local"],
    notes: [
      { text: "Lo dudoso va a una cola de revisión: nada se corrige sin intervención humana.", at: { x: 12.5, y: 39.5 } },
      { text: "Cada decisión queda registrada.", at: { x: 47.5, y: 44.7 } },
      { text: "Funciona sin Internet y sin conectores a fuentes externas.", at: { x: 10, y: 63 } },
    ],
    image: {
      src: jurisprudenciaShot,
      alt: "Pantalla de revisión de Jurisprudencia social con el menú lateral y tablas de incidencias detectadas en documentos, páginas y resoluciones.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "localpdf",
    title: "LocalPDF",
    kinds: ["web", "local"],
    summary: "Aplicación web local para unir, dividir, convertir, firmar y comprimir PDF.",
    problem:
      "Las operaciones habituales con PDF sin subir los documentos a Internet: casi todo ocurre en el navegador y el resto en un servidor local que solo escucha en el propio equipo.",
    features: [
      "Unir, dividir, organizar y comprimir",
      "Editar, firmar y proteger",
      "Lanzador con acceso directo en Windows",
    ],
    stack: ["Next.js", "React", "TypeScript", "pdf-lib", "MuPDF", "PDF.js", "Vitest"],
    notes: [{ text: "El servidor auxiliar solo escucha en 127.0.0.1." }],
    image: {
      src: localpdfShot,
      alt: "Portada de LocalPDF con el titular «Todas tus herramientas PDF en un solo lugar» y una zona para soltar archivos que se leen en el propio navegador.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "jobpilot",
    title: "JobPilot AI",
    kinds: ["web"],
    summary: "Copiloto de búsqueda de empleo.",
    problem:
      "Analiza el currículum, importa ofertas, estima la compatibilidad, adapta el CV a cada oferta sin inventar datos y organiza las candidaturas.",
    features: [
      "Análisis de currículum y compatibilidad con ofertas",
      "Adaptación del CV sin inventar datos",
      "Borradores de cartas de presentación",
      "Seguimiento de candidaturas y recordatorios",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "Claude API", "Vitest", "Playwright"],
    notes: [{ text: "Interfaz preparada para varios idiomas." }],
    image: {
      src: jobpilotShot,
      alt: "Portada de JobPilot AI con un ejemplo de análisis de compatibilidad entre un CV y una oferta: puntuación, requisitos demostrados, por confirmar y ausentes.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "web-boda",
    title: "Web de boda",
    kinds: ["web"],
    summary: "Web de boda con invitación, cuenta atrás, confirmación de asistencia y panel para los novios.",
    problem:
      "Dar a los invitados todo lo de la boda en un solo sitio —el día, la finca, las mesas y la confirmación— y a los novios, un panel con el estado de las respuestas, los menús y las alergias.",
    features: [
      "Invitación con cuenta atrás, historia, horarios y finca, en español e inglés",
      "Enlace personal por invitado: lo saluda por su nombre y le marca su mesa",
      "Confirmación de asistencia con menú, alergias, niños y autobús",
      "Subida de fotos desde un código QR en las mesas",
      "Panel de los novios con resumen, invitados, mesas y exportación a Excel y PDF para el catering",
      "Modo sin conexión",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "framer-motion"],
    notes: [
      { text: "Los invitados de la captura son datos de prueba ficticios.", at: { x: 36, y: 53 } },
      { text: "De momento funciona solo en local: los datos se guardan en el navegador del equipo." },
    ],
    image: {
      src: webBodaShot,
      alt: "Panel de los novios con datos de prueba: total de invitados, confirmados, pendientes, niños y autobuses, menús, alergias y últimas respuestas.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "all4plans",
    title: "All4Plans",
    kinds: ["movil"],
    summary: "App móvil para organizar planes y viajes en grupo, con el reparto de gastos incluido.",
    problem:
      "Organizar un plan o un viaje entre varias personas sin hojas de cálculo: itinerario, listas y logística en un sitio, y cada gasto repartido entre el grupo.",
    features: [
      "Itinerario, listas y logística del plan",
      "Reparto de gastos estilo Tricount: quién debe a quién",
      "Invitaciones por enlace y entrada con Google o con correo",
      "Anotar gastos y ver el plan también sin cobertura",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "Vitest"],
    notes: [
      { text: "«Apuntar un gasto» funciona sin correo gracias a la entrada como invitado." },
      { text: "Las migraciones y las reglas de seguridad por filas se prueban contra un Postgres real." },
    ],
    image: {
      src: all4plansShot,
      alt: "Pantalla de acceso de All4Plans: el titular «Los planes del grupo y las cuentas, en el mismo sitio», entrada con Google o con correo y los accesos a itinerario, listas, cuentas y coches.",
    },
    links: [],
    credit: "Proyecto en colaboración con otro desarrollador.",
    visible: true,
  },
  {
    slug: "pricepilot",
    title: "PricePilot",
    kinds: ["movil"],
    summary: "Comparador de precios para Android: «Nunca compres caro».",
    problem:
      "Saber si un precio es buena oferta de verdad. Compara un producto entre tiendas y, cuando hay datos suficientes, puntúa la oferta; si no los hay, lo dice en lugar de inventar una comparación.",
    features: [
      "Búsqueda por texto o por descripción, y escaneo de códigos",
      "Categorías, mejores oportunidades y favoritos",
      "Puntuación de la oferta frente a su historial de precios",
      "Versión de demostración: productos y precios no son reales hasta conectar fuentes de verdad",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "Vitest"],
    notes: [
      { text: "Los datos de demostración van marcados en pantalla; una compilación de producción no los carga.", at: { x: 35, y: 21 } },
      { text: "El plan descarta rastrear webs de tiendas: solo fuentes oficiales, feeds de afiliación y datos abiertos." },
      { text: "Sin historial suficiente no hay puntuación: el detector se abstiene y lo dice." },
    ],
    image: {
      src: pricepilotShot,
      alt: "Inicio de PricePilot en modo oscuro: buscador, aviso de datos de demostración, categorías y las mejores oportunidades con su puntuación.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "clasificador",
    title: "Clasificador de notificaciones",
    kinds: ["local"],
    summary: "Lee notificaciones de LexNET, sedes electrónicas y correo, y calcula los plazos.",
    problem:
      "Extrae organismo, tipo de acto, cliente, expediente, plazo y señalamientos de cada notificación y los ordena por urgencia en una web local.",
    features: [
      "Entrada por arrastre, carpeta vigilada o correo IMAP",
      "Cálculo de vencimientos con festivos configurables",
      "Vista por cliente con su historial",
    ],
    stack: ["Node.js", "Claude API", "IMAP"],
    notes: [{ text: "El correo solo se lee: no marca mensajes como leídos ni borra nada." }],
    image: {
      src: clasificadorShot,
      alt: "Bandeja de notificaciones con datos ficticios: contadores por urgencia y una lista ordenada por vencimiento con organismo, expediente y qué hay que hacer.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "actas",
    title: "Actas de reunión",
    kinds: ["pwa", "local"],
    summary: "Graba, transcribe y resume reuniones con clientes.",
    problem:
      "Convertir una reunión en un acta: el audio se transcribe en local y solo la transcripción y las notas se envían para redactar el resumen.",
    features: ["Grabación y transcripción local", "Acta estructurada a partir de la transcripción", "Instalable y con datos en el dispositivo"],
    stack: ["JavaScript", "Whisper en local", "IndexedDB", "Claude API"],
    notes: [{ text: "El audio del cliente no sale del equipo." }],
    image: {
      src: actasShot,
      alt: "Reunión de ejemplo en Actas: notas del profesional a la izquierda y el acta generada a la derecha, con plazos, tareas y puntos clave.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "elementos-esenciales",
    title: "Elementos esenciales del contrato",
    kinds: ["local"],
    summary: "Herramienta para cumplir el deber de información del RD 723/2026.",
    problem:
      "Preparar el documento informativo de los elementos esenciales del contrato y avisar de los plazos de entrega, introduciendo los datos de cada empresa una sola vez.",
    features: [
      "Semáforo de cumplimiento por apartado",
      "Documento informativo y comunicación de modificaciones",
      "Funciona abriendo un archivo, sin instalación",
    ],
    stack: ["JavaScript", "HTML", "CSS"],
    notes: [{ text: "Los datos se guardan solo en el navegador del equipo." }],
    image: {
      src: elementosEsencialesShot,
      alt: "Panel de cumplimiento con datos de ejemplo: contadores de empresas, contratos e incidencias y la lista de tareas y alertas por persona.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "mi-dia",
    title: "Mi Día",
    kinds: ["pwa"],
    summary: "Aplicación personal para el móvil: calendario, tareas, finanzas, notas y un asistente.",
    problem:
      "Reunir en una sola app instalable lo que suele estar repartido en muchas: calendario sincronizado con Google, finanzas personales, notas, deporte y más.",
    features: [
      "Calendario sincronizado con Google Calendar",
      "Finanzas personales con importación de movimientos bancarios",
      "Sincronización entre dispositivos y copia en Google Drive",
      "Bloqueo con huella",
    ],
    stack: ["JavaScript", "PWA", "Google APIs", "Supabase", "Claude API"],
    notes: [{ text: "Sin compilación: HTML, CSS y JavaScript estáticos." }],
    image: {
      src: miDiaShot,
      alt: "Pantalla de inicio de Mi Día con datos de ejemplo: agenda del día, recordatorios y racha de deporte.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "reaccion-inversa",
    title: "Reacción inversa",
    kinds: ["web"],
    summary: "Puzle diario para el navegador: adivina qué bola se lanzó para provocar la reacción en cadena.",
    problem:
      "Un puzle de lógica con un reto nuevo cada día, en tres intentos, y un generador que comprueba que solo un lanzamiento produce el tablero final.",
    features: [
      "Reto diario con racha y opción de compartir el resultado",
      "Modo práctica para seguir jugando fuera del reto",
      "Bolas que chocan, muros, flechas, hoyos y bombas que explotan en cadena",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Node.js (node:test)"],
    notes: [
      { text: "Sin dependencias: HTML, CSS y módulos de JavaScript." },
      { text: "La semilla de cada puzle es la fecha del reto, así todos juegan el mismo tablero." },
      { text: "Las pruebas del motor comprueban las reglas y que cada puzle tenga solución única." },
    ],
    image: {
      src: reaccionInversaShot,
      alt: "Reto del día de Reacción inversa: arriba, cómo acabó el tablero con las bolas y los huecos; abajo, el tablero inicial, donde hay que tocar la bola que se movió.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "letra-pequena",
    title: "Letra pequeña",
    kinds: ["juego", "local"],
    summary: "Juego diario: adivina a qué norma del BOE pertenece un artículo con palabras tapadas.",
    problem:
      "Repasar legislación sin que parezca estudiar: cada día, un artículo real con parte del texto oculto y seis intentos para acertar la norma.",
    features: [
      "Un artículo distinto cada día, con 365 ya preparados",
      "Cada fallo desbloquea una pista nueva: tipo y año, iniciales, número oficial…",
      "Racha, estadísticas y resultado para compartir",
      "Enlace a la norma en el BOE para comprobar la respuesta",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Node.js"],
    notes: [
      { text: "Los textos son fragmentos literales de la legislación consolidada del BOE, descargados con un script." },
      { text: "Funciona abriendo un archivo: sin servidor ni instalación." },
    ],
    image: {
      src: letraPequenaPartida,
      alt: "Partida empezada de Letra pequeña: un artículo con palabras tapadas, las pistas desbloqueadas y dos intentos fallidos.",
    },
    links: [],
    gallery: [{ src: letraPequenaMovil, alt: "Partida de Letra pequeña en el móvil.", caption: "Versión móvil.", mobile: true }],
    visible: true,
  },
  {
    slug: "panel-visitas",
    title: "Panel de visitas de la web",
    kinds: ["local"],
    summary: "Panel personal que cruza Google Search Console y Analytics para ver cómo llegan visitas a la web y qué publicar después.",
    problem:
      "Saber cada día si la web aparece en Google, qué páginas conviene publicar o mejorar y si una caída coincide con una tanda de publicaciones, sin entrar en varios paneles distintos.",
    features: [
      "Evolución diaria de las veces que la web aparece en Google",
      "Páginas del sitemap publicadas cada día frente a las caídas",
      "Lista «Qué hacer ahora»: publicar, mejorar o revisar, por rentabilidad",
      "Origen de las visitas y aviso de caída",
    ],
    stack: ["Node.js", "Google Search Console", "Google Analytics", "HTML"],
    notes: [
      { text: "Genera una página HTML que se abre en el navegador, sin servidor propio." },
      { text: "Las cifras reales se leen con una cuenta de servicio de Google; la captura usa datos de ejemplo." },
    ],
    image: {
      src: panelVisitasShot,
      alt: "Panel de visitas con datos de ejemplo: titular con los clics desde Google, tres cifras clave, un aviso de datos de ejemplo y la gráfica diaria de apariciones en Google con las publicaciones del sitemap debajo.",
    },
    links: [],
    visible: true,
  },
  {
    slug: "control-fijos-discontinuos",
    title: "Control de fijos discontinuos",
    kinds: ["web", "local"],
    summary: "Censo de trabajadores fijos discontinuos con sus periodos de trabajo, alertas y llamamientos por antigüedad.",
    problem:
      "Llevar a los fijos discontinuos de cada empresa con sus periodos de actividad e IT, ver quién se acerca al límite de días y hacer el llamamiento por orden de antigüedad.",
    features: [
      "Censo por empresa con estado activo, inactivo o en IT",
      "Periodos de trabajo e incapacidad temporal de cada trabajador",
      "Cómputo de días de los últimos 12 meses con vacaciones proporcionales y alerta a partir de 255",
      "Aviso de los trabajadores que llevan 6 meses o más sin llamamiento",
      "Bolsa de llamamiento ordenada por antigüedad y cartas de llamamiento en PDF",
      "Gráfica de trabajadores activos en los últimos 12 meses",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Dexie (IndexedDB)", "date-fns", "Recharts", "jsPDF"],
    notes: [
      { text: "Los datos se guardan en el navegador (IndexedDB): no hay servidor." },
      { text: "Las cartas de llamamiento se generan en el propio navegador con jsPDF." },
    ],
    links: [],
    visible: true,
  },
  {
    slug: "resumen-boe",
    title: "Resumen diario del BOE",
    kinds: ["local"],
    summary: "Lee el BOE de cada día, se queda con lo laboral y lo envía por correo.",
    problem:
      "No perderse nada del BOE que afecte a una asesoría laboral: cada día deja una página con lo que interesa y avisa si se publica un convenio que aplica a algún cliente.",
    features: [
      "Lectura del sumario con la API de datos abiertos del BOE",
      "Una página HTML por día y un índice",
      "Cruce con los convenios colectivos de los clientes a partir del Excel del despacho",
      "Envío por correo solo de los días que traen contenido",
      "Rehace una fecha concreta o los últimos días que falten",
    ],
    stack: ["Node.js", "API de datos abiertos del BOE", "nodemailer", "xlsx"],
    notes: [
      { text: "Si el Excel de convenios no está disponible, lo avisa y sigue en lugar de fallar." },
      { text: "Las fechas se calculan en hora de Madrid." },
    ],
    links: [],
    visible: true,
  },
  {
    slug: "panel-proyectos",
    title: "Panel de proyectos",
    kinds: ["local"],
    summary: "Página que reúne el estado de mis repositorios, la cuota de GitHub Actions y las renovaciones del hosting.",
    problem:
      "Ver de un vistazo qué repositorios tienen actividad, cuántos minutos de GitHub Actions quedan en el mes y qué renovación vence pronto, sin entrar en varios paneles.",
    features: [
      "Estado y actividad reciente de los repositorios de GitHub",
      "Minutos de GitHub Actions consumidos frente a la cuota, con aviso por porcentaje",
      "Despliegues recientes",
      "Aviso de las renovaciones del hosting con antelación",
    ],
    stack: ["Node.js", "API de GitHub", "HTML"],
    notes: [
      { text: "Lee la API de GitHub con la sesión de gh y reintenta si la red corta." },
      { text: "Genera una página HTML estática que se abre en el navegador." },
    ],
    links: [],
    visible: true,
  },
  {
    slug: "cym-web",
    title: "Web corporativa de una asesoría",
    kinds: ["web"],
    summary: "Web corporativa de una asesoría fiscal, laboral y contable.",
    problem:
      "Renovar la web de una asesoría con décadas de trayectoria: contenido ordenado por áreas, equipo, actualidad y un formulario de contacto, sin perder las direcciones de la web anterior.",
    features: [
      "Páginas de servicio con preguntas frecuentes",
      "Equipo por departamentos y sección de actualidad",
      "Formulario con validación y protección frente a spam",
      "Redirecciones permanentes desde la web anterior",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "Resend"],
    notes: [
      { text: "Analítica solo tras el consentimiento; sin él no se carga." },
      { text: "Transiciones entre páginas con View Transitions de React." },
    ],
    image: {
      src: cymInicio,
      alt: "Portada de la web de la asesoría C&M: «Asesoría fiscal, laboral y contable en Elche», sobre una foto de una mano firmando documentos.",
    },
    links: [],
    gallery: [
      { src: cymServicio, alt: "Página del servicio de asesoría laboral: cabecera con botón de consulta y teléfono, índice por pasos y resumen del servicio.", caption: "Página de servicio con índice por pasos." },
      { src: cymFactura, alt: "Calculadora de factura con IVA y retención: base imponible, tipo de IVA y de IRPF, y la factura de ejemplo con el total y adónde va cada euro.", caption: "Calculadora de factura con IVA y retención." },
      { src: cymCosteTrabajador, alt: "Calculadora del coste de un trabajador: salario bruto anual, tipo de contrato y grupo de cotización, con el coste total para la empresa y su desglose.", caption: "Coste de un trabajador para la empresa." },
      { src: cymCalendario, alt: "Calendario fiscal: filtro por tipo de contribuyente, botón para añadir los plazos al calendario y lista de próximos vencimientos.", caption: "Calendario fiscal filtrado por contribuyente." },
      { src: cymMovil, alt: "Portada de la web de la asesoría en el móvil, con botones de llamar y WhatsApp.", caption: "Versión móvil.", mobile: true },
    ],
    visible: true,
  },

];

export const visibleProjects = projects.filter((p) => p.visible);
/** Proyectos destacados en la portada, en este orden. */
export const selectedSlugs = [
  "a-pie-de-tierra",
  "pdf-studio",
  "trading-simulator-pro",
  "graduado-social-red",
  "jarvis",
  "pabloku",
];

export const featuredProjects = selectedSlugs
  .map((slug) => visibleProjects.find((p) => p.slug === slug))
  .filter((p): p is Project => !!p && p.featured === true && !!p.image);

export function getProject(slug: string) {
  return visibleProjects.find((p) => p.slug === slug);
}
