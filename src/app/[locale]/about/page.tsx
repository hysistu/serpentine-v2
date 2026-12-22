import type { Metadata } from "next";
import { Partners } from "@/components/Partners";
import { Still } from "@/components/Still";
import { ui } from "@/content/ui";
import { languageAlternates, readLocale } from "@/lib/locale";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await readLocale(params);
  return {
    title: ui[locale].nav.about,
    alternates: languageAlternates("/about"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">{copy.about.eyebrow}</p>
        <h1>{copy.about.title}</h1>
        <p className="lede">{copy.about.lede}</p>
      </header>
      <Still
        src="/images/original/uvertura-rrugica.jpg"
        alt={
          locale === "sq"
            ? "Rrugica e tingullit me kutitë rezonante përgjatë lisave"
            : "The path of sound, with resonant boxes along the oaks"
        }
        priority
        sizes="100vw"
      />

      <section id="vision" className="block two" data-reveal>
        <div>
          <h2>{copy.about.visionTitle}</h2>
          <p className="lede">{copy.about.vision}</p>
        </div>
        <div>
          <h2>{copy.about.historyTitle}</h2>
          {copy.about.history.map((item) => (
            <article key={item.year} className="profile">
              <p className="index">{item.year}</p>
              <h3>{item.title}</h3>
              <p className="note">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="tana" className="block" data-reveal>
        <h2>{copy.about.tanaTitle}</h2>
        <p className="lede">{copy.about.tana}</p>
      </section>

      <section id="partners" className="block" data-reveal>
        <h2>{copy.home.partnersTitle}</h2>
        <p className="note">{copy.home.partnersLede}</p>
        <div style={{ marginTop: "1.4rem" }}>
          <Partners locale={locale} />
        </div>
      </section>
    </div>
  );
}
