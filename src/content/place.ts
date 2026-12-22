import type { Localized } from "./types";

export const installations = {
  museum: {
    title: { sq: "Muzeu Emocional", en: "The Emotional Museum" },
    text: {
      sq: "Një botë e krijuar për të krijuar. Brenda Muzeut Emocional, artistët mund të krijojnë vepra të reja mbi një skenografi permanente.",
      en: "A world created for creating. Inside the Emotional Museum, artists can create new works on a permanent scenography.",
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
      sq: "Akuariumi i kujtesës, ase “Fijet e trunit të babës tem pak para harresës së madhe”.",
      en: "The Aquarium of Memory, or “The Threads of My Father’s Brain Shortly Before the Great Forgetting”.",
    },
  },
  earthquake: {
    title: { sq: "Arra që pret tërmetin", en: "The Nut Awaiting the Earthquake" },
    text: {
      sq: "Një shtëpi pezull, instalacion i krijuar brenda botës së Muzeut Emocional.",
      en: "A suspended house, an installation created within the world of the Emotional Museum.",
    },
  },
  overture: {
    title: {
      sq: "Uvertura — Nga hiri në tingull",
      en: "Overture — From Ashes to Sound",
    },
    text: {
      sq: "Lisat e thatë me kutitë rezonante. Rrugica drejt skenës është instalacion permanent në Serpentine dhe do të përdoret edhe për koncerte artistike.",
      en: "The dry oaks with the resonant boxes. The path toward the stage is a permanent installation at Serpentine and will also be used for artistic concerts.",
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
