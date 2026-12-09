/**
 * Símbolo «ventana con cursor»: una ventana de navegador con su titular en coral y un cursor que
 * invita a hacer clic. Va sin fondo, sobre la cabecera oscura, al lado del nombre. El favicon
 * (src/app/icon.svg) es el mismo dibujo sobre un cuadrado azul tinta; si cambias uno, cambia el
 * otro y regenera apple-icon.png y favicon.ico con `node scripts/iconos.mjs`.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={className}>
      <rect x="3" y="7" width="34" height="26" rx="4" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M3 14H37" stroke="#fff" strokeWidth="3" />
      <rect x="9" y="19" width="15" height="4.5" rx="1" fill="var(--lime)" />
      <rect x="9" y="26" width="21" height="2.5" rx="1" fill="var(--mist)" />
      <path
        d="M26 21L35.5 30.5L31 31L33.5 36L31 37L28.8 32L26 35Z"
        fill="var(--lime)"
        stroke="var(--night)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
