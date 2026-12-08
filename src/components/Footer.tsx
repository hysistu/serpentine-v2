import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Partners } from "@/components/Partners";
import { mapLink, site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";

export function Footer({ locale }: { locale: Locale }) {
  const copy = ui[locale];

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="kicker">{copy.home.partnersTitle}</p>
          <Partners locale={locale} />
        </div>
        <div className="footer-contact">
          <p className="kicker">{copy.footer.follow}</p>
          <div className="socials">
            {site.socials
              .filter((item) => item.href)
              .map((item) => (
                <a key={item.name} href={item.href} target="_blank" rel="noreferrer">
                  {item.name}
                </a>
              ))}
          </div>
          <p style={{ marginTop: "1.4rem" }}>{site.address[locale]}</p>
          {site.email ? (
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          ) : null}
          <p>
            <a href={mapLink()} target="_blank" rel="noreferrer">
              {copy.contact.openMap}
            </a>
          </p>
          <p>
            <Link href={`/${locale}/contact`}>{copy.nav.contact}</Link>
          </p>
        </div>
        <NewsletterForm locale={locale} />
      </div>
      <div className="wrap">
        <p className="legal">© 2026 {copy.footer.rights}</p>
      </div>
    </footer>
  );
}
