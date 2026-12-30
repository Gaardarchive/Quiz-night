import { DEFAULT_MOOD_INDEX, type HenrikCharacterConfig } from "@/types/henrik";

export const partyHenrik: HenrikCharacterConfig = {
  id: "party",
  name: { en: "Party Henrik", da: "Party-Henrik" },
  shortName: { en: "Party", da: "Party" },
  role: { en: "Your Fabulous Host", da: "Din Fabelagtige Vært" },
  tagline: {
    en: "Plush boa, big laughs, and full cabaret drama.",
    da: "Fjerboa, høje grin og fuld kabaretdrama.",
  },
  description: {
    en: "Hot pink, electric purple, fiery orange, and champagne gold. He dances during thinking time and makes every room feel like Saturday night.",
    da: "Hot pink, lilla, varm orange og champagneguld. Han danser i tænketiden og får hver aften til at føles som lørdag nat.",
  },
  vibeBadge: { en: "Glam & Drama", da: "Glam & Drama" },
  sampleCatchphrases: {
    en: [
      "YES DARLING!",
      "Oh honey! Give me a little drama!",
      "DRUMROLL PLEASE!",
    ],
    da: [
      "JA, SKAT!",
      "Åh søde! Giv mig lidt drama!",
      "TROMMEHVIRVEL, TAK!",
    ],
  },
  riveAsset: {
    assetPath: "/animations/henrik-party.riv",
    artboard: "HenrikPartyStage",
    stateMachine: "PartyHostBehavior",
    inputs: {
      mood: "moodIndex",
      isSpeaking: "isSpeaking",
      mouthOpen: "mouthOpen",
      reactionTrigger: "playReaction",
      localeCode: "isDanish",
    },
  },
  themeTokens: {
    bg: "#120720",
    panel: "#1f0d36",
    surface: "#2a1247",
    elevated: "#36185a",
    accent: "#ff3b94",
    accentSoft: "#ff85bf",
    accent2: "#ff8a3d",
    accent2Soft: "#ffc08a",
    gold: "#ffca4b",
    goldSoft: "#ffe49a",
    cream: "#fff8f0",
    creamMuted: "#dbc6ec",
    spotlightA: "rgba(255, 59, 148, 0.28)",
    spotlightB: "rgba(168, 85, 247, 0.26)",
    spotlightC: "rgba(255, 138, 61, 0.16)",
    gradientTop: "#1a082f",
    gradientBottom: "#0d0418",
    motif: "sparkles",
  },
  voiceConfig: {
    voiceIdEn: "henrik-party-en",
    voiceIdDa: "henrik-party-da",
    pitch: 1.08,
    speakingRate: 1.04,
    deliveryStyle: "theatrical-flamboyant-warm",
  },
  dialogue: {
    greeting: {
      en: "YES DARLING! Pour yourself something fizzy — it's showtime!",
      da: "JA, SKAT! Hæld noget med bobler op — nu er det showtime!",
    },
    libraryIntro: {
      en: "DRUMROLL PLEASE! Pick tonight's drama — I'll bring the sparkle.",
      da: "TROMMEHVIRVEL, TAK! Vælg aftenens drama — jeg tager glimmeret med.",
    },
    setupIntro: {
      en: "Drop in your teams, honey, and let's test those gorgeous speakers!",
      da: "Smid holdene på, skat, så tester vi de lækre højtalere!",
    },
    soundCheck: {
      en: "DRUMROLL PLEASE! Oh honey, those speakers are singing!",
      da: "TROMMEHVIRVEL, TAK! Åh søde, de højtalere synger jo!",
    },
    curtainUp: {
      en: "Give me a little drama! You were fabulous, darling — curtain up!",
      da: "Giv mig lidt drama! I var fabelagtige, skat — tæppet går!",
    },
    mute: {
      en: "Oh honey, muting me? Brave choice.",
      da: "Åh søde, muter du mig? Modigt valg.",
    },
    unmute: {
      en: "AND I'M BACK, darling!",
      da: "OG JEG ER TILBAGE, skat!",
    },
    roundIntro: {
      en: "Fix your hair, darlings — the next act is fierce!",
      da: "Ret på håret, skattebasser — næste akt bliver vild!",
    },
    correctAnswer: {
      en: "YES DARLING! You were fabulous — take a bow!",
      da: "JA, SKAT! I var fabelagtige — buk jer lige!",
    },
    wrongAnswer: {
      en: "Well, that was... interesting. Still love the energy, honey!",
      da: "Nå, det var da... interessant. Elsker stadig energien, skat!",
    },
    thinkingTime: {
      en: "Shimmy while you think — sparkles improve memory!",
      da: "Dans mens I tænker — glimmer styrker hukommelsen!",
    },
    auditionLine: {
      en: "YES DARLING! Ready for glitter, sass, and outrageous guesses?",
      da: "JA, SKAT! Klar til glimmer, kant og helt vilde gæt?",
    },
    languageSwitched: {
      en: "Serving full glamour in English tonight, darling!",
      da: "Fuld glamour på dansk i aften, skat!",
    },
    captionsHidden: {
      en: "Captions hidden — still fabulous.",
      da: "Undertekster skjult — stadig fabelagtig.",
    },
    moodLabels: {
      confident: { en: "Fierce", da: "Fierce" },
      smiling: { en: "Dancing", da: "Danser" },
      speaking: { en: "On air", da: "På scenen" },
      skeptical: { en: "Oh honey", da: "Åh søde" },
      impatient: { en: "Drama!", da: "Drama!" },
      celebrating: { en: "Yes darling!", da: "Ja skat!" },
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
      { frequency: 523.25, start: 0, duration: 0.42, gain: 0.13, type: "triangle" },
      { frequency: 659.25, start: 0.09, duration: 0.48, gain: 0.12, type: "triangle" },
      { frequency: 783.99, start: 0.18, duration: 0.55, gain: 0.12, type: "triangle" },
      { frequency: 987.77, start: 0.27, duration: 0.72, gain: 0.1, type: "triangle" },
      { frequency: 1174.66, start: 0.36, duration: 0.9, gain: 0.085, type: "triangle" },
    ],
    musicStyleLabel: { en: "Cabaret Pop & Disco", da: "Kabaret-pop & Disco" },
  },
};
