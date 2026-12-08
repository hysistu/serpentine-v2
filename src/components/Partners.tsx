import { partners } from "@/content/site";
import type { Locale } from "@/content/types";

export function Partners({
  locale,
  ids,
}: {
  locale: Locale;
  ids?: string[];
}) {
  const list = ids
    ? partners.filter((partner) => ids.includes(partner.id))
    : partners;

  if (!list.length) return null;

  return (
    <ul className="partners">
      {list.map((partner) => (
        <li key={partner.id}>
          <strong>{partner.name}</strong>
          <span>{partner.note[locale]}</span>
        </li>
      ))}
    </ul>
  );
}
