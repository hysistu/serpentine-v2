import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { copyLabels } from "@/content/labels";
import { mapLink, site } from "@/content/site";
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
    title: ui[locale].nav.contact,
    alternates: languageAlternates("/contact"),
  };
}

export default async function ContactPage({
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
        <p className="kicker">{copy.contact.eyebrow}</p>
        <h1>{copy.contact.title}</h1>
        <p className="lede">{copy.contact.lede}</p>
      </header>
      <div className="two">
        <div data-reveal>
          <section id="location">
            <h2>{labels.location}</h2>
            <p>{site.address[locale]}</p>
            <p>
              <a href={mapLink()} target="_blank" rel="noreferrer">
                {copy.contact.openMap}
              </a>
            </p>
          </section>
          <section id="visitor" style={{ marginTop: "2rem" }}>
            <h2>{copy.contact.visitor}</h2>
            <p className="note">{copy.contact.directions}</p>
          </section>
          <section id="details" style={{ marginTop: "2rem" }}>
            <h2>{labels.details}</h2>
            {site.email ? (
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            ) : null}
            <p>
              <a href={site.facebook} target="_blank" rel="noreferrer">
                {copy.contact.facebook}
              </a>
            </p>
            <div className="socials">
              {site.socials
                .filter((item) => item.href)
                .map((item) => (
                  <a key={item.name} href={item.href} target="_blank" rel="noreferrer">
                    {item.name}
                  </a>
                ))}
            </div>
          </section>
        </div>
        <div data-reveal>
          <ContactForm locale={locale} />
        </div>
      </div>
    </div>
  );
}
