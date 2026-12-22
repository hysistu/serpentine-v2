import type { Localized } from "./types";

export type OriginalPhoto = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
};

export const photos = {
  pathAutumn: {
    src: "/images/original/uvertura-rrugica-vjeshte.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Rrugica drejt skenës, me kutitë rezonante të vendosura mbi lisat e djegur",
      en: "The path toward the stage, with resonant boxes mounted on the burned oaks",
    },
    caption: {
      sq: "Fotografia origjinale e rrugicës pa muzikantë",
      en: "The original photograph of the path without musicians",
    },
  },
  path: {
    src: "/images/original/uvertura-rrugica.jpg",
    width: 2000,
    height: 1493,
    alt: {
      sq: "Rrugica e tingullit me kutitë rezonante përgjatë lisave",
      en: "The path of sound, with resonant boxes along the oaks",
    },
  },
  musicians: {
    src: "/images/original/uvertura-muzikantet.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Muzikantët në rrugicën e Uverturës, pranë kutive rezonante",
      en: "Musicians on the Overture path, beside the resonant boxes",
    },
    caption: {
      sq: "Fotografia me muzikantët",
      en: "Photograph with the musicians",
    },
  },
  box: {
    src: "/images/original/uvertura-kutia-rezonante.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Kuti rezonante e montuar në një lis, përballë murit prej guri",
      en: "A resonant box mounted on an oak, against the stone wall",
    },
    caption: { sq: "Kutia rezonante", en: "The resonant box" },
  },
  boxDetail: {
    src: "/images/original/uvertura-detaji-kutive.jpg",
    width: 2000,
    height: 1493,
    alt: {
      sq: "Detaj i kutive rezonante dhe telave muzikorë përgjatë rrugicës",
      en: "Detail of the resonant boxes and musical strings along the path",
    },
    caption: {
      sq: "Detaji i telave muzikorë",
      en: "Detail of the musical strings",
    },
  },
  burnedOaks: {
    src: "/images/original/uvertura-lisat-e-djegur.jpg",
    width: 1145,
    height: 2000,
    alt: {
      sq: "Lisat e djegur pranë murit prej guri",
      en: "The burned oaks beside the stone wall",
    },
    caption: { sq: "Lisat e djegur", en: "The burned oaks" },
  },
  frame: {
    src: "/images/original/skulpture-kornize.jpg",
    width: 2000,
    height: 1493,
    alt: {
      sq: "Skulpturë-instrument prej druri me tela muzikorë, e vendosur mes degëve",
      en: "A wooden sculpture-instrument with musical strings, set among branches",
    },
  },
  circle: {
    src: "/images/original/skulpture-rrethore.jpg",
    width: 2000,
    height: 1493,
    alt: {
      sq: "Skulpturë rrethore prej druri me tela muzikorë, e mbështetur në trung",
      en: "A circular wooden sculpture with musical strings, resting on a trunk",
    },
  },
  hut: {
    src: "/images/original/muzeu-kasolle.jpg",
    width: 2000,
    height: 1493,
    alt: {
      sq: "Kasolle e vogël prej druri dhe skulpturë-instrument në Muzeun Emocional",
      en: "A small wooden hut and a sculpture-instrument in the Emotional Museum",
    },
  },
  inside: {
    src: "/images/original/muzeu-instrumenti-brenda.jpg",
    width: 2000,
    height: 1493,
    alt: {
      sq: "Instrument prej druri brenda kasolles së Muzeut Emocional",
      en: "A wooden instrument inside a hut in the Emotional Museum",
    },
  },
  night: {
    src: "/images/original/skulpture-nate.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Skulptura rrethore me tela, e ndriçuar natën",
      en: "The circular sculpture with strings, lit at night",
    },
  },
  figure1: {
    src: "/images/original/skulpture-figure-1.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Skulpturë-instrument në formë figure, me tela muzikorë, e vendosur në pemë",
      en: "A figure-shaped sculpture-instrument with musical strings, set in a tree",
    },
  },
  figure2: {
    src: "/images/original/skulpture-figure-2.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Skulpturë-instrument prej druri, guri dhe telash muzikorë",
      en: "A sculpture-instrument made of wood, stone, and musical strings",
    },
    caption: {
      sq: "Skulpturë-instrument në Serpentine, e realizuar me dru, gurë dhe tela muzikorë.",
      en: "A sculpture-instrument at Serpentine, made from wood, stone, and musical strings.",
    },
  },
  figure3: {
    src: "/images/original/skulpture-figure-3.jpg",
    width: 1500,
    height: 2000,
    alt: {
      sq: "Skulpturë-instrument prej druri në formë figure",
      en: "A wooden figure-shaped sculpture-instrument",
    },
  },
} satisfies Record<string, OriginalPhoto>;

export const museumStory = {
  subtitle: {
    sq: "Një botë e krijuar për të krijuar.",
    en: "A world created for creating.",
  },
  paragraphs: {
    sq: [
      "SERPENTINE konceptoi idenë e një Muzeu Emocional, brenda të cilit artistët mund të krijojnë vepra të reja mbi një skenografi permanente.",
      "Ideja e Muzeut Emocional e ka zanafillën shumë vite më parë, kur në fshat kishte shumë pak banorë dhe pothuajse gjithçka dukej e braktisur.",
      "Pas gjithë këtyre viteve, lindi ideja për të rikrijuar një copëz të fshatit të braktisur, të cilën e quajtëm Muzeu Emocional.",
      "Brenda tij vendosëm elemente të ndryshme: kasolle të vogla, nji lumë i vogël, baltë, kashtë, dru, gurë, bimë edhe gjurmë të nji jete që mund të ketë ekzistuar, dikur.",
      "Lisat e djegur i rikthyem në diçka të gjallë.",
      "Kështu lindi edhe uvertura e SERPENTINE, “Lisat e thatë me kutitë rezonante”, ase “Nga hiri në tingull”.",
      "Krijuam edhe një shtëpi pezull — instalacionin “Arra që pret tërmetin”.",
      "Më pas vazhduam me akuariumin e kujtesës, ase “Fijet e trunit të babës tem pak para harresës së madhe”.",
      "Muzeu Emocional u konceptua me qëllimin e krijimit të nji përvoje artistike gjithëpërfshirëse.",
      "Diçka që publiku mund ta dëgjojë, ta prekë dhe ta përjetojë si një kujtim të vetin.",
      "Nga kjo botë skenografike lindi vepra “Karrocë në Ajr”, një prodhim unik teatror.",
    ],
    en: [
      "SERPENTINE conceived the idea of an Emotional Museum, within which artists can create new works on a permanent scenography.",
      "The idea of the Emotional Museum began many years ago, when the village had very few inhabitants and almost everything seemed abandoned.",
      "After all these years, the idea arose to recreate a small piece of the abandoned village, which we called the Emotional Museum.",
      "Inside it we placed different elements: small huts, a small stream, mud, straw, wood, stones, plants, and traces of a life that may once have existed.",
      "We brought the burned oaks back as something alive.",
      "From this, the SERPENTINE overture was born: “The Dry Oaks with the Resonant Boxes”, or “From Ashes to Sound”.",
      "We also created a suspended house — the installation “The Nut Awaiting the Earthquake”.",
      "Then we continued with the Aquarium of Memory, or “The Threads of My Father’s Brain Shortly Before the Great Forgetting”.",
      "The Emotional Museum was conceived with the aim of creating an all-encompassing artistic experience.",
      "Something the audience can hear, touch, and experience as a memory of their own.",
      "From this scenographic world came the work “Carriage in the Air”, a unique theatrical production.",
    ],
  },
  question: {
    sq: "Çka nëse në një vend ku pothuajse nuk ka asgjë, lind diçka e re?",
    en: "What if, in a place where there is almost nothing, something new is born?",
  },
  experience: {
    sq: "An immersive artistic experience",
    en: "An immersive artistic experience",
  },
};

export const overtureStory = {
  kicker: { sq: "01 · Uvertura e Serpentine", en: "01 · The Serpentine Overture" },
  title: { sq: "Uvertura në Serpentine", en: "Overture at Serpentine" },
  subtitle: { sq: "Nga hiri në tingull", en: "From Ashes to Sound" },
  work: {
    sq: "Lisat e thatë me kutitë rezonante.",
    en: "The dry oaks with the resonant boxes.",
  },
  intro: {
    sq: "Në qetësinë e malit, edhe zhurmat më të vogla bëhen tingull. Në rrugicën drejt skenës, kutitë rezonante u vendosën mbi lisa të djegur, duke krijuar një instalacion që publiku mund ta eksplorojë dhe ta përjetojë gjatë ecjes.",
    en: "In the quiet of the mountain, even the smallest sounds become music. Along the path toward the stage, the resonant boxes were placed on burned oaks, creating an installation that the audience can explore and experience while walking.",
  },
  paragraphs: {
    sq: [
      "Meqë në fshat, nga qetësia e malit, edhe zhurmat më të vogla të insekteve duken më të theksuara. Fshati ka lartësi mbidetare 1 mijë metra. Kur fryn era, zhurma që krijohet ngjan si muzikë.",
      "Kështu ne vendosëm që në rrugicën drejt skenës të vendosim kutitë rezonante, të cilat do të jepnin tinguj. Vendosëm tela muzikorë nëpër kuti dhe i ngjitëm në lisa përgjatë rrugicës. Gjatë ecjes mund të provohen edhe tingujt nëpër këto kuti.",
      "Kjo rrugicë u bë edhe pjesë e shfaqjes “Karrocë në Ajr”. Nxënës të shkollës së muzikës, në hapjen e saj, performuan tinguj muzikorë.",
      "Kjo rrugicë është instalacion permanent në Serpentine. Do të përdoret edhe për koncerte artistike.",
    ],
    en: [
      "In the village, because of the quiet of the mountain, even the smallest sounds of insects seem more pronounced. The village lies 1,000 metres above sea level. When the wind blows, the sound it creates resembles music.",
      "So we decided to place resonant boxes along the path toward the stage, boxes that would give off sounds. We placed musical strings in the boxes and attached them to the oaks along the path. While walking, visitors can also try the sounds of these boxes.",
      "This path also became part of the performance “Carriage in the Air”. Students from the music school performed musical sounds at its opening.",
      "This path is a permanent installation at Serpentine. It will also be used for artistic concerts.",
    ],
  },
  processTitle: { sq: "Procesi i krijimit", en: "The making of the work" },
  processText: {
    sq: "Vendosëm tela muzikorë nëpër kuti dhe i montuam ato në lisat e djegur përgjatë rrugicës.",
    en: "We placed musical strings in the boxes and mounted them on the burned oaks along the path.",
  },
  performanceTitle: { sq: "Performanca", en: "Performance" },
  performanceText: {
    sq: "Në mbrëmjen e hapjes, nxënës të shkollës së muzikës performuan në këto instrumente. Sot, Uvertura e SERPENTINE mbetet një instalacion permanent, i cili do të shërbejë edhe për koncerte artistike.",
    en: "On the opening evening, students from the music school performed on these instruments. Today, the SERPENTINE Overture remains a permanent installation, which will also serve artistic concerts.",
  },
  albumTitle: { sq: "Albumi i procesit", en: "Album of the process" },
};

export const natureStory = {
  kicker: { sq: "03 · Natyra", en: "03 · Nature" },
  title: { sq: "Natyra si bashkëkrijuese", en: "Nature as co-creator" },
  subtitle: {
    sq: "Skulpturë, muzikë dhe ripërdorim i materialeve natyrore.",
    en: "Sculpture, music, and the reuse of natural materials.",
  },
  paragraphs: {
    sq: [
      "Lisat rezonantë nuk janë vetëm element skenografikë apo muzikorë. Në disa prej tyre është krijuar edhe hapësirë për zogjtë, në mënyrë që instalacioni të mbetet i hapur ndaj vetë natyrës. Me vendosjen e mikrofonëve, tingulli nuk krijohet vetëm nga njeriu, por edhe nga lëvizjet e zogjve dhe gjallëria e stinës. Kështu, vepra ruan një raport të drejtpërdrejtë me ekosistemin dhe e kthen natyrën në bashkëkrijuese të saj.",
      "Nga druri, gurët dhe telat muzikorë krijuam një skulpturë që është njëkohësisht edhe instrument muzikor. Kështu, materia e natyrës merr një formë të re artistike përmes tingullit.",
      "Si pjesë e skenografisë së Serpentine-s, u krijuan skulptura-instrumente prej druri, guri dhe materialesh natyrore, të integruara në peizazhin malor.",
      "Në disa prej tyre u vendos kashtë, duke ruajtur lidhjen me ekosistemin, ndërsa në pranverë planifikohet vendosja e mikrofonëve, në mënyrë që lëvizjet dhe tingujt e zogjve të bëhen pjesë e veprës.",
    ],
    en: [
      "The resonant oaks are not only scenographic or musical elements. In some of them, space has also been made for birds, so that the installation remains open to nature itself. With microphones placed there, the sound is created not only by people, but also by the movements of birds and the life of the season. In this way, the work keeps a direct relationship with the ecosystem and makes nature its co-creator.",
      "From wood, stones, and musical strings we created a sculpture that is at the same time a musical instrument. In this way, the material of nature takes on a new artistic form through sound.",
      "As part of the scenography of Serpentine, sculpture-instruments were created from wood, stone, and natural materials, integrated into the mountain landscape.",
      "Straw was placed in some of them, keeping the connection with the ecosystem, while microphones are planned for the spring, so that the movements and sounds of birds become part of the work.",
    ],
  },
  oaksTitle: {
    sq: "Lisat me kutitë rezonante",
    en: "The oaks with the resonant boxes",
  },
  oaksText: {
    sq: "Edhe në skenografinë e Muzeut Emocional, lisat e djegur u rikthyen si prani të gjalla. Mbi trungjet e tyre vendosëm kuti rezonante dhe tela, duke krijuar një element që lidh tingullin, kujtesën dhe hapësirën.",
    en: "In the scenography of the Emotional Museum as well, the burned oaks returned as living presences. On their trunks we placed resonant boxes and strings, creating an element that connects sound, memory, and space.",
  },
  quote: {
    sq: "Një formë që mund të dëgjohet, të shihet dhe të rikthehet nga një vepër në tjetrën.",
    en: "A form that can be heard, seen, and carried from one work into another.",
  },
};

export const relatedLabels = {
  sq: {
    overture: "Uvertura — Nga hiri në tingull",
    earthquake: "Arra që pret tërmetin",
    aquarium: "Akuariumi i Kujtesës",
    carriage: "Karrocë në Ajr",
    museum: "Muzeu Emocional",
    nature: "Natyra si bashkëkrijuese",
  },
  en: {
    overture: "Overture — From Ashes to Sound",
    earthquake: "The Nut Awaiting the Earthquake",
    aquarium: "The Aquarium of Memory",
    carriage: "Carriage in the Air",
    museum: "The Emotional Museum",
    nature: "Nature as co-creator",
  },
};
