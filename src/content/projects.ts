import type { Project } from "./types";

const forest = {
  src: "/images/forest.jpg",
  alt: { sq: "Dritë mes pemëve", en: "Light through trees" },
};
const theatre = {
  src: "/images/theatre.jpg",
  alt: { sq: "Silueta në skenë para perdes së kuqe", en: "Silhouettes on stage in front of a red curtain" },
};
const stage = {
  src: "/images/stage.jpg",
  alt: { sq: "Publik përballë dritave të skenës", en: "An audience facing stage lights" },
};
const hills = {
  src: "/images/hero.jpg",
  alt: { sq: "Kodra në dritën e mëngjesit", en: "Hills in morning light" },
};
const stone = {
  src: "/images/stone.jpg",
  alt: { sq: "Ndërtesa prej guri pranë ujit", en: "Stone buildings by the water" },
};

export const projects: Project[] = [
  {
    slug: "carriage-in-the-air",
    title: { sq: "Karrocë në Ajër", en: "Carriage in the Air" },
    year: "2026",
    chapter: "genesis",
    status: "completed",
    cover: theatre,
    summary: {
      sq: "Një baba dhe i biri në një rrugë që kthehet papritur. Shfaqja e hapjes së Genesis, shkruar nga Arta Arifi dhe drejtuar nga Ilirjana Arifi.",
      en: "A father and son on a road that turns without warning. The opening performance of Genesis, written by Arta Arifi and directed by Ilirjana Arifi.",
    },
    story: {
      sq: "“Karrocë në Ajër” nuk qëndron vetëm në skenë. Publiku nis te instalacionet e SERPENTINE dhe ecën nëpër hapësirë para se të hyjë në pjesën teatrore. Në qendër është udhëtimi i një babai dhe djalit të tij. Rruga merr kthesë kur ndeshen me trupin e një të panjohuri. Përpjekja e babait që t’i kthejë një emër dhe dinjitet e hap pyetjet e kujtesës, humbjes dhe përgjegjësisë. Rrëfimi personal bëhet përvojë kolektive.",
      en: "Carriage in the Air does not stay on the stage alone. The audience begins among SERPENTINE’s installations and walks the space before entering the theatrical part. At the centre is a father and his son. The road turns when they come upon the body of a stranger. The father’s attempt to restore a name and a dignity opens questions of memory, loss, and responsibility. A private journey becomes a collective one.",
    },
    partnerIds: ["femart"],
    credits: [
      {
        role: { sq: "Dramaturgji", en: "Playwright" },
        names: "Arta Arifi",
      },
      {
        role: { sq: "Regji", en: "Director" },
        names: "Ilirjana Arifi",
      },
      {
        role: { sq: "Interpretojnë", en: "Cast" },
        names:
          "Mensur Safqiu, Andi Bajgora, Shpëtim Selmani, Qëndresa Loki, Igballe Qena, Albana Gashi",
      },
      {
        role: { sq: "Muzikë dhe kompozim", en: "Music and composition" },
        names: "Memli Kelmendi",
      },
      { role: { sq: "Soprano", en: "Soprano" }, names: "Kaltrina Miftari" },
      { role: { sq: "Bas", en: "Bass" }, names: "Dior Morina" },
      {
        role: { sq: "Balet", en: "Dance" },
        names: "Jeta Musolli, Aulone Nuhiu, Luljeta Ademi",
      },
      {
        role: { sq: "Kostume", en: "Costumes" },
        names: "Njomza Luci",
      },
      {
        role: { sq: "Skenografia", en: "Set" },
        names: "SERPENTINE",
      },
      {
        role: { sq: "Drita", en: "Lighting" },
        names: "Skënder Latifi, Albert Gashi",
      },
    ],
    activities: [
      {
        id: "premiere",
        title: { sq: "Premiera", en: "Premiere" },
        when: { sq: "25 gusht 2026", en: "25 August 2026" },
        kind: "performance",
        status: "past",
        summary: {
          sq: "Mbrëmja e hapjes së Genesis. Publiku kalon nëpër instalacione dhe hyn pastaj në shfaqje.",
          en: "The opening night of Genesis. The audience walks the installations, then enters the performance.",
        },
      },
      {
        id: "second-night",
        title: { sq: "Shfaqja e dytë", en: "Second performance" },
        when: { sq: "26 gusht 2026", en: "26 August 2026" },
        kind: "performance",
        status: "past",
        summary: {
          sq: "Përsëritja e premjerës, një natë pas hapjes.",
          en: "The premiere repeated, the night after the opening.",
        },
      },
      {
        id: "third-night",
        title: { sq: "Shfaqja e tretë", en: "Third performance" },
        when: { sq: "31 gusht 2026", en: "31 August 2026" },
        kind: "performance",
        status: "past",
        summary: {
          sq: "Mbyllja e ciklit të parë të shfaqjeve.",
          en: "The close of the first run of performances.",
        },
      },
      {
        id: "femart",
        title: {
          sq: "Karrocë në Ajër në FemArt",
          en: "Carriage in the Air at FemArt",
        },
        when: { sq: "29 shtator 2026", en: "29 September 2026" },
        kind: "performance",
        status: "past",
        summary: {
          sq: "Shfaqja u dha sërish në hapësirën e SERPENTINE, në programin e FemArt.",
          en: "The performance returned to the SERPENTINE space, within the FemArt programme.",
        },
      },
    ],
  },
  {
    slug: "genesis",
    title: { sq: "SERPENTINE — Genesis", en: "SERPENTINE — Genesis" },
    year: "2026",
    chapter: "genesis",
    status: "ongoing",
    cover: stage,
    summary: {
      sq: "Kapitulli i plotë i hapësirës: hapja, instalacionet e përhershme, muzika, dhe rezidencat që vazhdojnë.",
      en: "The space’s full chapter: the opening, the permanent installations, the music, and the residencies that continue.",
    },
    story: {
      sq: "Më 25 gusht 2026 SERPENTINE hapi programin artistik të plotë, të titulluar Genesis. Pas prologut të vitit të kaluar, hapësira u bë vend për krijim afatgjatë: tri hapësira teatrore, instalacione të përhershme, dhe një program rezidencash. Mbrëmja e hapjes e aktivizoi edhe uverturën muzikore, së bashku me Shkollën e Muzikës ROSETTE.",
      en: "On 25 August 2026 SERPENTINE opened its full artistic programme, titled Genesis. After the previous year’s prologue, the space became a place for long-term making: three theatre spaces, permanent installations, and a residency programme. The opening night also set the musical overture in motion, with the ROSETTE School of Music.",
    },
    partnerIds: ["rosette"],
    activities: [
      {
        id: "opening",
        title: { sq: "Mbrëmja e hapjes", en: "Opening night" },
        when: { sq: "25 gusht 2026", en: "25 August 2026" },
        kind: "opening",
        status: "past",
        summary: {
          sq: "Nisja zyrtare e programit Genesis, me premierën e “Karrocë në Ajër” dhe me ecjen e publikut nëpër instalacione.",
          en: "The official start of the Genesis programme, with the premiere of Carriage in the Air and the audience’s walk through the installations.",
        },
      },
      {
        id: "overture",
        title: {
          sq: "Uvertura — Nga hiri në tingull",
          en: "Overture — From Ashes to Sound",
        },
        when: { sq: "25 gusht 2026", en: "25 August 2026" },
        kind: "music",
        status: "past",
        summary: {
          sq: "Uvertura e SERPENTINE u aktivizua në mbrëmjen e hapjes, në bashkëpunim me Shkollën e Muzikës ROSETTE.",
          en: "The SERPENTINE overture was brought to life on opening night, with the ROSETTE School of Music.",
        },
      },
      {
        id: "permanent",
        title: {
          sq: "Instalacionet e përhershme",
          en: "The permanent installations",
        },
        when: { sq: "Nga gushti 2026", en: "From August 2026" },
        kind: "installation",
        status: "ongoing",
        summary: {
          sq: "Akuariumi i Kujtesës, Arra që pret tërmetin, Muzeu Emocional dhe Shtëpitë e Kujtimeve mbeten në hapësirë.",
          en: "The Aquarium of Memory, The Nut Awaiting the Earthquake, the Emotional Museum, and the Houses of Memory remain in the space.",
        },
      },
      {
        id: "residency-call",
        title: { sq: "Thirrje për rezidenca", en: "Residency invitation" },
        when: { sq: "E hapur", en: "Open" },
        kind: "residency",
        status: "ongoing",
        summary: {
          sq: "Artistë nga Kosova, rajoni dhe Evropa ftohen të zhvillojnë vepra të reja në hapësirë. Shkruani përmes formularit të kontaktit.",
          en: "Artists from Kosovo, the region, and Europe are invited to develop new work in the space. Write through the contact form.",
        },
      },
    ],
  },
  {
    slug: "prologue",
    title: { sq: "Prologu", en: "The Prologue" },
    year: "2025",
    chapter: "prologue",
    status: "completed",
    cover: forest,
    summary: {
      sq: "Kapitulli i parë i SERPENTINE: një performance që e hapi hapësirën, para programit të plotë.",
      en: "The first chapter of SERPENTINE: a performance that opened the space, before the full programme.",
    },
    story: {
      sq: "Në vitin 2025 SERPENTINE u prezantua me një prolog përmes një performance. Ishte hyrja, jo ende kapitulli i plotë. Në të njëjtën periudhë, 2025–2026, Arta Arifi konceptoi instalacionet artistike të hapësirës: dramaturgji, vend, tingull dhe performancë, rreth kujtesës, humbjes, mitit dhe marrëdhënies mes njeriut, natyrës dhe hapësirës.",
      en: "In 2025 SERPENTINE was introduced through a prologue performance. It was the entrance, not yet the full chapter. Across 2025–2026, Arta Arifi conceived the space’s artistic installations: dramaturgy, place, sound, and performance, around memory, loss, myth, and the relation of people, nature, and space.",
    },
    activities: [
      {
        id: "prologue-performance",
        title: { sq: "Performanca e prologut", en: "The prologue performance" },
        when: { sq: "2025", en: "2025" },
        kind: "performance",
        status: "past",
        summary: {
          sq: "Shfaqja me të cilën hapësira u prezantua për herë të parë.",
          en: "The performance with which the space was first introduced.",
        },
      },
      {
        id: "first-installations",
        title: {
          sq: "Nisja e instalacioneve",
          en: "The installations begin",
        },
        when: { sq: "2025–2026", en: "2025–2026" },
        kind: "installation",
        status: "past",
        summary: {
          sq: "Koncepti i instalacioneve të përhershme, që do të qëndronin në hapësirë me hapjen e Genesis.",
          en: "The conception of the permanent installations that would stand in the space at the opening of Genesis.",
        },
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function completedProjects() {
  return projects
    .filter((project) => project.status === "completed")
    .slice()
    .sort((a, b) => a.year.localeCompare(b.year));
}

export function projectsByChapter(chapter: Project["chapter"]) {
  return projects.filter((project) => project.chapter === chapter);
}

export function hasArchivePhotos(project: Project): project is Project & {
  archivePhotos: NonNullable<Project["archivePhotos"]>;
} {
  return project.status === "completed" && Boolean(project.archivePhotos?.length);
}

export function galleryProjects() {
  return completedProjects().filter(hasArchivePhotos).reverse();
}

export function youtubeFilms() {
  return projects.flatMap((project) =>
    project.activities.flatMap((activity) =>
      activity.youtubeId ? [{ project, activity, id: activity.youtubeId }] : [],
    ),
  );
}

export const placePhotos = {
  lead: hills,
  secondary: forest,
  wide: stone,
};
