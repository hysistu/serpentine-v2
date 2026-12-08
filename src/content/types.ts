export type Locale = "sq" | "en";

export type Localized = Record<Locale, string>;

export type Photo = {
  src: string;
  alt: Localized;
};

export type ActivityKind =
  | "performance"
  | "installation"
  | "music"
  | "residency"
  | "opening";

export type ActivityStatus = "past" | "upcoming" | "ongoing";

export type Activity = {
  id: string;
  title: Localized;
  summary: Localized;
  when: Localized;
  kind: ActivityKind;
  status: ActivityStatus;
  /** YouTube video id. Films on the site are embedded only from YouTube. */
  youtubeId?: string;
};

export type Credit = {
  role: Localized;
  names: string;
};

export type Project = {
  slug: string;
  title: Localized;
  year: string;
  chapter: "prologue" | "genesis";
  status: "completed" | "ongoing";
  summary: Localized;
  story: Localized;
  cover: Photo;
  archivePhotos?: [Photo, ...Photo[]];
  partnerIds?: string[];
  activities: Activity[];
  credits?: Credit[];
};
