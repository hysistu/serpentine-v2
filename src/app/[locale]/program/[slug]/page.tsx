import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Partners } from "@/components/Partners";
import { Still } from "@/components/Still";
import { ui } from "@/content/ui";
import { getProject, projects } from "@/content/projects";
import { languageAlternates, locales, readLocale } from "@/lib/locale";
import { projectPictures } from "@/lib/programme";

export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: value, slug } = await params;
  const locale = value === "en" ? "en" : "sq";
  const project = getProject(slug);
  if (!project) return { title: ui[locale].nav.program };
  return {
    title: project.title[locale],
    description: project.summary[locale],
    alternates: languageAlternates(`/program/${slug}`),
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, ...rest } = await params;
  const locale = await readLocale(Promise.resolve(rest));
  const project = getProject(slug);
  if (!project) notFound();
  const copy = ui[locale];
  const pictures = projectPictures(project);

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">
          {project.year} · {copy.status[project.status]}
        </p>
        <h1>{project.title[locale]}</h1>
        <p className="lede">{project.summary[locale]}</p>
      </header>
      <Still
        src={project.cover.src}
        alt={project.cover.alt[locale]}
        priority
        sizes="(min-width: 900px) 80vw, 100vw"
      />
      <section className="block" data-reveal>
        <p className="lede" style={{ marginTop: 0 }}>
          {project.story[locale]}
        </p>
      </section>
      <section className="block" data-reveal>
        <h2>{copy.project.activities}</h2>
        <ul className="activity-list">
          {project.activities.map((activity) => (
            <li key={activity.id} className="activity" style={{ display: "block" }}>
              <p className="meta">
                {activity.when[locale]} · {copy.kind[activity.kind]} · {copy.status[activity.status]}
              </p>
              <h3 style={{ margin: "0.4rem 0", fontSize: "2rem" }}>{activity.title[locale]}</h3>
              <p className="note">{activity.summary[locale]}</p>
            </li>
          ))}
        </ul>
      </section>
      {project.credits?.length ? (
        <section className="block" data-reveal>
          <h2>{copy.project.credits}</h2>
          <ul className="credits">
            {project.credits.map((credit) => (
              <li key={credit.role[locale]} className="credit">
                <p className="meta">{credit.role[locale]}</p>
                <p>{credit.names}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {project.partnerIds?.length ? (
        <section className="block" data-reveal>
          <h2>{copy.home.partnersTitle}</h2>
          <Partners locale={locale} ids={project.partnerIds} />
        </section>
      ) : null}
      <section className="block" data-reveal>
        <h2>{copy.project.gallery}</h2>
        <div className="photo-grid" style={{ marginTop: "1rem" }}>
          {pictures.map((photo) => (
            <Link key={photo.src} href={`/${locale}/media#${project.slug}`}>
              <Still src={photo.src} alt={photo.alt[locale]} sizes="30vw" />
            </Link>
          ))}
        </div>
      </section>
      <p style={{ marginTop: "2rem" }}>
        <Link className="button quiet" href={`/${locale}/program`}>
          {copy.project.back}
        </Link>
      </p>
    </div>
  );
}
