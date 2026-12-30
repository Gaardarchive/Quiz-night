import type {
  QuestionType,
  QuizCategory,
  QuizDifficulty,
  TimerPreset,
} from "@/types/quiz";
import type { QuizmasterMood } from "@/types/quizmaster";

export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  nav: {
    brand: string;
    tagline: string;
    home: string;
    quizzes: string;
    fullscreen: string;
    exitFullscreen: string;
    languageLabel: string;
    tvModeBadge: string;
  };
  home: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    stats: {
      quizzesLabel: string;
      languagesLabel: string;
      languagesValue: string;
      screenLabel: string;
      screenValue: string;
    };
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllCta: string;
    howItWorksTitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    hostCueText: string;
    hostCueNote: string;
    hostBannerTitle: string;
    hostBannerCopy: string;
    hostBannerTags: string[];
  };
  quizzes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    allDifficulties: string;
    categoryLabel: string;
    difficultyLabel: string;
    roundsUnit: string;
    minutesUnit: string;
    pointsUnit: string;
    featuredBadge: string;
    configureCta: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    hostCueText: string;
    hostCueNote: string;
    showingCount: string;
  };
  setup: {
    backToQuizzes: string;
    eyebrow: string;
    overviewTitle: string;
    roundsTitle: string;
    questionsUnit: string;
    teamSizeLabel: string;
    estimatedLabel: string;
    totalPointsLabel: string;
    configTitle: string;
    configSubtitle: string;
    teamsLabel: string;
    teamsHint: string;
    addTeam: string;
    removeTeam: string;
    teamPlaceholder: string;
    timerLabel: string;
    timers: Record<TimerPreset, { label: string; detail: string }>;
    subtitlesLabel: string;
    subtitlesHint: string;
    soundCheckTitle: string;
    soundCheckHint: string;
    soundCheckButton: string;
    soundCheckPlayed: string;
    launchCta: string;
    readyTitle: string;
    readyBody: string;
    readySummaryTeams: string;
    readySummaryTimer: string;
    readySummarySubtitles: string;
    onLabel: string;
    offLabel: string;
    phaseNote: string;
    editSettings: string;
  };
  quizmaster: {
    name: string;
    role: string;
    placeholderBadge: string;
    placeholderHint: string;
    previewLabel: string;
    expressions: {
      confident: string;
      smiling: string;
      speaking: string;
      skeptical: string;
      impatient: string;
      celebrating: string;
    };
    captionsOn: string;
    captionsOff: string;
    mute: string;
    unmute: string;
    replay: string;
    moodLabel: string;
    speakingLabel: string;
    standbyLabel: string;
    moods: Record<QuizmasterMood, string>;
    defaultGreeting: string;
    soundCheckLine: string;
    soundCheckNote: string;
    readyLine: string;
    readyNote: string;
    muteLine: string;
    unmuteLine: string;
    replayNote: string;
    languageSwitchedLine: string;
  };
  categories: Record<QuizCategory, string>;
  difficulties: Record<QuizDifficulty, string>;
  questionTypes: Record<QuestionType, string>;
  footer: {
    builtFor: string;
    phaseLabel: string;
  };
}
