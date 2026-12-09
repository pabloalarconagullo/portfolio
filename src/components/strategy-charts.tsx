/**
 * Gráficas ILUSTRATIVAS del bloque de estrategia, con el aspecto de un panel de analítica web.
 * No hay datos de clientes detrás: las series se generan aquí, siempre iguales, y la sección lo
 * dice debajo. Las líneas se trazan al llegar (data-reveal="chart" + RevealObserver); sin
 * JavaScript o con «reducir movimiento» se ven ya dibujadas.
 */

const W = 400;
const H = 220;

/** Serie pseudoaleatoria estable: misma semilla, mismos números en servidor y navegador. */
function series(seed: number, n: number, shape: (t: number) => number, noise = 0.08) {
  let x = seed;
  const rand = () => {
    x = (x * 16807) % 2147483647;
    return x / 2147483647;
  };
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return Math.max(0, Math.min(1, shape(t) + (rand() - 0.5) * noise));
  });
}

/** Puntos de una serie dentro de un rectángulo (0..1 → píxeles, el 1 arriba). */
function points(values: number[], x0: number, y0: number, w: number, h: number) {
  return values.map((v, i) => [x0 + (i / (values.length - 1)) * w, y0 + h - v * h] as const);
}

const line = (pts: readonly (readonly [number, number])[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
const area = (pts: readonly (readonly [number, number])[], base: number) =>
  `${line(pts)}L${pts[pts.length - 1][0].toFixed(1)} ${base}L${pts[0][0].toFixed(1)} ${base}Z`;

const C = {
  main: "#14213d",
  accent: "#e4572e",
  soft: "#ff7a59",
  grid: "#e8e3d9",
  text: "#555d70",
  blue: "#3b6fb6",
  violet: "#7a5bb5",
};

function Grid({ x0, y0, w, h, rows = 4 }: { x0: number; y0: number; w: number; h: number; rows?: number }) {
  return (
    <g stroke={C.grid} strokeWidth="1">
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={i} x1={x0} x2={x0 + w} y1={y0 + (i * h) / rows} y2={y0 + (i * h) / rows} />
      ))}
    </g>
  );
}

/** 1. Impresiones que suben: área con una subida clara al final, como un panel de buscador. */
function Growth() {
  const x0 = 16, y0 = 34, w = 368, h = 150;
  const imp = points(series(7, 60, (t) => 0.18 + 0.1 * Math.sin(t * 9) + (t > 0.62 ? (t - 0.62) * 1.9 : 0), 0.1), x0, y0, w, h);
  const clicks = points(series(11, 60, (t) => 0.08 + 0.05 * Math.sin(t * 7) + (t > 0.66 ? (t - 0.66) * 0.9 : 0), 0.05), x0, y0, w, h);
  const months = ["ene", "abr", "jul", "oct", "ene"];
  return (
    <>
      <text x={x0} y="18" fontSize="12" fontWeight="600" fill={C.text}>Impresiones y clics en Google</text>
      <Grid x0={x0} y0={y0} w={w} h={h} />
      <path className="chart-fill" d={area(imp, y0 + h)} fill={C.soft} fillOpacity="0.35" />
      <path className="chart-line" pathLength={1} d={line(imp)} fill="none" stroke={C.accent} strokeWidth="2" />
      <path className="chart-fill" d={area(clicks, y0 + h)} fill={C.main} fillOpacity="0.12" />
      <path className="chart-line" pathLength={1} d={line(clicks)} fill="none" stroke={C.main} strokeWidth="2" />
      {months.map((m, i) => (
        <text key={i} x={x0 + (i * w) / 4} y={y0 + h + 20} fontSize="11" fill={C.text} textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}>
          {m}
        </text>
      ))}
    </>
  );
}

/** 2. Panel de seguimiento: indicadores con su minigráfica, evolución, barras y reparto. */
function Dashboard() {
  const kpis = [
    { label: "Clics", value: "+38 %", color: C.blue, seed: 3 },
    { label: "Llamadas", value: "+21 %", color: C.main, seed: 5 },
    { label: "Reservas", value: "+17 %", color: C.accent, seed: 9 },
  ];
  const big = points(series(13, 40, (t) => 0.12 + t * 0.7 + 0.06 * Math.sin(t * 12), 0.07), 14, 92, 230, 104);
  const bars = [0.35, 0.5, 0.42, 0.62, 0.7, 0.8, 0.92];
  const r = 30, cx = 330, cy = 150, circ = 2 * Math.PI * r;
  const parts = [
    { v: 0.46, c: C.main },
    { v: 0.3, c: C.soft },
    { v: 0.24, c: C.blue },
  ];
  let acc = 0;
  return (
    <>
      {kpis.map((k, i) => {
        const x = 8 + i * 130;
        const spark = points(series(k.seed, 14, (t) => 0.2 + t * 0.6, 0.18), x + 12, 46, 100, 16);
        return (
          <g key={k.label}>
            <rect x={x} y="4" width="122" height="66" rx="8" fill="#fff" stroke={C.grid} />
            <text x={x + 12} y="24" fontSize="11" fill={C.text}>{k.label}</text>
            <text x={x + 12} y="40" fontSize="14" fontWeight="700" fill="#111a30">{k.value}</text>
            <path className="chart-line" pathLength={1} d={line(spark)} fill="none" stroke={k.color} strokeWidth="1.8" />
          </g>
        );
      })}
      <rect x="8" y="80" width="246" height="132" rx="8" fill="#fff" stroke={C.grid} />
      <Grid x0={14} y0={92} w={230} h={104} rows={3} />
      <path className="chart-fill" d={area(big, 196)} fill={C.blue} fillOpacity="0.12" />
      <path className="chart-line" pathLength={1} d={line(big)} fill="none" stroke={C.blue} strokeWidth="2" />
      <rect x="262" y="80" width="130" height="132" rx="8" fill="#fff" stroke={C.grid} />
      <g className="chart-bars">
        {bars.map((b, i) => (
          <rect key={i} x={274 + i * 9} y={84 + 30 - b * 26} width="6" height={b * 26} fill={C.main} rx="1" style={{ transitionDelay: `${300 + i * 60}ms` }} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.grid} strokeWidth="12" />
      {parts.map((p) => {
        const dash = `${(p.v * circ).toFixed(1)} ${circ.toFixed(1)}`;
        const offset = (-acc * circ).toFixed(1);
        acc += p.v;
        return (
          <circle key={p.c} className="chart-ring" cx={cx} cy={cy} r={r} fill="none" stroke={p.c} strokeWidth="12" strokeDasharray={dash} strokeDashoffset={offset} transform={`rotate(-90 ${cx} ${cy})`} />
        );
      })}
    </>
  );
}

/** 3. Palabras clave por intención: varias líneas, una (búsquedas locales) despega. */
function Keywords() {
  const x0 = 16, y0 = 44, w = 368, h = 140;
  const lines = [
    { label: "Local", color: C.main, values: series(21, 50, (t) => 0.2 + (t > 0.55 ? (t - 0.55) * 1.6 : 0) + 0.04 * Math.sin(t * 20), 0.06), width: 2.4 },
    { label: "Comercial", color: C.accent, values: series(23, 50, (t) => 0.3 + 0.05 * Math.sin(t * 6) + t * 0.08, 0.05), width: 1.6 },
    { label: "Informativa", color: C.blue, values: series(29, 50, (t) => 0.14 + t * 0.1, 0.04), width: 1.6 },
    { label: "De marca", color: C.violet, values: series(31, 50, (t) => 0.06 + t * 0.05, 0.03), width: 1.6 },
  ];
  return (
    <>
      <text x={x0} y="16" fontSize="12" fontWeight="600" fill={C.text}>Palabras clave posicionadas, por intención</text>
      {lines.map((l, i) => (
        <g key={l.label} transform={`translate(${x0 + i * 92} 26)`}>
          <rect width="8" height="8" rx="2" fill={l.color} />
          <text x="13" y="8" fontSize="11" fill={C.text}>{l.label}</text>
        </g>
      ))}
      <Grid x0={x0} y0={y0} w={w} h={h} />
      {lines
        .slice()
        .reverse()
        .map((l) => (
          <path key={l.label} className="chart-line" pathLength={1} d={line(points(l.values, x0, y0, w, h))} fill="none" stroke={l.color} strokeWidth={l.width} />
        ))}
    </>
  );
}

const charts = { growth: Growth, dashboard: Dashboard, keywords: Keywords } as const;
const labels = {
  growth: "Gráfico ilustrativo: impresiones y clics en Google que suben con fuerza en los últimos meses.",
  dashboard: "Gráfico ilustrativo: panel con la evolución de clics, llamadas y reservas, todas al alza.",
  keywords: "Gráfico ilustrativo: palabras clave posicionadas por intención; las búsquedas locales despegan.",
} as const;

export function StrategyChart({ kind }: { kind: keyof typeof charts }) {
  const Chart = charts[kind];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={labels[kind]} className="strategy-chart block h-auto w-full" data-reveal="chart">
      <Chart />
    </svg>
  );
}
