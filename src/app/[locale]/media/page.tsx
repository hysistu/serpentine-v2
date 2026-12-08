import type { Metadata } from "next";
import { PhotoGrid } from "@/components/PhotoGrid";
import { YoutubeEmbed } from "@/components/YoutubeEmbed";
import { press } from "@/content/press";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { channelFilms, youtubeChannel } from "@/content/youtube";
import { languageAlternates, readLocale } from "@/lib/locale";
import { projectPictures } from "@/lib/programme";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await readLocale(params);
  return {
    title: ui[locale].nav.media,
    alternates: languageAlternates("/media"),
  };
}

export default async function MediaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">{copy.media.eyebrow}</p>
        <h1>{copy.media.title}</h1>
        <p className="lede">{copy.media.lede}</p>
      </header>

      <section id="photos" className="block" data-reveal>
        <h2>{copy.media.photos}</h2>
        <PhotoGrid
          locale={locale}
          photos={projects.flatMap((project) =>
            projectPictures(project).map((photo, index) => ({
              src: photo.src,
              alt: photo.alt[locale],
              label: project.title[locale],
              id: index === 0 ? project.slug : undefined,
            })),
          )}
        />
      </section>

      <section id="videos" className="block" data-reveal>
        <h2>{copy.media.videos}</h2>
        <p>
          <a href={youtubeChannel} target="_blank" rel="noreferrer">
            {copy.gallery.channel}
          </a>
        </p>
        {channelFilms.map((film) => (
          <article key={film.id} style={{ marginTop: "1.6rem" }}>
            <h3 style={{ fontSize: "1.8rem" }}>{film.title}</h3>
            <YoutubeEmbed id={film.id} title={film.title} />
          </article>
        ))}
      </section>

      <section id="press" className="block" data-reveal>
        <h2>{copy.media.press}</h2>
        <ul className="press-list">
          {press.map((item) => (
            <li key={item.href}>
              <p className="meta">
                {item.date[locale]} · {item.source}
              </p>
              <h3>{item.title[locale]}</h3>
              <p>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {copy.media.read}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
