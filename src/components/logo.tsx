/**
 * Sello «PA»: las iniciales en lima sobre ultramar, con un anillo discontinuo. Es el mismo dibujo
 * que src/app/icon.svg (favicon); si cambias uno, cambia el otro.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <rect width="64" height="64" rx="32" fill="var(--volt)" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="var(--lime)" strokeWidth="1.6" strokeDasharray="2 2.6" opacity="0.8" />
      <g fill="none" stroke="var(--lime)" strokeWidth="4" strokeLinejoin="miter">
        <path d="M17.5 43V22.5H24.5a5.25 5.25 0 0 1 0 10.5H17.5" />
        <path d="M32 43L39 22.5L46 43" />
        <path d="M35 36.5H43" />
      </g>
    </svg>
  );
}
