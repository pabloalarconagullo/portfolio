/**
 * Servicios y proceso de trabajo.
 *
 * PROPUESTO: redactado a partir de los proyectos publicados. Cambia lo que no describa
 * exactamente cómo trabajas. `examples` enlaza con proyectos de content/projects.ts (por su
 * `slug`); solo se muestran los que estén visibles. El primero con captura ilustra el servicio.
 */

export type Service = {
  id: string;
  title: string;
  /** Qué problema resuelve. */
  problem: string;
  /** Para quién es. */
  audience: string;
  /** Qué puedo desarrollar. */
  builds: string[];
  /** Qué aporta al negocio. */
  value: string;
  examples: string[];
};

export const services: Service[] = [
  {
    id: "webs",
    title: "Webs profesionales y corporativas",
    problem: "Tu negocio no se explica bien en Internet, o la web que tienes no trae contactos.",
    audience: "Profesionales, despachos, comercios y pymes.",
    builds: [
      "Webs corporativas y de servicios, en uno o varios idiomas",
      "Experiencias visuales con animación al hacer scroll",
      "SEO técnico, datos estructurados y formularios conectados",
    ],
    value: "Una web rápida y clara que cuenta lo que haces y convierte visitas en contactos.",
    examples: ["a-pie-de-tierra", "pablo-alarcon", "graduado-social-red"],
  },
  {
    id: "aplicaciones",
    title: "Aplicaciones web a medida",
    problem: "La hoja de cálculo o el programa genérico ya no dan más de sí.",
    audience: "Equipos con un flujo de trabajo propio que ninguna herramienta estándar cubre.",
    builds: [
      "Paneles con cuentas de usuario, permisos y base de datos",
      "Cálculos, reglas de negocio y validaciones en el servidor",
      "Exportación a Excel y PDF",
    ],
    value: "Una herramienta pensada para tu forma de trabajar, no al revés.",
    examples: ["trading-simulator-pro", "web-boda", "control-fijos-discontinuos"],
  },
  {
    id: "automatizacion",
    title: "Automatización de procesos",
    problem: "Horas cada semana en tareas repetitivas: leer, copiar, clasificar, avisar.",
    audience: "Despachos y empresas con mucho papeleo y plazos.",
    builds: [
      "Lectura y clasificación automática de documentos y correos",
      "Cálculo de plazos y avisos por correo",
      "Informes diarios generados a partir de fuentes públicas",
    ],
    value: "Menos trabajo manual y menos errores en lo que no puede fallar.",
    examples: ["clasificador", "resumen-boe", "panel-visitas"],
  },
  {
    id: "herramientas",
    title: "Herramientas internas para empresas",
    problem: "La información que necesitas está repartida y cuesta encontrarla.",
    audience: "Equipos que consultan a diario normativa, expedientes o datos propios.",
    builds: [
      "Bases de conocimiento con búsqueda y citas verificables",
      "Paneles de cumplimiento con alertas por plazo",
      "Formularios y documentos generados con los datos de cada caso",
    ],
    value: "Decisiones más rápidas con la información a la vista y comprobable.",
    examples: ["jurisprudencia", "elementos-esenciales", "panel-proyectos"],
  },
  {
    id: "escritorio",
    title: "Software de escritorio y aplicaciones locales",
    problem: "Hay datos que no deben salir de la oficina ni pasar por la nube.",
    audience: "Quien trabaja con documentos confidenciales o datos personales.",
    builds: [
      "Aplicaciones de escritorio con instalador o acceso directo",
      "Herramientas que funcionan sin conexión y sin cuentas",
      "Procesamiento de PDF, OCR y firma en el propio equipo",
    ],
    value: "Privacidad por diseño: el documento nunca sale del equipo.",
    examples: ["pdf-studio", "localpdf"],
  },
  {
    id: "movil",
    title: "Aplicaciones móviles y PWA",
    problem: "Tus usuarios necesitan la herramienta en el bolsillo, también sin cobertura.",
    audience: "Servicios para clientes, grupos y uso personal en el móvil.",
    builds: [
      "Apps móviles con Expo y React Native",
      "Aplicaciones web instalables que funcionan sin conexión",
      "Entrada con Google o correo y sincronización entre dispositivos",
    ],
    value: "Una app que se instala en segundos y funciona donde está el usuario.",
    examples: ["all4plans", "pricepilot", "pabloku"],
  },
  {
    id: "ia",
    title: "Integraciones e inteligencia artificial",
    problem: "Quieres aprovechar la IA sin perder el control de tus datos ni de lo que se envía.",
    audience: "Profesionales que redactan, resumen o consultan mucho texto.",
    builds: [
      "Asistentes con modelos locales o con la API de Claude",
      "Transcripción de audio y resúmenes estructurados",
      "Integraciones con correo, calendario y servicios de Google",
    ],
    value: "IA útil y revisable: tú confirmas antes de que se guarde o se envíe nada.",
    examples: ["jarvis", "actas", "jobpilot"],
  },
];

export type ProcessStep = {
  title: string;
  description: string;
  /** Lo que la persona recibe al terminar el paso. */
  outcome: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Conversación inicial",
    description: "Hablamos del problema, de quién usará la herramienta y de qué pasa hoy sin ella.",
    outcome: "Un resumen por escrito de lo hablado.",
  },
  {
    title: "Análisis y propuesta",
    description: "Defino el alcance, lo que queda fuera, los plazos y el precio.",
    outcome: "Una propuesta que puedes aceptar, ajustar o rechazar.",
  },
  {
    title: "Diseño y desarrollo",
    description: "Diseño las pantallas y construyo por partes que puedes probar mientras avanzan.",
    outcome: "Versiones intermedias funcionando.",
  },
  {
    title: "Pruebas y revisión",
    description: "Pruebo en navegadores y dispositivos reales y revisamos juntos cada detalle.",
    outcome: "Una lista de cambios cerrada antes de publicar.",
  },
  {
    title: "Publicación y puesta en marcha",
    description: "Publico o instalo la aplicación, explico su uso y ajusto lo que surja.",
    outcome: "La herramienta en uso y su documentación.",
  },
];
