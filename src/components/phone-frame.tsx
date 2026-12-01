import Image, { type StaticImageData } from "next/image";

/** Captura de móvil dentro de un marco de teléfono sencillo (bisel oscuro, sin marca). */
export function PhoneFrame({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <Image src={src} alt={alt} sizes={sizes} placeholder="blur" className="h-full w-full object-cover object-top" />
      </div>
    </div>
  );
}
