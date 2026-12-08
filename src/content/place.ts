import type { Localized } from "./types";

export const installations = {
  museum: {
    title: { sq: "Muzeu Emocional", en: "The Emotional Museum" },
    text: {
      sq: "Një strukturë për atë që s’mbahet në vitrinë: ndjenja, humbje, dhe ajo që mbetet pasi ngjarja ka kaluar.",
      en: "A structure for what a vitrine cannot hold: feeling, loss, and what remains after the event has passed.",
    },
  },
  houses: {
    title: { sq: "Shtëpitë e Kujtimeve", en: "The Houses of Memory" },
    text: {
      sq: "Shtëpi të vogla brenda vendit, ku kujtesa merr dhomë, prag dhe një mënyrë për t’u vizituar.",
      en: "Small houses inside the place, where memory is given a room, a threshold, and a way to be visited.",
    },
  },
  aquarium: {
    title: { sq: "Akuariumi i Kujtesës", en: "The Aquarium of Memory" },
    text: {
      sq: "Një instalacion i përhershëm i hapur në mbrëmjen e Genesis, ku kujtesa mbahet si diçka që shihet përmes ujit.",
      en: "A permanent installation opened on the Genesis night, where memory is held as something seen through water.",
    },
  },
  earthquake: {
    title: { sq: "Arra që pret tërmetin", en: "The Nut Awaiting the Earthquake" },
    text: {
      sq: "Një vepër e qëndrueshme në hapësirë, e krijuar për SERPENTINE dhe e pranishme që nga hapja.",
      en: "A lasting work in the space, made for SERPENTINE and present since the opening.",
    },
  },
  overture: {
    title: {
      sq: "Uvertura — Nga hiri në tingull",
      en: "Overture — From Ashes to Sound",
    },
    text: {
      sq: "Instalacion zanor. Në hapje u aktivizua me Shkollën e Muzikës ROSETTE, dhe muzika u bë pjesë e ecjes nëpër vend.",
      en: "A sound installation. At the opening it was brought to life with the ROSETTE School of Music, and music became part of the walk through the place.",
    },
  },
} satisfies Record<string, { title: Localized; text: Localized }>;

export const founders: {
  id: string;
  name: string;
  role: Localized;
  text: Localized;
}[] = [
  {
    id: "arta",
    name: "Arta Arifi",
    role: {
      sq: "Bashkëthemeluese dhe bashkëdrejtuese · dramaturgji",
      en: "Co-founder and co-director · dramaturgy",
    },
    text: {
      sq: "Dramaturge dhe artiste shumëdisiplinare nga Kosova, autore e më shumë se dhjetë veprave të botuara. Veprat e saj janë vënë në skenë dhe janë njohur në Kosovë dhe jashtë. Ndër më të njohurat është “The Woman in the Window”. Në vitet 2025–2026 ajo konceptoi dhe krijoi instalacionet artistike të SERPENTINE, duke bashkuar dramaturgjinë, hapësirën, tingullin dhe performancën. Puna e saj hulumton kujtesën, humbjen, mitin dhe marrëdhënien mes njeriut, natyrës dhe vendit.",
      en: "A playwright and multidisciplinary artist from Kosovo, and the author of more than ten published plays. Her work has been staged and recognised in Kosovo and abroad. Among the best known is The Woman in the Window. In 2025–2026 she conceived and created SERPENTINE’s artistic installations, bringing dramaturgy, space, sound, and performance together. Her work explores memory, loss, myth, and the relation of people, nature, and place.",
    },
  },
  {
    id: "ilirjana",
    name: "Ilirjana Arifi",
    role: {
      sq: "Bashkëthemeluese dhe drejtuese · regji",
      en: "Co-founder and director · direction",
    },
    text: {
      sq: "Regjisore teatri nga Kosova, me vite punë në projekte skenike dhe kulturore. Puna e saj bashkon teatrin, traditën, kujtesën dhe kërkimin e formave të reja. Është drejtoreshë e TANA Production dhe drejtuese e hapësirës kulturore SERPENTINE, ku punon me artistë dhe projekte që mbajnë kulturën, identitetin dhe krijimtarinë bashkëkohore.",
      en: "A theatre director from Kosovo, with years of work on stage and cultural projects. Her practice brings together theatre, tradition, memory, and the search for new forms. She is the director of TANA Production and director of SERPENTINE cultural space, where she works with artists and projects that hold culture, identity, and contemporary making together.",
    },
  },
];
