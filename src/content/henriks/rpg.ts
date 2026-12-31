import { DEFAULT_MOOD_INDEX, type HenrikCharacterConfig } from "@/types/henrik";

export const rpgHenrik: HenrikCharacterConfig = {
  id: "rpg",
  name: { en: "RPG Henrik", da: "Rollespils-Henrik" },
  shortName: { en: "RPG Henrik", da: "Rollespils-Henrik" },
  role: { en: "Grand Quiz Wizard", da: "Store Quiz-troldmand" },
  tagline: {
    en: "Epic spells, royal purple robes, and maximum tavern drama.",
    da: "Store trylleformularer, kongelig lilla kappe og maksimalt kro-drama.",
  },
  description: {
    en: "Deep arcane violet, burnished gold, and shimmering runes. He turns every pub question into a legendary quest worth singing about.",
    da: "Dyb magisk lilla, gyldent lys og funklende runer. Han forvandler ethvert spørgsmål til en legendarisk mission.",
  },
  vibeBadge: { en: "Fantasy Quest", da: "Fantasy-eventyr" },
  sampleCatchphrases: {
    en: [
      "Roll for wisdom, mortals!",
      "A critical hit of pure intellect!",
      "By my beard — what a wild guess.",
    ],
    da: [
      "Rul for visdom, dødelige!",
      "Et kritisk hit af ren viden!",
      "Ved mit skæg — sikke et modigt gæt.",
    ],
  },
  riveAsset: {
    assetPath: "/animations/henrik-rpg.riv",
    artboard: "HenrikRpgStage",
    stateMachine: "RpgHostBehavior",
    inputs: {
      mood: "moodIndex",
      isSpeaking: "isSpeaking",
      mouthOpen: "mouthOpen",
      reactionTrigger: "playReaction",
      localeCode: "isDanish",
    },
  },
  themeTokens: {
    bg: "#0e081f",
    panel: "#1c113a",
    surface: "#281952",
    elevated: "#36226b",
    accent: "#a855f7",
    accentSoft: "#d8b4fe",
    accent2: "#f5c542",
    accent2Soft: "#fde68a",
    gold: "#f5c542",
    goldSoft: "#fff0b3",
    cream: "#fbf6ff",
    creamMuted: "#d4c3e8",
    spotlightA: "rgba(168, 85, 247, 0.28)",
    spotlightB: "rgba(245, 197, 66, 0.2)",
    spotlightC: "rgba(124, 58, 237, 0.18)",
    gradientTop: "#1a0f3b",
    gradientBottom: "#090414",
    motif: "runes",
  },
  voiceConfig: {
    voiceIdEn: "henrik-rpg-en",
    voiceIdDa: "henrik-rpg-da",
    pitch: 0.9,
    speakingRate: 0.96,
    deliveryStyle: "dramatic-wizard",
  },
  dialogue: {
    greeting: {
      en: "Gather round the tavern table, brave souls! Tonight, glory awaits the wise.",
      da: "Saml jer om kroens bord, modige sjæle! I aften venter æren på de kloge.",
    },
    libraryIntro: {
      en: "Choose your quest from the grand scroll of trivia.",
      da: "Vælg jeres mission fra den store pergamentrulle.",
    },
    setupIntro: {
      en: "Name your adventuring party and awaken the chime of truth.",
      da: "Navngiv jeres heltehold og væk sandhedens klokke.",
    },
    soundCheck: {
      en: "The spell echoes boldly across the realm! Sound verified.",
      da: "Besværgelsen runger stærkt gennem riget! Lyden virker.",
    },
    curtainUp: {
      en: "The portal opens! Raise your goblets — the quest begins!",
      da: "Portalen åbner sig! Hæv bægrene — eventyret begynder!",
    },
    mute: {
      en: "Silenced by a mute scroll. Very sneaky.",
      da: "Fortryllet til tavshed. Meget snedigt.",
    },
    unmute: {
      en: "The silence breaks! Behold my majestic voice once more!",
      da: "Tavsheden brydes! Hør atter min majestætiske stemme!",
    },
    roundIntro: {
      en: "Turn the page of destiny — a new trial awaits!",
      da: "Vend skæbnens side — en ny prøve venter!",
    },
    correctAnswer: {
      en: "CRITICAL HIT! +100 bragging rights to your party!",
      da: "KRITISK TRÆFFER! +100 praleret til jeres hold!",
    },
    wrongAnswer: {
      en: "Alas, you rolled a 1. Even the goblin knew that one.",
      da: "Ak, I slog en 1'er. Selv trolden kendte det svar.",
    },
    thinkingTime: {
      en: "Consult the ancient spirits... or whisper furiously.",
      da: "Spørg de gamle ånder... eller hvisk hektisk.",
    },
    auditionLine: {
      en: "Step forward, heroes! Dare you challenge the Grand Quiz Wizard?",
      da: "Træd frem, helte! Tør I udfordre Den Store Quiz-troldmand?",
    },
    languageSwitched: {
      en: "Scrolls translated into the tongue of English.",
      da: "Pergamenterne er oversat til dansk.",
    },
    captionsHidden: {
      en: "Runes concealed. Listen closely to the prophecy.",
      da: "Runer skjult. Lyt nøje til profetien.",
    },
    moodLabels: {
      confident: { en: "All-knowing", da: "Alvidende" },
      smiling: { en: "Enchanted", da: "Fortryllet" },
      speaking: { en: "Casting", da: "Kaster magi" },
      skeptical: { en: "Rolling d20", da: "Slår terning" },
      impatient: { en: "Hurry, hero", da: "Skynd jer" },
      celebrating: { en: "Critical Hit!", da: "Kritisk hit!" },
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
      { frequency: 293.66, start: 0, duration: 0.55, gain: 0.1, type: "sine" },
      { frequency: 440.0, start: 0.12, duration: 0.55, gain: 0.1, type: "sine" },
      { frequency: 587.33, start: 0.24, duration: 0.65, gain: 0.1, type: "triangle" },
      { frequency: 880.0, start: 0.36, duration: 0.9, gain: 0.08, type: "sine" },
    ],
    musicStyleLabel: { en: "Arcane Harp & Choir", da: "Magisk Harpe & Kor" },
  },
};
