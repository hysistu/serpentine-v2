import type { Localized } from "./types";

export const site = {
  name: "SERPENTINE",
  email: process.env.CONTACT_PUBLIC_EMAIL?.trim(),
  address: {
    sq: "Kukaj, Kosovë",
    en: "Kukaj, Kosovo",
  } satisfies Localized,
  facebook: "https://www.facebook.com/profile.php?id=61593185582146",
  /** Add a URL when the channel exists. Empty entries are not shown. */
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61593185582146",
    },
    { name: "Instagram", href: "https://www.instagram.com/serpentineculture/" },
    { name: "YouTube", href: "https://www.youtube.com/@serpentineculture" },
    { name: "TikTok", href: "https://www.tiktok.com/@serpentineculture" },
  ],
};

export type Partner = {
  id: string;
  name: string;
  note: Localized;
  logo?: string;
};

export const partners: Partner[] = [
  {
    id: "tana",
    name: "TANA Production",
    note: { sq: "Shtëpi prodhuese", en: "Production house" },
  },
  {
    id: "rosette",
    name: "ROSETTE",
    note: { sq: "Shkollë muzike", en: "School of music" },
  },
  {
    id: "femart",
    name: "FemArt",
    note: { sq: "Festival", en: "Festival" },
  },
];

export function mapLink() {
  return "https://www.openstreetmap.org/search?query=Kukaj%2C%20Kosovo";
}

export const nav = [
  { href: "/program", key: "program" },
  { href: "/place", key: "place" },
  { href: "/artists", key: "artists" },
  { href: "/archive", key: "archive" },
  { href: "/media", key: "media" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;
