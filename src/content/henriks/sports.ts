import { DEFAULT_MOOD_INDEX, type HenrikCharacterConfig } from "@/types/henrik";

export const sportsHenrik: HenrikCharacterConfig = {
  id: "sports",
  name: { en: "Sports Henrik", da: "Sports-Henrik" },
  shortName: { en: "Sports Henrik", da: "Sports-Henrik" },
  role: { en: "Coach & Commentator", da: "Træner & Kommentator" },
  tagline: {
    en: "Big stadium energy, whistle ready, zero indoor voice.",
    da: "Fuld stadionenergi, fløjten klar og ingen indendørsstemme.",
  },
  description: {
    en: "Floodlit emerald turf, bold amber stripes, and dramatic play-by-play commentary. Every correct answer feels like a last-minute winner.",
    da: "Projektørlys, græstæppe og højlydt kommentering. Hvert rigtigt svar føles som et sejrsmål i overtiden.",
  },
  vibeBadge: { en: "Stadium Energy", da: "Stadionenergi" },
  sampleCatchphrases: {
    en: [
      "OH, WHAT A PLAY!",
      "Yellow card for that wild guess!",
      "Huddle up — clock is ticking!",
    ],
    da: [
      "ÅRH, SIKKE EN SCORING!",
      "Gult kort for det gæt der!",
      "Sammen med holdet — tiden tikker!",
    ],
  },
  riveAsset: {
    assetPath: "/animations/henrik-sports.riv",
    artboard: "HenrikSportsStage",
    stateMachine: "SportsHostBehavior",
    inputs: {
      mood: "moodIndex",
      isSpeaking: "isSpeaking",
      mouthOpen: "mouthOpen",
      reactionTrigger: "playReaction",
      localeCode: "isDanish",
    },
  },
  themeTokens: {
    bg: "#071a12",
    panel: "#0d2b1d",
    surface: "#143e2b",
    elevated: "#1b5239",
    accent: "#22c55e",
    accentSoft: "#86efac",
    accent2: "#f59e0b",
    accent2Soft: "#fde68a",
    gold: "#fbbf24",
    goldSoft: "#fef08a",
    cream: "#f5fff8",
    creamMuted: "#b9dcc5",
    spotlightA: "rgba(34, 197, 94, 0.24)",
    spotlightB: "rgba(245, 158, 11, 0.22)",
    spotlightC: "rgba(251, 191, 36, 0.14)",
    gradientTop: "#0c2e1e",
    gradientBottom: "#04110b",
    motif: "stadium",
  },
  voiceConfig: {
    voiceIdEn: "henrik-sports-en",
    voiceIdDa: "henrik-sports-da",
    pitch: 1.02,
    speakingRate: 1.12,
    deliveryStyle: "energetic-commentator",
  },
  dialogue: {
    greeting: {
      en: "WELCOME TO THE ARENA! Warm up those brains — kickoff is moments away!",
      da: "VELKOMMEN PÅ STADION! Varm hjernerne op — vi fløjter i gang lige om lidt!",
    },
    libraryIntro: {
      en: "Pick tonight's fixture! Four fierce match-ups on the schedule.",
      da: "Vælg aftenens kamp! Fire skarpe opgør på programmet.",
    },
    setupIntro: {
      en: "Line up your squads, set the shot clock, and test the stadium PA!",
      da: "Stil holdene op, sæt uret og tjek stadion-højtalerne!",
    },
    soundCheck: {
      en: "LOUD AND CLEAR! The crowd in the cheap seats heard every beat!",
      da: "KLAR OG TYDELIG! Selv bagerste række fik det hele med!",
    },
    curtainUp: {
      en: "THREE, TWO, ONE — WHISTLE BLOWN! Game on, champions!",
      da: "TRE, TO, EN — DOMMEREN FLØJTER! God kamp, mestre!",
    },
    mute: {
      en: "Benching the commentator? I'll be waving from the sidelines.",
      da: "Sætter du kommentatoren på bænken? Jeg vinker fra sidelinjen.",
    },
    unmute: {
      en: "AND HE'S BACK ON THE PITCH! Let's make some noise!",
      da: "OG HAN ER TILBAGE PÅ BANEN! Lad os høre noget larm!",
    },
    roundIntro: {
      en: "Fresh half, fresh legs! Keep your eyes on the ball!",
      da: "Ny halvleg, friske ben! Hold øjnene på bolden!",
    },
    correctAnswer: {
      en: "GOAL!! Straight into the top corner — UNBELIEVABLE scenes!",
      da: "MÅÅÅÅÅL!! Op i krydset — FOR VILDT spil!",
    },
    wrongAnswer: {
      en: "Offside! Yellow card for confidence, zero points on the board.",
      da: "Offside! Gult kort for selvtillid, nul point på tavlen.",
    },
    thinkingTime: {
      en: "Huddle up! Pass the answer before the whistle blows!",
      da: "Ind i klyngen! Aflevér svaret, før fløjten lyder!",
    },
    auditionLine: {
      en: "Are you READY to dominate tonight's match? Show me the hustle!",
      da: "Er I KLAR til at dominere aftenens kamp? Giv alt!",
    },
    languageSwitched: {
      en: "English commentary live from the booth!",
      da: "Dansk kommentering live fra boksen!",
    },
    captionsHidden: {
      en: "Scoreboard ticker off — pure roar only.",
      da: "Tekst skjult — kun ren stadionlyd.",
    },
    moodLabels: {
      confident: { en: "Coach mode", da: "Trænerklar" },
      smiling: { en: "Fired up", da: "Klar på kamp" },
      speaking: { en: "Live call", da: "Live" },
      skeptical: { en: "VAR check", da: "VAR-tjek" },
      impatient: { en: "Shot clock!", da: "Tiden går!" },
      celebrating: { en: "GOAL!!", da: "MÅL!!" },
    },
  },
  animationMapping: {
    moodIndex: DEFAULT_MOOD_INDEX,
    idleMotionClass: "",
    happyMotionClass: "animate-henrik-shimmy",
    speakingMotionClass: "animate-henrik-talk",
  },
  audioProfile: {
    chimeNotes: [
      { frequency: 392.0, start: 0, duration: 0.16, gain: 0.12, type: "triangle" },
      { frequency: 523.25, start: 0.14, duration: 0.16, gain: 0.12, type: "triangle" },
      { frequency: 659.25, start: 0.28, duration: 0.18, gain: 0.12, type: "triangle" },
      { frequency: 783.99, start: 0.42, duration: 0.55, gain: 0.14, type: "triangle" },
    ],
    musicStyleLabel: { en: "Stadium Organ & Brass", da: "Stadionorgel & Messing" },
  },
};
