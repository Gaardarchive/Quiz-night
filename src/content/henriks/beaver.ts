import { DEFAULT_MOOD_INDEX, type HenrikCharacterConfig } from "@/types/henrik";

export const beaverHenrik: HenrikCharacterConfig = {
  id: "beaver",
  name: { en: "Beaver Henrik", da: "Bæver-Henrik" },
  shortName: { en: "Beaver Henrik", da: "Bæver-Henrik" },
  role: { en: "Master Dam Builder", da: "Mester-dæmningsbygger" },
  tagline: {
    en: "Cheeky woodland charm, cozy forest vibes, and big teeth.",
    da: "Flabet skovcharme, hyggelig natur og store tænder.",
  },
  description: {
    en: "Warm pine greens, cedar wood, and golden lantern glow. Slightly goofy, unmistakably clever, and full of woodland mischief.",
    da: "Varm fyrreskovsgrøn, cedertræ og gyldent lanterne-skær. Lidt fjollet, overraskende skarp og fuld af skovsjov.",
  },
  vibeBadge: { en: "Woodland Fun", da: "Skovhygge" },
  sampleCatchphrases: {
    en: [
      "Well dam, that was close!",
      "Let's chew on that question!",
      "Tail-slapping good answer!",
    ],
    da: [
      "Hold da dæmning, tæt på!",
      "Lad os lige gnave i det spørgsmål!",
      "Et hale-klappende godt svar!",
    ],
  },
  riveAsset: {
    assetPath: "/animations/henrik-beaver.riv",
    artboard: "HenrikBeaverStage",
    stateMachine: "BeaverHostBehavior",
    inputs: {
      mood: "moodIndex",
      isSpeaking: "isSpeaking",
      mouthOpen: "mouthOpen",
      reactionTrigger: "playReaction",
      localeCode: "isDanish",
    },
  },
  themeTokens: {
    bg: "#101a11",
    panel: "#1c2d1b",
    surface: "#263d23",
    elevated: "#334f2d",
    accent: "#78c850",
    accentSoft: "#bce8a2",
    accent2: "#d97736",
    accent2Soft: "#f5bc8a",
    gold: "#eab354",
    goldSoft: "#f9dda4",
    cream: "#f8f4e8",
    creamMuted: "#c8d1ba",
    spotlightA: "rgba(120, 200, 80, 0.2)",
    spotlightB: "rgba(217, 119, 54, 0.22)",
    spotlightC: "rgba(234, 179, 84, 0.14)",
    gradientTop: "#1a2b17",
    gradientBottom: "#0a110b",
    motif: "woodland",
  },
  voiceConfig: {
    voiceIdEn: "henrik-beaver-en",
    voiceIdDa: "henrik-beaver-da",
    pitch: 1.05,
    speakingRate: 1.03,
    deliveryStyle: "cheeky-warm-playful",
  },
  dialogue: {
    greeting: {
      en: "Howdy, forest friends! Let's build a dam fine quiz night together!",
      da: "Hej, skovvenner! Lad os bygge en dæmningsgod quizaften sammen!",
    },
    libraryIntro: {
      en: "Pick your trail! Plenty of fun questions hiding in the pines.",
      da: "Vælg jeres sti! Der gemmer sig masser af sjove spørgsmål mellem træerne.",
    },
    setupIntro: {
      en: "Carve your team names onto the board and give the woodblock a tap!",
      da: "Snit holdnavnene ind på tavlen og giv lyden et lille bank!",
    },
    soundCheck: {
      en: "Crisp as a fresh pine twig! Sound check passed.",
      da: "Sprød som en frisk grankvist! Lydtjek klaret.",
    },
    curtainUp: {
      en: "Timber!! Grab your snacks and let's start gnawing through Round 1!",
      da: "Tømmer!! Grib snacksene — nu gnaver vi os igennem Runde 1!",
    },
    mute: {
      en: "Going quiet like a deer in the moss. Sneaky!",
      da: "Helt stille som i skovbunden. Snedigt!",
    },
    unmute: {
      en: "Back from the riverbank! What did I miss?",
      da: "Tilbage fra åen! Hvad gik jeg glip af?",
    },
    roundIntro: {
      en: "Fresh logs on the fire — here comes the next round!",
      da: "Frisk brænde på bålet — her kommer næste runde!",
    },
    correctAnswer: {
      en: "TAIL-SLAP! You nailed it faster than I fell a birch!",
      da: "HALEKLAP! I ramte den hurtigere, end jeg fælder en birk!",
    },
    wrongAnswer: {
      en: "Oooh, chewed right past the right answer. Better luck next twig!",
      da: "Uha, I gnavede lige forbi det rigtige svar. Næste gang!",
    },
    thinkingTime: {
      en: "Take your time, nibble on a clue, think like a clever critter!",
      da: "Tag jer god tid, tyg lidt på ledetråden og tænk skarpt!",
    },
    auditionLine: {
      en: "Cheeky grins, cozy drinks, and a whole lodge full of laughs!",
      da: "Frække grin, hyggelige drinks og hele hytten fuld af latter!",
    },
    languageSwitched: {
      en: "English mode active — still 100% woodland approved.",
      da: "Dansk slået til — stadig 100% skovgodkendt.",
    },
    captionsHidden: {
      en: "Captions tucked in the burrow.",
      da: "Tekster gemt i hulen.",
    },
    moodLabels: {
      confident: { en: "Cozy", da: "Hyggelig" },
      smiling: { en: "Cheeky", da: "Fræk" },
      speaking: { en: "Chattering", da: "Snakker" },
      skeptical: { en: "Hmm...", da: "Hmm..." },
      impatient: { en: "Tail tap!", da: "Utålmodig" },
      celebrating: { en: "Well dam!", da: "Hold da op!" },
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
      { frequency: 329.63, start: 0, duration: 0.22, gain: 0.13, type: "triangle" },
      { frequency: 440.0, start: 0.11, duration: 0.22, gain: 0.12, type: "sine" },
      { frequency: 523.25, start: 0.22, duration: 0.24, gain: 0.12, type: "triangle" },
      { frequency: 659.25, start: 0.34, duration: 0.42, gain: 0.11, type: "sine" },
    ],
    musicStyleLabel: { en: "Playful Marimba & Wood", da: "Munter Marimba & Træ" },
  },
};
