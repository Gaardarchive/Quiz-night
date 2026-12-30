import type { QuizSummary } from "@/types/quiz";

/**
 * Curated Phase 1 quiz catalog.
 * Kept strictly separated from UI components so Phase 2 can swap in a CMS or
 * database loader cleanly.
 */
export const CURATED_QUIZZES: QuizSummary[] = [
  {
    slug: "bravo-badminton-brands",
    category: "general",
    difficulty: "balanced",
    featured: true,
    estimatedMinutes: 35,
    totalPoints: 25,
    accentTone: "emerald",
    title: {
      en: "Bravo, Badminton & Brands",
      da: "Bravo, Badminton & Brands",
    },
    subtitle: {
      en: "25 questions mixing reality drama, blazing smashes & iconic logos.",
      da: "25 spørgsmål med reality-drama, hårde smash & ikoniske logoer.",
    },
    description: {
      en: "Four lively rounds covering Bravo's juiciest moments, badminton legends and records, hidden brand secrets, and a Triple-B finale.",
      da: "Fire livlige runder med Bravos største øjeblikke, badmintonlegender og rekorder, skjulte logo-hemmeligheder og en Triple-B finale.",
    },
    vibeTag: {
      en: "Triple-B Special",
      da: "Triple-B Special",
    },
    idealTeamSize: {
      en: "2–8",
      da: "2–8",
    },
    recommendedTimer: "standard",
    hostPitch: {
      id: "pitch-bravo-badminton-brands",
      mood: "impressed",
      text: {
        en: "Reality drama, flying feathers, and billion-dollar logos! All you need is a paper and a pen.",
        da: "Reality-drama, flyvende fjer og milliardstore logoer! Alt I skal bruge, er papir og en kuglepen.",
      },
      stageNote: {
        en: "Serves a dramatic invisible smash.",
        da: "Leverer et dramatisk usynligt smash.",
      },
    },
    rounds: [
      {
        id: "bbb-r1",
        number: 1,
        title: { en: "Bravo & Reality Drama", da: "Bravo & Reality-drama" },
        description: {
          en: "Table flips, yachts, and late-night gossip.",
          da: "Bordkast, luksusyachts og sen aften-sladder.",
        },
        questionCount: 6,
        questionTypes: ["multiple_choice", "open_answer", "true_false"],
        hostNote: { en: "Zero chill allowed!", da: "Fuldt drama!" },
      },
      {
        id: "bbb-r2",
        number: 2,
        title: { en: "Badminton & Big Smashes", da: "Badminton & Hårde Smash" },
        description: {
          en: "Feathers, gold medals, and blistering speed.",
          da: "Fjerbolde, guldmedaljer og lynhurtige dueller.",
        },
        questionCount: 6,
        questionTypes: ["closest_number", "open_answer", "multiple_choice", "true_false"],
        hostNote: { en: "Eyes on the shuttle!", da: "Øjnene på bolden!" },
      },
      {
        id: "bbb-r3",
        number: 3,
        title: { en: "Brands, Logos & Secrets", da: "Brands, Logoer & Hemmeligheder" },
        description: {
          en: "Hidden animals, family feuds, and origin stories.",
          da: "Skjulte dyr, familiefejde og vilde begyndelser.",
        },
        questionCount: 6,
        questionTypes: ["open_answer", "multiple_choice", "true_false"],
        hostNote: { en: "Look closer!", da: "Kig godt efter!" },
      },
      {
        id: "bbb-r4",
        number: 4,
        title: { en: "The Triple-B Finale", da: "Triple-B Finalen" },
        description: {
          en: "Fast smashes, hidden arrows, and big guesses.",
          da: "Lynhurtige smash, skjulte pile og skarpe gæt.",
        },
        questionCount: 7,
        questionTypes: ["closest_number", "open_answer", "multiple_choice"],
        hostNote: { en: "DRUMROLL PLEASE!", da: "TROMMEHVIRVEL, TAK!" },
      },
    ],
  },
  {
    slug: "new-years-2026",
    category: "general",
    difficulty: "balanced",
    featured: true,
    estimatedMinutes: 35,
    totalPoints: 25,
    accentTone: "coral",
    title: {
      en: "2026 New Year's Quiz",
      da: "Nytårsquiz 2026",
    },
    subtitle: {
      en: "25 verified highlights from 2026 — sport, Eurovision, Oscars, Denmark & space.",
      da: "25 rigtige spørgsmål om 2026 — sport, Eurovision, Oscars, Danmark & rummet.",
    },
    description: {
      en: "Celebrate the year that was! Four punchy rounds covering the 2026 World Cup, Winter Olympics, Danish election, Artemis II, Eurovision, and more.",
      da: "Fejr året der gik! Fire skarpe runder om VM 2026, Vinter-OL, folketingsvalget, Artemis II, Eurovision og meget mere.",
    },
    vibeTag: {
      en: "New Year's Special",
      da: "Nytårsspecial",
    },
    idealTeamSize: {
      en: "2–8",
      da: "2–8",
    },
    recommendedTimer: "standard",
    hostPitch: {
      id: "pitch-new-years-2026",
      mood: "impressed",
      text: {
        en: "YES DARLING, happy New Year! Twenty-five moments from 2026 — grab the bubbles!",
        da: "JA, SKAT, godt nytår! Femogtyve højdepunkter fra 2026 — frem med boblerne!",
      },
      stageNote: {
        en: "Raises a sparkling champagne toast.",
        da: "Løfter glasset til en nytårsskål.",
      },
    },
    rounds: [
      {
        id: "ny26-r1",
        number: 1,
        title: { en: "Sport & Gold Medals", da: "Sport & Guldmedaljer" },
        description: {
          en: "World Cup, Winter Olympics, handball gold, Tour de France & F1.",
          da: "VM, Vinter-OL, håndboldguld, Tour de France og Formel 1.",
        },
        questionCount: 6,
        questionTypes: ["multiple_choice", "open_answer", "true_false"],
        hostNote: { en: "What a year for Denmark!", da: "Sikke et sportsår!" },
      },
      {
        id: "ny26-r2",
        number: 2,
        title: { en: "Music, Film & Glitter", da: "Musik, Film & Glimmer" },
        description: {
          en: "Eurovision, Super Bowl, Grammys, Oscars & box office.",
          da: "Eurovision, Super Bowl, Grammys, Oscars & biografhits.",
        },
        questionCount: 6,
        questionTypes: ["multiple_choice", "open_answer"],
        hostNote: { en: "Bring the red carpet!", da: "Frem med den røde løber!" },
      },
      {
        id: "ny26-r3",
        number: 3,
        title: { en: "Headlines & History", da: "Overskrifter & Historie" },
        description: {
          en: "Danish election, Artemis II, solar eclipse, Nobel & X Factor.",
          da: "Folketingsvalg, Artemis II, solformørkelse, Nobel & X Factor.",
        },
        questionCount: 6,
        questionTypes: ["multiple_choice", "open_answer", "true_false"],
        hostNote: { en: "Who watched the news?", da: "Hvem fulgte med?" },
      },
      {
        id: "ny26-r4",
        number: 4,
        title: { en: "2026 Numbers & Finale", da: "Tal fra 2026 & Finale" },
        description: {
          en: "Closest guesses crown tonight's New Year's winner!",
          da: "Tætte gæt kårer aftenens nytårsvinder!",
        },
        questionCount: 7,
        questionTypes: ["closest_number", "multiple_choice"],
        hostNote: { en: "DRUMROLL PLEASE!", da: "TROMMEHVIRVEL, TAK!" },
      },
    ],
  },
  {
    slug: "the-friday-regular",
    category: "general",
    difficulty: "balanced",
    featured: true,
    estimatedMinutes: 45,
    totalPoints: 32,
    accentTone: "brass",
    title: {
      en: "Friday Night Fever",
      da: "Fredagsstamgæsten",
    },
    subtitle: {
      en: "Fully playable! 4 rounds, 32 verified questions, real host voice.",
      da: "Klar til spil! 4 runder, 32 rigtige spørgsmål og ægte værtsstemme.",
    },
    description: {
      en: "Our first complete playable quiz — general knowledge, Nordic quirks, pop & cinema, and a big-numbers finale.",
      da: "Vores første fuldt spilbare quiz — almen viden, nordiske særheder, pop og film samt en stor talfinale.",
    },
    vibeTag: {
      en: "Playable Now",
      da: "Klar til Spil",
    },
    idealTeamSize: {
      en: "2–8",
      da: "2–8",
    },
    recommendedTimer: "standard",
    hostPitch: {
      id: "pitch-friday-regular",
      mood: "amused",
      text: {
        en: "YES DARLING! Friday Night Fever — thirty-two questions made for loud laughs and legendary comebacks.",
        da: "JA, SKAT! Fredagsstamgæsten — toogtredive spørgsmål skabt til høje grin og legendariske comebacks.",
      },
      stageNote: {
        en: "Gives a fierce little shoulder shimmy.",
        da: "Laver et lille, fabelagtigt skuldershimmy.",
      },
      audioClipKey: "quiz/the-friday-regular/intro",
    },
    rounds: [
      {
        id: "fr-r1",
        number: 1,
        title: {
          en: "Warm-Up With Attitude",
          da: "Opvarmning Med Attitude",
        },
        description: {
          en: "Crisp general knowledge to wake up every table.",
          da: "Skarp almen viden der vækker hele rummet.",
        },
        questionCount: 8,
        questionTypes: ["multiple_choice", "true_false", "open_answer"],
        hostNote: {
          en: "Give me a little drama!",
          da: "Giv mig lidt drama!",
        },
      },
      {
        id: "fr-r2",
        number: 2,
        title: {
          en: "Nordic Charm & Quirks",
          da: "Nordisk Charme & Særheder",
        },
        description: {
          en: "History, geography, design, and local pride.",
          da: "Historie, geografi, design og lidt lokal stolthed.",
        },
        questionCount: 8,
        questionTypes: ["multiple_choice", "true_false", "open_answer"],
        hostNote: {
          en: "Oh honey, show me what you know!",
          da: "Åh søde, vis hvad I kan!",
        },
      },
      {
        id: "fr-r3",
        number: 3,
        title: {
          en: "Pop, Cinema & Iconics",
          da: "Pop, Film & Ikoner",
        },
        description: {
          en: "Big anthems, box-office moments, and guilty pleasures.",
          da: "Store hits, biografklassikere og rene guilty pleasures.",
        },
        questionCount: 8,
        questionTypes: ["multiple_choice", "true_false", "open_answer"],
        hostNote: {
          en: "Lights down, drama up!",
          da: "Dæmp lyset, skru op for dramaet!",
        },
      },
      {
        id: "fr-r4",
        number: 4,
        title: {
          en: "Big Numbers, Big Finish",
          da: "Store Tal, Stor Finale",
        },
        description: {
          en: "Closest guesses and high-energy tiebreakers decide the crown.",
          da: "Tætte gæt og store finaler afgør, hvem der løber med sejren.",
        },
        questionCount: 8,
        questionTypes: ["closest_number", "open_answer"],
        hostNote: {
          en: "DRUMROLL PLEASE!",
          da: "TROMMEHVIRVEL, TAK!",
        },
      },
    ],
  },
  {
    slug: "nordic-noir-and-nonsense",
    category: "nordic",
    difficulty: "fiendish",
    featured: true,
    estimatedMinutes: 50,
    totalPoints: 45,
    accentTone: "emerald",
    title: {
      en: "Scandi Glam & Drama",
      da: "Nordisk Glam & Drama",
    },
    subtitle: {
      en: "Pastries, pop stars, knitwear, and wild facts.",
      da: "Bagværk, popstjerner, strik og vilde fakta.",
    },
    description: {
      en: "A cheeky bilingual celebration of everything iconic, eccentric, and gloriously dramatic about the North.",
      da: "En flabet, tosproget hyldest til alt det ikoniske, skæve og herligt dramatiske ved Norden.",
    },
    vibeTag: {
      en: "Bilingual Special",
      da: "Tosproget Special",
    },
    idealTeamSize: {
      en: "3–6",
      da: "3–6",
    },
    recommendedTimer: "relaxed",
    hostPitch: {
      id: "pitch-nordic-noir",
      mood: "skeptical",
      text: {
        en: "Oh honey! Think you know your Nordic icons? Prove it on the big screen!",
        da: "Åh søde! Tror I, at I kender de nordiske ikoner? Bevis det på storskærmen!",
      },
      stageNote: {
        en: "Snaps open a glittering fan.",
        da: "Slår en glitrende vifte op.",
      },
      audioClipKey: "quiz/nordic-noir-and-nonsense/intro",
    },
    rounds: [
      {
        id: "nn-r1",
        number: 1,
        title: {
          en: "Icons & Outfits",
          da: "Ikoner & Outfits",
        },
        description: {
          en: "TV legends, royal style, and unforgettable Nordic drama.",
          da: "TV-legender, kongelig stil og uforglemmeligt drama.",
        },
        questionCount: 8,
        questionTypes: ["image", "multiple_choice"],
        hostNote: {
          en: "I approve of the drama.",
          da: "Jeg godkender dramaet.",
        },
      },
      {
        id: "nn-r2",
        number: 2,
        title: {
          en: "Truth or Fjord?",
          da: "Sandhed eller Fjord?",
        },
        description: {
          en: "Real Nordic traditions — or outrageous nonsense?",
          da: "Ægte nordisk tradition — eller det rene vrøvl?",
        },
        questionCount: 10,
        questionTypes: ["true_false"],
        hostNote: {
          en: "Oh honey, trust nobody.",
          da: "Åh søde, stol ikke på nogen.",
        },
      },
      {
        id: "nn-r3",
        number: 3,
        title: {
          en: "Friendly Rivalries",
          da: "Kærlig Rivalisering",
        },
        description: {
          en: "Pastries, Eurovision glory, and classic neighbor banter.",
          da: "Bagværk, Melodi Grand Prix og klassisk drilleri.",
        },
        questionCount: 8,
        questionTypes: ["open_answer", "ordering"],
        hostNote: {
          en: "Play nice, darlings.",
          da: "Opfør jer pænt, skattebasser.",
        },
      },
      {
        id: "nn-r4",
        number: 4,
        title: {
          en: "Wild Numbers",
          da: "Vilde Tal",
        },
        description: {
          en: "Big, bold closest-number guesses to steal the crown.",
          da: "Store, modige gæt der kan snuppe kronen.",
        },
        questionCount: 5,
        questionTypes: ["closest_number"],
        hostNote: {
          en: "DRUMROLL PLEASE!",
          da: "TROMMEHVIRVEL, TAK!",
        },
      },
    ],
  },
  {
    slug: "bangers-and-bad-decisions",
    category: "music",
    difficulty: "casual",
    featured: false,
    estimatedMinutes: 40,
    totalPoints: 36,
    accentTone: "coral",
    title: {
      en: "Disco, Divas & Bangers",
      da: "Disco, Divaer & Hits",
    },
    subtitle: {
      en: "Crank the volume — zero shyness allowed.",
      da: "Skru op for lyden — ingen generthed tilladt.",
    },
    description: {
      en: "An electric music night packed with massive intros, guilty pleasures, and full-volume chorus energy.",
      da: "En elektrisk musikaften fyldt med store introer, guilty pleasures og ren omkvædsenergi.",
    },
    vibeTag: {
      en: "Audio Party",
      da: "Musikfest",
    },
    idealTeamSize: {
      en: "2–8",
      da: "2–8",
    },
    recommendedTimer: "pub_speed",
    hostPitch: {
      id: "pitch-bangers",
      mood: "impressed",
      text: {
        en: "YES DARLING! Singing along is technically not required — just heavily encouraged.",
        da: "JA, SKAT! Det er ikke et krav at synge med — men det bliver stærkt opfordret.",
      },
      stageNote: {
        en: "Double jazz hands.",
        da: "Dobbelte jazzhænder.",
      },
      audioClipKey: "quiz/bangers-and-bad-decisions/intro",
    },
    rounds: [
      {
        id: "bb-r1",
        number: 1,
        title: {
          en: "Hit the Intro",
          da: "Gæt Introen",
        },
        description: {
          en: "Catch the song in seconds before the room erupts.",
          da: "Fang sangen på sekunder, før hele rummet bryder ud.",
        },
        questionCount: 10,
        questionTypes: ["audio"],
        hostNote: {
          en: "Turn it UP, darling!",
          da: "Skru OP, skat!",
        },
      },
      {
        id: "bb-r2",
        number: 2,
        title: {
          en: "Drama Lyrics",
          da: "Dramatiske Tekster",
        },
        description: {
          en: "Pop classics delivered like high-stakes soap operas.",
          da: "Popklassikere læst op som rent melodrama.",
        },
        questionCount: 8,
        questionTypes: ["multiple_choice", "open_answer"],
        hostNote: {
          en: "Give me a little drama!",
          da: "Giv mig lidt drama!",
        },
      },
      {
        id: "bb-r3",
        number: 3,
        title: {
          en: "Cover Stars",
          da: "Pladecover-stjerner",
        },
        description: {
          en: "Name the icon from a glimpse of album art.",
          da: "Gæt stjernen ud fra et glimt af coveret.",
        },
        questionCount: 6,
        questionTypes: ["image"],
        hostNote: {
          en: "Fierce fashion choices only.",
          da: "Kun de vildeste outfits.",
        },
      },
      {
        id: "bb-r4",
        number: 4,
        title: {
          en: "Chart Timeline",
          da: "Hittets Tidslinje",
        },
        description: {
          en: "Rank dance-floor legends from earliest to latest.",
          da: "Sortér dansegulvets legender i rigtig rækkefølge.",
        },
        questionCount: 6,
        questionTypes: ["ordering", "closest_number"],
        hostNote: {
          en: "You were fabulous, darling!",
          da: "I var fabelagtige, skat!",
        },
      },
    ],
  },
  {
    slug: "blockbuster-alibi",
    category: "film_tv",
    difficulty: "balanced",
    featured: false,
    estimatedMinutes: 45,
    totalPoints: 40,
    accentTone: "slate",
    title: {
      en: "Red Carpet Roulette",
      da: "Rød Løber Roulette",
    },
    subtitle: {
      en: "Movies, TV gossip, and iconic movie moments.",
      da: "Film, serier og uforglemmelige øjeblikke.",
    },
    description: {
      en: "Roll out the velvet for a glossy screen night of freeze-frames, theme tunes, and outrageous plot twists.",
      da: "Rul løberen ud til en glamourøs film- og serieaften med billeder, temaer og vilde plots.",
    },
    vibeTag: {
      en: "Movie Night",
      da: "Filmaften",
    },
    idealTeamSize: {
      en: "2–6",
      da: "2–6",
    },
    recommendedTimer: "standard",
    hostPitch: {
      id: "pitch-blockbuster",
      mood: "amused",
      text: {
        en: "Lights, camera, chaos! Time to find out who actually watched the classics.",
        da: "Lys, kamera, kaos! Nu ser vi, hvem der faktisk har set klassikerne.",
      },
      stageNote: {
        en: "Blows a glittering kiss to the TV.",
        da: "Sender et glitrende luftkys til skærmen.",
      },
      audioClipKey: "quiz/blockbuster-alibi/intro",
    },
    rounds: [
      {
        id: "ba-r1",
        number: 1,
        title: {
          en: "Freeze Frame",
          da: "Frosset Billede",
        },
        description: {
          en: "Spot the blockbuster from one fabulous frame.",
          da: "Genkend filmen ud fra ét ikonisk billede.",
        },
        questionCount: 8,
        questionTypes: ["image", "multiple_choice"],
        hostNote: {
          en: "Oh, the cinematography!",
          da: "Åh, hvilken billedkunst!",
        },
      },
      {
        id: "ba-r2",
        number: 2,
        title: {
          en: "Theme Song Diva",
          da: "Temamusik & Divaer",
        },
        description: {
          en: "Unforgettable TV intros that make everyone gasp.",
          da: "Uforglemmelige serie-introer alle kan nynne.",
        },
        questionCount: 8,
        questionTypes: ["audio"],
        hostNote: {
          en: "Name that tune, honey!",
          da: "Gæt melodien, skat!",
        },
      },
      {
        id: "ba-r3",
        number: 3,
        title: {
          en: "Plot Twist!",
          da: "Plot Twist!",
        },
        description: {
          en: "Did Hollywood actually make this, or did Henrik dream it?",
          da: "Lavede Hollywood virkelig den — eller drømte Henrik den?",
        },
        questionCount: 8,
        questionTypes: ["true_false"],
        hostNote: {
          en: "Well, that was... interesting.",
          da: "Nå, det var da... interessant.",
        },
      },
      {
        id: "ba-r4",
        number: 4,
        title: {
          en: "Award Season",
          da: "Prisuddeling",
        },
        description: {
          en: "Rank releases and nail the final box-office guess.",
          da: "Rangér premierer og ram det sidste biograftal.",
        },
        questionCount: 6,
        questionTypes: ["ordering", "closest_number"],
        hostNote: {
          en: "And the winner is... DRUMROLL!",
          da: "Og vinderen er... TROMMEHVIRVEL!",
        },
      },
    ],
  },
];
