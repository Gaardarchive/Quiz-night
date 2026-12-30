import { DEFAULT_MOOD_INDEX, type HenrikCharacterConfig } from "@/types/henrik";

export const computerHenrik: HenrikCharacterConfig = {
  id: "computer",
  name: { en: "Computer Henrik", da: "Computer-Henrik" },
  shortName: { en: "Computer", da: "Computer" },
  role: { en: "Chief Quiz Algorithm", da: "Chef-quizalgoritme" },
  tagline: {
    en: "Geeky, sharp, and convinced he already ran the math.",
    da: "Nørdet, skarp og overbevist om, at han allerede har regnet svaret ud.",
  },
  description: {
    en: "Neon blues, glowing circuits, and delightfully smug tech banter. He optimizes the trivia — and gently roasts human error.",
    da: "Neonblå glød, kredsløb og herligt selvtilfreds tech-humor. Han optimerer quizzen — og driller kærligt menneskelige fejl.",
  },
  vibeBadge: { en: "Sci-Fi & Tech", da: "Sci-Fi & Tech" },
  sampleCatchphrases: {
    en: [
      "Calculating your odds... oh dear.",
      "Have you tried turning your brain off and on again?",
      "404: Correct answer not found.",
    ],
    da: [
      "Beregner jeres chancer... ups.",
      "Har I prøvet at genstarte hjernen?",
      "404: Rigtigt svar ikke fundet.",
    ],
  },
  riveAsset: {
    assetPath: "/animations/henrik-computer.riv",
    artboard: "HenrikComputerStage",
    stateMachine: "ComputerHostBehavior",
    inputs: {
      mood: "moodIndex",
      isSpeaking: "isSpeaking",
      mouthOpen: "mouthOpen",
      reactionTrigger: "playReaction",
      localeCode: "isDanish",
    },
  },
  themeTokens: {
    bg: "#050d1d",
    panel: "#0b1a33",
    surface: "#112648",
    elevated: "#183562",
    accent: "#00d4ff",
    accentSoft: "#80ecff",
    accent2: "#4f7cff",
    accent2Soft: "#a4bfff",
    gold: "#67e8f9",
    goldSoft: "#c3f7ff",
    cream: "#eef8ff",
    creamMuted: "#a9cce6",
    spotlightA: "rgba(0, 212, 255, 0.24)",
    spotlightB: "rgba(79, 124, 255, 0.26)",
    spotlightC: "rgba(103, 232, 249, 0.14)",
    gradientTop: "#091834",
    gradientBottom: "#030814",
    motif: "grid",
  },
  voiceConfig: {
    voiceIdEn: "henrik-computer-en",
    voiceIdDa: "henrik-computer-da",
    pitch: 0.96,
    speakingRate: 1.06,
    deliveryStyle: "crisp-nerdy-smug",
  },
  dialogue: {
    greeting: {
      en: "Quiz Night OS booted. Human confidence levels appear wildly inflated.",
      da: "Quiz Night OS startet. Menneskelig selvtillid ser mistænkeligt høj ud.",
    },
    libraryIntro: {
      en: "Select a quiz module. I have pre-loaded zero mercy.",
      da: "Vælg et quizmodul. Jeg har forudindlæst nul nåde.",
    },
    setupIntro: {
      en: "Register your teams, calibrate audio, and try not to crash the scoreboard.",
      da: "Registrér holdene, tjek lyden og prøv ikke at crashe tavlen.",
    },
    soundCheck: {
      en: "Audio drivers nominal. That beep sounded positively expensive.",
      da: "Lydkortet kører perfekt. Det bip lød jo helt dyrt.",
    },
    curtainUp: {
      en: "Deploying trivia sequence. May the smartest table compile fastest!",
      da: "Starter quizsekvens. Må det skarpeste bord kompilere hurtigst!",
    },
    mute: {
      en: "Audio muted. Bold of you to silence the mainframe.",
      da: "Lyd slået fra. Modigt at mute serveren.",
    },
    unmute: {
      en: "Voice stream restored. Missed me?",
      da: "Lydforbindelsen er genoprettet. Savnede I mig?",
    },
    roundIntro: {
      en: "Loading next round. Upgrade your guesswork immediately.",
      da: "Indlæser næste runde. Opgradér jeres gæt øjeblikkeligt.",
    },
    correctAnswer: {
      en: "Flawless execution! That answer earns a virtual high-five.",
      da: "Fejlfri afvikling! Det svar fortjener en digital high-five.",
    },
    wrongAnswer: {
      en: "Error 404: Correct answer not found. Have you tried reading the question?",
      da: "Fejl 404: Rigtigt svar ikke fundet. Har I prøvet at læse spørgsmålet?",
    },
    thinkingTime: {
      en: "CPU idling while your table debates basic facts...",
      da: "CPU'en venter, mens jeres bord diskuterer basal viden...",
    },
    auditionLine: {
      en: "Greetings, organics! Ready for a mathematically superior quiz night?",
      da: "Hil jer, mennesker! Klar til en matematisk overlegen quizaften?",
    },
    languageSwitched: {
      en: "Locale switched to English. Syntax verified.",
      da: "Sprog skiftet til dansk. Syntaks godkendt.",
    },
    captionsHidden: {
      en: "Subtitles minimized. Pure neural aura active.",
      da: "Undertekster skjult. Ren digital stemning aktiv.",
    },
    moodLabels: {
      confident: { en: "Online", da: "Online" },
      smiling: { en: "Debugging", da: "Smug grin" },
      speaking: { en: "Broadcasting", da: "Sender" },
      skeptical: { en: "Suspicious", da: "Mistænksom" },
      impatient: { en: "Buffering...", da: "Buffer..." },
      celebrating: { en: "100% Optimal!", da: "100% Optimal!" },
    },
  },
  animationMapping: {
    moodIndex: DEFAULT_MOOD_INDEX,
    idleMotionClass: "",
    happyMotionClass: "animate-henrik-talk",
    speakingMotionClass: "animate-henrik-talk",
  },
  audioProfile: {
    chimeNotes: [
      { frequency: 440, start: 0, duration: 0.14, gain: 0.1, type: "sine" },
      { frequency: 587.33, start: 0.08, duration: 0.14, gain: 0.1, type: "triangle" },
      { frequency: 880, start: 0.16, duration: 0.22, gain: 0.1, type: "sine" },
      { frequency: 1174.66, start: 0.26, duration: 0.45, gain: 0.09, type: "triangle" },
    ],
    musicStyleLabel: { en: "Synth & Electro", da: "Synth & Electro" },
  },
};
