/**
 * Monograma «PA»: las iniciales en amarillo dátil sobre verde palmera, con trazo grueso y sin adornos para que se
 * lea igual a 16 px. Es el mismo dibujo que src/app/icon.svg (favicon); si cambias uno, cambia el
 * otro y regenera apple-icon.png y favicon.ico con `node scripts/iconos.mjs`.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <rect width="64" height="64" rx="16" fill="var(--volt)" />
      <g fill="none" stroke="var(--lime)" strokeWidth="5.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M11 47V17H20a8 8 0 0 1 0 16H11" />
        <path d="M32 47L41.5 23L51 47" />
        <path d="M37 38.5H46" />
      </g>
    </svg>
  );
}
