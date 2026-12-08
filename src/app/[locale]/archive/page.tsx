import type { Metadata } from "next";
import Link from "next/link";
import { Still } from "@/components/Still";
import { ui } from "@/content/ui";
import { completedProjects, projectsByChapter } from "@/content/projects";
import { languageAlternates, readLocale } from "@/lib/locale";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await readLocale(params);
  return {
    title: ui[locale].nav.archive,
    alternates: languageAlternates("/archive"),
  };
}

export default async function ArchivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];
  const chapters = [
    { id: "prologue", title: copy.archive.prologue, items: projectsByChapter("prologue") },
    { id: "genesis", title: copy.archive.genesis, items: projectsByChapter("genesis") },
  ];

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">{copy.archive.eyebrow}</p>
        <h1>{copy.archive.title}</h1>
        <p className="lede">{copy.archive.lede}</p>
      </header>
      {chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="block" data-reveal>
          <h2>{chapter.title}</h2>
          <div className="room-grid" style={{ marginTop: "1.4rem" }}>
            {chapter.items.map((project) => (
              <Link key={project.slug} className="card" href={`/${locale}/program/${project.slug}`}>
                <Still
                  src={project.cover.src}
                  alt={project.cover.alt[locale]}
                  sizes="(min-width: 800px) 30vw, 100vw"
                />
                <p className="meta">
                  {project.year} · {copy.status[project.status]}
                </p>
                <h3>{project.title[locale]}</h3>
                <p>{project.summary[locale]}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <section id="past" className="block" data-reveal>
        <h2>{copy.archive.past}</h2>
        <ul className="activity-list">
          {completedProjects().map((project) => (
            <li key={project.slug}>
              <Link className="activity" href={`/${locale}/program/${project.slug}`}>
                <small>{project.year}</small>
                <span>{project.title[locale]}</span>
                <small>{copy.status.completed}</small>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
