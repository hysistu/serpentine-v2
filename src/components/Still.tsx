import Image from "next/image";

export function Still({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(min-width: 900px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`still ${className}`.trim()}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} />
    </div>
  );
}
