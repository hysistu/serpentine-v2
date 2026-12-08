import type { Metadata } from "next";
import Link from "next/link";
import { copyLabels } from "@/content/labels";
import { ui } from "@/content/ui";
import { languageAlternates, readLocale } from "@/lib/locale";
import { programmeItems } from "@/lib/programme";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await readLocale(params);
  return {
    title: ui[locale].nav.program,
    alternates: languageAlternates("/program"),
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];
  const labels = copyLabels(locale);
  const performances = programmeItems(
    (activity) =>
      activity.kind === "performance" || activity.kind === "music" || activity.kind === "opening",
  );
  const residencies = programmeItems((activity) => activity.kind === "residency");
  const upcoming = programmeItems((activity) => activity.status !== "past");

  const groups = [
    { id: "performances", title: labels.performances, items: performances },
    { id: "residencies", title: labels.residencies, items: residencies },
    { id: "upcoming", title: labels.upcoming, items: upcoming },
  ];

  return (
    <div className="page wrap">
      <header className="intro" data-reveal>
        <p className="kicker">{copy.nav.program}</p>
        <h1>{copy.home.programTitle}</h1>
        <p className="lede">{copy.home.programLede}</p>
      </header>
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="block" data-reveal>
          <h2>{group.title}</h2>
          {group.items.length ? (
            <ul className="activity-list">
              {group.items.map(({ project, activity }) => (
                <li key={`${project.slug}-${activity.id}`}>
                  <Link className="activity" href={`/${locale}/program/${project.slug}`}>
                    <small>{activity.when[locale]}</small>
                    <span>
                      {activity.title[locale]}
                      <small style={{ display: "block", marginTop: "0.25rem" }}>
                        {project.title[locale]}
                      </small>
                    </span>
                    <small>{copy.status[activity.status]}</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="note">{labels.noneUpcoming}</p>
          )}
        </section>
      ))}
    </div>
  );
}
