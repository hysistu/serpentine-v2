import type { Metadata } from "next";
import { Partners } from "@/components/Partners";
import { copyLabels } from "@/content/labels";
import { founders } from "@/content/place";
import { getProject } from "@/content/projects";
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
    title: ui[locale].nav.artists,
    alternates: languageAlternates("/artists"),
  };
}

export default async function ArtistsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];
  const labels = copyLabels(locale);
  const team = getProject("carriage-in-the-air")?.credits ?? [];

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">{copy.artists.eyebrow}</p>
        <h1>{copy.artists.title}</h1>
        <p className="lede">{copy.artists.lede}</p>
      </header>

      <section id="profiles" className="block" data-reveal>
        <h2>{labels.profiles}</h2>
        <div className="profile-grid" style={{ marginTop: "1.4rem" }}>
          {founders.map((founder) => (
            <article key={founder.id} id={founder.id} className="profile">
              <p className="meta">{founder.role[locale]}</p>
              <h3>{founder.name}</h3>
              <p className="note">{founder.text[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="block" data-reveal>
        <h2>{labels.teams}</h2>
        <p className="note">{copy.artists.team}</p>
        <ul className="credits">
          {team.map((credit) => (
            <li key={credit.role[locale]} className="credit">
              <p className="meta">{credit.role[locale]}</p>
              <p>{credit.names}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="collaborators" className="block" data-reveal>
        <h2>{copy.artists.collaborators}</h2>
        <div style={{ marginTop: "1.4rem" }}>
          <Partners locale={locale} />
        </div>
      </section>
    </div>
  );
}
