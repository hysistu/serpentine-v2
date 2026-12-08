import type { Locale } from "./types";

export const labels = {
  sq: {
    performances: "Shfaqje dhe ngjarje",
    residencies: "Rezidenca dhe thirrje të hapura",
    upcoming: "Programi i ardhshëm",
    profiles: "Profilet e artistëve",
    teams: "Ekipet krijuese",
    stages: "Skenat dhe hapësirat",
    facilities: "Hapësirat e rezidencës",
    location: "Vendndodhja dhe drejtimet",
    details: "Të dhënat e kontaktit",
    live: "Në vijim",
    noneUpcoming: "Thirrja për rezidenca është e hapur. Datat e shfaqjeve njoftohen këtu kur caktohen.",
    rooms: [
      {
        title: "Salla",
        text: "Njëra nga tri hapësirat teatrore, ku shfaqja merr publikun.",
      },
      {
        title: "Kalimi",
        text: "Publiku nuk hyn drejt e në sallë. Kalon nëpër instalacione, dhe vendi bëhet pjesë e rrëfimit.",
      },
      {
        title: "Peizazhi",
        text: "SERPENTINE qëndron në Kukaj, pranë peizazhit që rrethon skenën.",
      },
    ],
  },
  en: {
    performances: "Performances and events",
    residencies: "Residencies and open calls",
    upcoming: "Upcoming programme",
    profiles: "Artist profiles",
    teams: "Creative teams",
    stages: "Stages and spaces",
    facilities: "Residency facilities",
    location: "Location and directions",
    details: "Contact details",
    live: "In progress",
    noneUpcoming: "The residency invitation is open. Performance dates appear here once they are set.",
    rooms: [
      {
        title: "The hall",
        text: "One of three theatre spaces, where the performance meets its audience.",
      },
      {
        title: "The passage",
        text: "The audience does not walk straight into the hall. They pass through installations, and the place becomes part of the story.",
      },
      {
        title: "The landscape",
        text: "SERPENTINE stands in Kukaj, beside the landscape that surrounds the stage.",
      },
    ],
  },
} as const;

export function copyLabels(locale: Locale) {
  return labels[locale];
}
