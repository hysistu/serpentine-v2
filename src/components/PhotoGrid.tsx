"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";

export function PhotoGrid({
  locale,
  photos,
}: {
  locale: Locale;
  photos: { src: string; alt: string; label?: string; id?: string }[];
}) {
  const copy = ui[locale].gallery;
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") {
        setOpen((index) => (index === null ? index : (index + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setOpen((index) =>
          index === null ? index : (index - 1 + photos.length) % photos.length,
        );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <button
            key={`${photo.id ?? photo.src}-${index}`}
            id={photo.id}
            type="button"
            className="still photo-card"
            onClick={() => setOpen(index)}
            aria-label={photo.label ? `${copy.open}: ${photo.label}` : copy.open}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 800px) 30vw, 100vw" />
            {photo.label ? <span className="photo-caption">{photo.label}</span> : null}
          </button>
        ))}
      </div>
      {current ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.alt}>
          <div className="lightbox-bar">
            <p className="note">{current.alt}</p>
            <button className="button quiet" type="button" onClick={() => setOpen(null)}>
              {copy.close}
            </button>
          </div>
          <div className="lightbox-frame">
            <Image src={current.src} alt={current.alt} fill sizes="100vw" />
          </div>
          <div className="lightbox-bar">
            <button
              className="button quiet"
              type="button"
              onClick={() =>
                setOpen((index) =>
                  index === null ? index : (index - 1 + photos.length) % photos.length,
                )
              }
            >
              {copy.previous}
            </button>
            <button
              className="button quiet"
              type="button"
              onClick={() =>
                setOpen((index) => (index === null ? index : (index + 1) % photos.length))
              }
            >
              {copy.next}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
