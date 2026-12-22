import Image from "next/image";
import type { OriginalPhoto } from "@/content/installations";
import type { Locale } from "@/content/types";

export function OriginalPhoto({
  photo,
  locale,
  priority = false,
  sizes = "(min-width: 900px) 45vw, 100vw",
}: {
  photo: OriginalPhoto;
  locale: Locale;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="original-photo">
      <Image
        src={photo.src}
        alt={photo.alt[locale]}
        width={photo.width}
        height={photo.height}
        priority={priority}
        sizes={sizes}
      />
      {photo.caption ? <figcaption>{photo.caption[locale]}</figcaption> : null}
    </figure>
  );
}
