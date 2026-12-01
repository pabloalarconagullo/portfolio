import Link from "next/link";

export default function NotFound() {
  return (
    <div className="theme-night pb-28 pt-[calc(var(--header-h)+4rem)]">
      <div className="shell">
        <p aria-hidden="true" className="t-mega text-[28vw] text-volt md:text-[18vw]">
          404
        </p>
        <h1 className="t-h3 mt-8 max-w-[18ch]">Esta página no existe</h1>
        <p className="t-lead mt-6 max-w-[44ch]">Puede que el enlace esté mal escrito o que el proyecto ya no se muestre.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-lime">
            Ir a la portada
          </Link>
          <Link href="/proyectos" className="btn btn-ghost">
            Ver proyectos
          </Link>
        </div>
      </div>
    </div>
  );
}
