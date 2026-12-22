import type { Metadata } from "next";
import Link from "next/link";
import { OriginalPhoto } from "@/components/OriginalPhoto";
import { Still } from "@/components/Still";
import {
  museumStory,
  natureStory,
  overtureStory,
  photos,
  relatedLabels,
} from "@/content/installations";
import { copyLabels } from "@/content/labels";
import { installations } from "@/content/place";
import { ui } from "@/content/ui";
import { languageAlternates, readLocale } from "@/lib/locale";

export const instant = false;

const roomImages = [photos.inside, photos.path, photos.hut];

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
  const related = relatedLabels[locale];
  const museumParagraphs = museumStory.paragraphs[locale];
  const questionAfter = 2;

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
                src={roomImages[index].src}
                alt={roomImages[index].alt[locale]}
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
          {Object.entries(installations).map(([id, item]) => {
            const href =
              id === "museum"
                ? "#museum"
                :               id === "overture"
                  ? "#overture"
                  : undefined;
            return (
              <article key={id} id={id === "museum" || id === "overture" ? `${id}-summary` : id}>
                <h3>
                  {href ? <Link href={href}>{item.title[locale]}</Link> : item.title[locale]}
                </h3>
                <p className="note">{item.text[locale]}</p>
              </article>
            );
          })}
          <article id="nature-summary">
            <h3>
              <Link href="#nature">{natureStory.title[locale]}</Link>
            </h3>
            <p className="note">{natureStory.subtitle[locale]}</p>
          </article>
        </div>
      </section>

      <section id="museum" className="block story" data-reveal>
        <p className="kicker">{related.museum}</p>
        <h2>{installations.museum.title[locale]}</h2>
        <p className="story-subtitle">{museumStory.subtitle[locale]}</p>
        <div className="story-layout">
          <div className="prose">
            {museumParagraphs.map((paragraph, index) => (
              <div key={paragraph}>
                {index === questionAfter ? (
                  <p className="story-question">{museumStory.question[locale]}</p>
                ) : null}
                {index === 9 ? (
                  <p className="story-emphasis">{museumStory.experience[locale]}</p>
                ) : null}
                <p>{paragraph}</p>
              </div>
            ))}
            <nav className="related-links" aria-label={related.museum}>
              <Link href="#overture">{related.overture}</Link>
              <Link href="#earthquake">{related.earthquake}</Link>
              <Link href="#aquarium">{related.aquarium}</Link>
              <Link href={`/${locale}/program/carriage-in-the-air`}>{related.carriage}</Link>
              <Link href="#nature">{related.nature}</Link>
            </nav>
          </div>
          <div className="story-photos">
            <OriginalPhoto photo={photos.hut} locale={locale} />
            <OriginalPhoto photo={photos.inside} locale={locale} />
          </div>
        </div>
      </section>

      <section id="overture" className="block story" data-reveal>
        <p className="kicker">{overtureStory.kicker[locale]}</p>
        <h2>{overtureStory.title[locale]}</h2>
        <p className="story-subtitle">{overtureStory.subtitle[locale]}</p>
        <p className="story-work">{overtureStory.work[locale]}</p>

        <div className="story-layout">
          <div className="prose">
            <p>{overtureStory.intro[locale]}</p>
          </div>
          <OriginalPhoto
            photo={photos.path}
            locale={locale}
            sizes="(min-width: 900px) 48vw, 100vw"
          />
        </div>

        <div className="story-layout story-layout-reverse">
          <OriginalPhoto photo={photos.pathAutumn} locale={locale} />
          <div className="prose">
            {overtureStory.paragraphs[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="subsection">
          <h3>{overtureStory.processTitle[locale]}</h3>
          <div className="album album-two">
            <OriginalPhoto photo={photos.burnedOaks} locale={locale} />
            <OriginalPhoto photo={photos.box} locale={locale} />
          </div>
          <p className="prose process-note">{overtureStory.processText[locale]}</p>
          <div className="album">
            <OriginalPhoto photo={photos.boxDetail} locale={locale} />
          </div>
        </div>

        <div className="subsection">
          <h3>{overtureStory.performanceTitle[locale]}</h3>
          <div className="story-layout">
            <OriginalPhoto photo={photos.musicians} locale={locale} />
            <div className="prose">
              <p>{overtureStory.performanceText[locale]}</p>
            </div>
          </div>
        </div>

        <div className="subsection">
          <h3>{overtureStory.albumTitle[locale]}</h3>
          <div className="album album-three">
            <OriginalPhoto photo={photos.musicians} locale={locale} />
            <OriginalPhoto photo={photos.box} locale={locale} />
            <OriginalPhoto photo={photos.path} locale={locale} />
            <OriginalPhoto photo={photos.boxDetail} locale={locale} />
            <OriginalPhoto photo={photos.burnedOaks} locale={locale} />
            <OriginalPhoto photo={photos.pathAutumn} locale={locale} />
          </div>
        </div>
      </section>

      <section id="nature" className="block story" data-reveal>
        <p className="kicker">{natureStory.kicker[locale]}</p>
        <h2>{natureStory.title[locale]}</h2>
        <p className="story-subtitle">{natureStory.subtitle[locale]}</p>
        <div className="story-layout">
          <div className="prose">
            <p>{natureStory.paragraphs[locale][0]}</p>
            <p>{natureStory.paragraphs[locale][1]}</p>
          </div>
          <OriginalPhoto photo={photos.frame} locale={locale} />
        </div>

        <div className="story-layout story-layout-reverse">
          <OriginalPhoto photo={photos.figure2} locale={locale} />
          <div className="prose">
            <p>{natureStory.paragraphs[locale][2]}</p>
            <p>{natureStory.paragraphs[locale][3]}</p>
          </div>
        </div>

        <div className="subsection">
          <h3>{natureStory.oaksTitle[locale]}</h3>
          <p className="story-work">{overtureStory.subtitle[locale]}</p>
          <div className="story-layout">
            <div className="prose">
              <p>{natureStory.oaksText[locale]}</p>
              <p className="story-emphasis">{natureStory.quote[locale]}</p>
            </div>
            <div className="album">
              <OriginalPhoto photo={photos.circle} locale={locale} />
              <OriginalPhoto photo={photos.night} locale={locale} />
            </div>
          </div>
        </div>

        <div className="album album-three subsection">
          <OriginalPhoto photo={photos.figure1} locale={locale} />
          <OriginalPhoto photo={photos.figure3} locale={locale} />
          <OriginalPhoto photo={photos.hut} locale={locale} />
        </div>
      </section>

      <section id="residency" className="block two" data-reveal>
        <Still
          src={photos.hut.src}
          alt={photos.hut.alt[locale]}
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
