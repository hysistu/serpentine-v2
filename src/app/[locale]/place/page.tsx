import type { Metadata } from "next";
import Link from "next/link";
import { Still } from "@/components/Still";
import { copyLabels } from "@/content/labels";
import { installations } from "@/content/place";
import { ui } from "@/content/ui";
import { languageAlternates, readLocale } from "@/lib/locale";

export const instant = false;

const roomImages = ["/images/theatre.jpg", "/images/stage.jpg", "/images/hills.jpg"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await readLocale(params);
  return {
    title: ui[locale].nav.place,
    alternates: languageAlternates("/place"),
  };
}

export default async function PlacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];
  const labels = copyLabels(locale);

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">{copy.place.eyebrow}</p>
        <h1>{copy.place.title}</h1>
        <p className="lede">{copy.place.lede}</p>
      </header>

      <section id="stages" className="block" data-reveal>
        <h2>{labels.stages}</h2>
        <p className="lede">{copy.place.stages}</p>
        <div className="room-grid" style={{ marginTop: "1.5rem" }}>
          {labels.rooms.map((room, index) => (
            <article key={room.title} className="room">
              <Still
                src={roomImages[index]}
                alt={room.title}
                sizes="(min-width: 800px) 30vw, 100vw"
              />
              <h3>{room.title}</h3>
              <p className="note">{room.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="installations" className="block" data-reveal>
        <h2>{copy.place.installationsTitle}</h2>
        <div className="install-row">
          {Object.entries(installations).map(([id, item]) => (
            <article key={id} id={id}>
              <h3>{item.title[locale]}</h3>
              <p className="note">{item.text[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="residency" className="block two" data-reveal>
        <Still
          src="/images/stone.jpg"
          alt={locale === "sq" ? "Ndërtesa prej guri pranë ujit" : "Stone buildings by the water"}
          sizes="(min-width: 800px) 48vw, 100vw"
        />
        <div>
          <h2>{labels.facilities}</h2>
          <p className="lede">{copy.place.residency}</p>
          <div className="actions">
            <Link className="button" href={`/${locale}/contact`}>
              {copy.hero.ctaContact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
