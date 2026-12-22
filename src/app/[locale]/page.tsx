import type { Metadata } from "next";
import Link from "next/link";
import { Partners } from "@/components/Partners";
import { Still } from "@/components/Still";
import { YoutubeEmbed } from "@/components/YoutubeEmbed";
import { founders } from "@/content/place";
import { getProject, projects } from "@/content/projects";
import { mapLink, site } from "@/content/site";
import { ui } from "@/content/ui";
import { channelFilms } from "@/content/youtube";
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
    title: ui[locale].nav.home,
    alternates: languageAlternates("/"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];
  const feature = getProject("genesis") ?? projects[0];
  const film = channelFilms[0];
  const stills = projects.map((project) => ({
    project,
    photo: projectPictures(project)[0],
  }));

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Still
            src="/images/original/skulpture-nate.jpg"
            alt={
              locale === "sq"
                ? "Skulptura rrethore me tela, e ndriçuar natën në SERPENTINE"
                : "The circular sculpture with strings, lit at night at SERPENTINE"
            }
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-copy">
          <p className="index">01</p>
          <p className="kicker">{copy.hero.eyebrow}</p>
          <h1>{copy.hero.title}</h1>
          <p className="lede">{copy.hero.lede}</p>
          <div className="actions">
            <Link className="button solid" href={`/${locale}/program`}>
              {copy.hero.ctaProgram}
            </Link>
            <Link className="button" href={`/${locale}/contact`}>
              {copy.hero.ctaContact}
            </Link>
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="wrap">
          <div className="band-head">
            <p className="index">02</p>
            <p className="kicker">{copy.home.programEyebrow}</p>
            <h2>{feature.title[locale]}</h2>
          </div>
          <div className="poster">
            <Link href={`/${locale}/program/${feature.slug}`}>
              <Still
                src={feature.cover.src}
                alt={feature.cover.alt[locale]}
                sizes="(min-width: 900px) 55vw, 100vw"
              />
            </Link>
            <div>
              <p className="meta">
                {feature.year} · {copy.status[feature.status]}
              </p>
              <p>{feature.summary[locale]}</p>
              <ul className="activity-list">
                {feature.activities.map((activity) => (
                  <li key={activity.id}>
                    <Link className="activity" href={`/${locale}/program/${feature.slug}`}>
                      <small>{activity.when[locale]}</small>
                      <span>{activity.title[locale]}</span>
                      <small>{copy.kind[activity.kind]}</small>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="actions">
                <Link className="button" href={`/${locale}/program`}>
                  {copy.home.allProgram}
                </Link>
              </div>
            </div>
          </div>
          <div className="scroll-row">
            {projects
              .filter((project) => project.slug !== feature.slug)
              .map((project) => (
                <Link key={project.slug} className="card" href={`/${locale}/program/${project.slug}`}>
                  <Still
                    src={project.cover.src}
                    alt={project.cover.alt[locale]}
                    sizes="20rem"
                  />
                  <p className="meta">{project.year}</p>
                  <h3>{project.title[locale]}</h3>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="wrap">
          <div className="band-head">
            <p className="index">03</p>
            <p className="kicker">{copy.home.placeEyebrow}</p>
            <h2>{copy.home.placeTitle}</h2>
          </div>
          <div className="split">
            <Still
              src="/images/original/muzeu-kasolle.jpg"
              alt={
                locale === "sq"
                  ? "Kasolle e vogël prej druri dhe skulpturë-instrument në Muzeun Emocional"
                  : "A small wooden hut and a sculpture-instrument in the Emotional Museum"
              }
              sizes="(min-width: 900px) 55vw, 100vw"
            />
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                {copy.home.placeLede}
              </p>
              <div className="names">
                {founders.map((founder) => (
                  <Link key={founder.id} href={`/${locale}/artists#${founder.id}`}>
                    {founder.name}
                    <span>{founder.role[locale]}</span>
                  </Link>
                ))}
              </div>
              <div className="actions">
                <Link className="button" href={`/${locale}/place`}>
                  {copy.home.placeLink}
                </Link>
                <Link className="button quiet" href={`/${locale}/artists`}>
                  {copy.home.artistsLink}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="wrap">
          <div className="band-head">
            <p className="index">04</p>
            <p className="kicker">{copy.home.mediaEyebrow}</p>
            <h2>{copy.home.mediaTitle}</h2>
          </div>
          <p className="lede" style={{ marginTop: 0 }}>
            {copy.home.mediaLede}
          </p>
          <div className="scroll-row">
            {stills.map(({ project, photo }) => (
              <Link key={project.slug} className="card" href={`/${locale}/media#${project.slug}`}>
                <Still src={photo.src} alt={photo.alt[locale]} sizes="20rem" />
                <h3>{project.title[locale]}</h3>
              </Link>
            ))}
          </div>
          <YoutubeEmbed id={film.id} title={film.title} />
          <div className="actions">
            <Link className="button" href={`/${locale}/media`}>
              {copy.home.mediaLink}
            </Link>
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="wrap">
          <div className="band-head">
            <p className="index">05</p>
            <p className="kicker">{copy.home.partnersEyebrow}</p>
            <h2>{copy.home.partnersTitle}</h2>
          </div>
          <p className="lede" style={{ marginTop: 0 }}>
            {copy.home.partnersLede}
          </p>
          <div style={{ marginTop: "2rem" }}>
            <Partners locale={locale} />
          </div>
        </div>
      </section>

      <section className="band" data-reveal>
        <div className="wrap visit-grid">
          <div>
            <p className="index">06</p>
            <p className="kicker">{copy.home.visitEyebrow}</p>
            <h2>{copy.home.visitTitle}</h2>
            <p className="lede">{copy.home.visitLede}</p>
          </div>
          <div>
            <p className="meta">{copy.contact.details}</p>
            <p>{site.address[locale]}</p>
            <p className="note">{copy.contact.directions}</p>
            {site.email ? (
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            ) : null}
            <div className="actions">
              <Link className="button solid" href={`/${locale}/contact`}>
                {copy.home.write}
              </Link>
              <a className="button quiet" href={mapLink()} target="_blank" rel="noreferrer">
                {copy.home.directions}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
