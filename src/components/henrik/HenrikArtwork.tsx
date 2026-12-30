"use client";

import type { HenrikCharacterConfig } from "@/types/henrik";
import type { QuizmasterMood, QuizmasterPlacement } from "@/types/quizmaster";

export type HenrikExpression =
  | "confident"
  | "smiling"
  | "speaking"
  | "skeptical"
  | "impatient"
  | "celebrating";

export function resolveHenrikExpression(
  mood: QuizmasterMood,
  isSpeaking: boolean,
): HenrikExpression {
  if (isSpeaking || mood === "speaking") return "speaking";
  switch (mood) {
    case "amused":
      return "smiling";
    case "skeptical":
      return "skeptical";
    case "disappointed":
      return "impatient";
    case "impressed":
      return "celebrating";
    case "idle":
    case "welcoming":
    case "serious":
    default:
      return "confident";
  }
}

interface ExpressionPose {
  headTransform: string;
  leftBrow: string;
  rightBrow: string;
  eyeOffsetX: number;
  eyeOffsetY: number;
  lidCover: number;
  mouthPath: string;
  mouthFill: string;
  teethPath: string | null;
  tongueVisible: boolean;
  showCelebration: boolean;
}

const POSES: Record<HenrikExpression, ExpressionPose> = {
  confident: {
    headTransform: "rotate(-1.8 130 92)",
    leftBrow: "M90 68 Q104 58 118 63",
    rightBrow: "M142 63 Q156 54 172 62",
    eyeOffsetX: 0,
    eyeOffsetY: 0,
    lidCover: 0.24,
    mouthPath: "M109 108 Q130 122 152 103 Q131 111 109 108 Z",
    mouthFill: "#6A1E33",
    teethPath: "M115 110 Q131 114 146 106 L144 111 Q131 116 117 113 Z",
    tongueVisible: false,
    showCelebration: false,
  },
  smiling: {
    headTransform: "rotate(-3.2 130 92) translate(0 -2)",
    leftBrow: "M89 63 Q104 51 119 59",
    rightBrow: "M142 59 Q156 49 173 59",
    eyeOffsetX: 0,
    eyeOffsetY: -0.6,
    lidCover: 0.14,
    mouthPath: "M105 104 Q130 129 155 102 Q130 109 105 104 Z",
    mouthFill: "#5C142B",
    teethPath: "M111 106 Q130 112 149 105 L147 113 Q130 118 113 113 Z",
    tongueVisible: true,
    showCelebration: false,
  },
  speaking: {
    headTransform: "rotate(1.4 130 92) translate(0 -2)",
    leftBrow: "M89 63 Q104 52 119 60",
    rightBrow: "M141 60 Q156 50 172 60",
    eyeOffsetX: 0,
    eyeOffsetY: 0,
    lidCover: 0.12,
    mouthPath: "M111 103 Q130 98 149 103 Q148 124 130 125 Q112 124 111 103 Z",
    mouthFill: "#4F1124",
    teethPath: "M116 104 Q130 101 144 104 L143 109 Q130 110 117 109 Z",
    tongueVisible: true,
    showCelebration: false,
  },
  skeptical: {
    headTransform: "rotate(2.8 130 92) translate(0 1)",
    leftBrow: "M90 67 Q104 69 118 69",
    rightBrow: "M141 59 Q157 43 174 53",
    eyeOffsetX: 3.1,
    eyeOffsetY: -0.5,
    lidCover: 0.42,
    mouthPath: "M112 112 Q128 109 147 103 Q132 115 112 112 Z",
    mouthFill: "#732037",
    teethPath: null,
    tongueVisible: false,
    showCelebration: false,
  },
  impatient: {
    headTransform: "rotate(2 130 92) translate(0 2)",
    leftBrow: "M90 64 Q104 69 118 71",
    rightBrow: "M142 71 Q156 69 170 64",
    eyeOffsetX: -3,
    eyeOffsetY: 1,
    lidCover: 0.56,
    mouthPath: "M113 114 Q130 106 147 114 Q130 118 113 114 Z",
    mouthFill: "#6E1F34",
    teethPath: null,
    tongueVisible: false,
    showCelebration: false,
  },
  celebrating: {
    headTransform: "rotate(-3.6 130 92) translate(0 -3)",
    leftBrow: "M88 59 Q104 45 119 56",
    rightBrow: "M141 56 Q156 44 173 56",
    eyeOffsetX: 0,
    eyeOffsetY: -1,
    lidCover: 0.08,
    mouthPath: "M102 101 Q130 132 158 99 Q131 107 102 101 Z",
    mouthFill: "#581129",
    teethPath: "M109 103 Q130 111 151 102 L148 112 Q130 119 112 112 Z",
    tongueVisible: true,
    showCelebration: true,
  },
};

interface HenrikArtworkProps {
  henrik: HenrikCharacterConfig;
  mood: QuizmasterMood;
  isSpeaking?: boolean;
  placement?: QuizmasterPlacement;
  reducedMotion?: boolean;
  label?: string;
}

/**
 * Single reusable character artwork renderer for ALL Henrik variants.
 * Every Henrik shares the unmistakable rounded-belly, tight-white-shirt,
 * struggling-buttons anatomy, while costume, eyewear, tie, headgear, colors,
 * props, and atmospheric background dynamically follow `henrik`.
 */
export function HenrikArtwork({
  henrik,
  mood,
  isSpeaking = false,
  placement = "sidebar",
  reducedMotion = false,
  label,
}: HenrikArtworkProps) {
  const { id, themeTokens: t, riveAsset, animationMapping } = henrik;
  const expression = resolveHenrikExpression(mood, isSpeaking);
  const pose = POSES[expression];
  const isHero = placement === "stage";
  const isCompact = placement === "compact";

  const motionClass = reducedMotion
    ? ""
    : expression === "speaking"
      ? animationMapping.speakingMotionClass
      : expression === "smiling" || expression === "celebrating"
        ? animationMapping.happyMotionClass
        : animationMapping.idleMotionClass;

  const lipStroke = id === "party" ? "#C2186A" : "#6F2F28";
  const hairBase =
    id === "party"
      ? "#3B1538"
      : id === "rpg"
        ? "#4F4959"
        : id === "beaver"
          ? "#5E3B26"
          : id === "computer"
            ? "#202A3B"
            : "#2D231C";
  const hairHighlight =
    id === "party"
      ? "#FF63B1"
      : id === "rpg"
        ? "#D4C6E8"
        : id === "computer"
          ? "#00D4FF"
          : id === "beaver"
            ? "#9B6741"
            : "#F59E0B";
  const uid = `henrik-${id}-${placement}`;

  return (
    <div
      className="relative overflow-hidden rounded-[1.85rem] transition-all duration-500"
      style={{
        background: `linear-gradient(180deg, ${t.elevated} 0%, ${t.panel} 52%, ${t.bg} 100%)`,
      }}
      data-rive-artboard={riveAsset.artboard}
      data-rive-state-machine={riveAsset.stateMachine}
      data-rive-mood-index={animationMapping.moodIndex[mood]}
      data-rive-speaking={isSpeaking ? "true" : "false"}
      role="img"
      aria-label={label ?? henrik.name.en}
    >
      {/* Dynamic spotlight halos matching the selected Henrik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 h-44 w-56 -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: t.spotlightA }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-0 h-32 w-32 rounded-full blur-3xl"
        style={{ background: t.spotlightB }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
        style={{
          background: `linear-gradient(to top, ${t.bg}cc, transparent)`,
        }}
      />

      <div className="relative flex items-end justify-center px-2 pt-2">
        <svg
          viewBox="0 0 260 278"
          className={`w-full select-none transition-all duration-500 ${
            isHero
              ? "h-[330px] max-w-[330px] sm:h-[365px] sm:max-w-[365px]"
              : isCompact
                ? "h-[210px] max-w-[215px]"
                : "h-[285px] max-w-[285px]"
          } ${motionClass}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`${uid}-shirt`} cx="50%" cy="62%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="56%" stopColor="#F5F1EC" />
              <stop offset="86%" stopColor="#D8D0C8" />
              <stop offset="100%" stopColor="#B8AEB0" />
            </radialGradient>

            <linearGradient id={`${uid}-tie`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={t.accent} />
              <stop offset="55%" stopColor={t.accent2} />
              <stop offset="100%" stopColor={t.panel} />
            </linearGradient>

            <radialGradient id={`${uid}-skin`} cx="46%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#F4CDB0" />
              <stop offset="68%" stopColor="#E4B08D" />
              <stop offset="100%" stopColor="#C48D6C" />
            </radialGradient>

            <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={t.goldSoft} />
              <stop offset="55%" stopColor={t.gold} />
              <stop offset="100%" stopColor={t.accent2} />
            </linearGradient>

            <clipPath id={`${uid}-belly-clip`}>
              <path d="M54 148 C34 159, 19 182, 12 222 C8 248, 10 266, 16 278 L244 278 C250 266, 252 248, 248 222 C241 182, 226 159, 206 148 C180 135, 160 131, 130 131 C100 131, 80 135, 54 148 Z" />
            </clipPath>
          </defs>

          {/* ===== CHARACTER-SPECIFIC AMBIENT MOTIF SPARKS ===== */}
          <g
            className={!reducedMotion ? "animate-henrik-sparkle" : ""}
            opacity={pose.showCelebration ? 1 : 0.72}
          >
            {id === "computer" ? (
              <g fill={t.accentSoft} fontFamily="monospace" fontSize="12" fontWeight="700">
                <text x="20" y="54">01</text>
                <text x="218" y="64">10</text>
                <text x="26" y="114">{`{}`}</text>
                <circle cx="212" cy="108" r="3" fill={t.accent} />
                <circle cx="46" cy="34" r="2.2" fill={t.accent2Soft} />
              </g>
            ) : id === "sports" ? (
              <g>
                <path d="M24 44 L36 32 M28 56 L42 48" stroke={t.gold} strokeWidth="2.8" strokeLinecap="round" />
                <path d="M236 44 L224 32 M232 56 L218 48" stroke={t.gold} strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="218" cy="102" r="4" fill={t.accentSoft} />
                <circle cx="40" cy="106" r="3.5" fill={t.gold} />
              </g>
            ) : id === "rpg" ? (
              <g fill={t.gold}>
                <path d="M36 46 L40 57 L51 61 L40 65 L36 76 L32 65 L21 61 L32 57 Z" />
                <path d="M224 54 L227 62 L235 65 L227 68 L224 76 L221 68 L213 65 L221 62 Z" fill={t.accentSoft} />
                <circle cx="52" cy="104" r="3" fill={t.accentSoft} />
                <circle cx="214" cy="106" r="3" fill={t.goldSoft} />
              </g>
            ) : id === "beaver" ? (
              <g>
                <ellipse cx="36" cy="54" rx="7" ry="4" transform="rotate(-32 36 54)" fill={t.accent2} />
                <ellipse cx="222" cy="60" rx="7" ry="4" transform="rotate(28 222 60)" fill={t.gold} />
                <ellipse cx="44" cy="106" rx="6" ry="3.5" transform="rotate(18 44 106)" fill={t.accent} />
                <circle cx="212" cy="108" r="2.8" fill={t.goldSoft} />
              </g>
            ) : (
              <g>
                <path d="M34 42 L38 53 L49 57 L38 61 L34 72 L30 61 L19 57 L30 53 Z" fill={t.gold} />
                <path d="M224 38 L227 46 L235 49 L227 52 L224 60 L221 52 L213 49 L221 46 Z" fill={t.accentSoft} />
                <circle cx="210" cy="100" r="3" fill={t.gold} />
                <circle cx="46" cy="110" r="2.6" fill={t.accent2Soft} />
              </g>
            )}
          </g>

          {/* ===== SHARED BODY: Generous rounded belly + tight white shirt + struggling buttons ===== */}
          <g>
            <path
              d="M54 148 C34 159, 19 182, 12 222 C8 248, 10 266, 16 278 L244 278 C250 266, 252 248, 248 222 C241 182, 226 159, 206 148 C180 135, 160 131, 130 131 C100 131, 80 135, 54 148 Z"
              fill={`url(#${uid}-shirt)`}
              stroke="#463E4A"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />

            <g clipPath={`url(#${uid}-belly-clip)`}>
              {/* Belly dome highlight & lower overhang shadow */}
              <ellipse cx="128" cy="218" rx="70" ry="48" fill="#FFFFFF" opacity="0.52" />
              <ellipse cx="130" cy="284" rx="108" ry="36" fill={t.panel} opacity="0.24" />

              {/* Curved center placket bowing outward */}
              <path
                d="M122 146 C120 180, 118 220, 120 274 L140 274 C142 220, 140 180, 138 146 Z"
                fill="#FFFFFF"
                opacity="0.88"
                stroke="#B9B0BA"
                strokeWidth="1.1"
              />

              {/* Colored undershirt peeking through straining belly button gaps */}
              <path d="M130 183 L135 194 L130 205 L125 194 Z" fill={t.accent} opacity="0.68" />
              <path d="M130 212 L137 224 L130 236 L123 224 Z" fill={t.accent} opacity="0.86" />
              <path d="M130 242 L135.5 253 L130 264 L124.5 253 Z" fill={t.accent2} opacity="0.65" />

              {/* Fabric pull tension lines radiating across the belly */}
              <g stroke="#9D929E" strokeWidth="1.45" strokeLinecap="round" fill="none">
                <path d="M121 178 Q102 181 84 188" opacity="0.52" />
                <path d="M139 178 Q158 181 176 188" opacity="0.52" />
                <path d="M120 207 Q92 203 64 214" opacity="0.74" />
                <path d="M120 211 Q96 220 74 227" opacity="0.5" />
                <path d="M140 207 Q168 203 196 214" opacity="0.74" />
                <path d="M140 211 Q164 220 186 227" opacity="0.5" />
                <path d="M119 238 Q88 232 56 246" opacity="0.84" />
                <path d="M119 243 Q92 251 66 258" opacity="0.56" />
                <path d="M141 238 Q172 232 204 246" opacity="0.84" />
                <path d="M141 243 Q168 251 194 258" opacity="0.56" />
              </g>

              {/* Beaver Henrik's cozy forest-green suspenders */}
              {id === "beaver" ? (
                <g fill="#2C4F28" stroke="#1A3217" strokeWidth="1.2">
                  <path d="M72 136 L92 136 L78 278 L58 278 Z" />
                  <path d="M188 136 L168 136 L182 278 L202 278 Z" />
                  <rect x="64" y="232" width="18" height="10" rx="2" fill={`url(#${uid}-gold)`} />
                  <rect x="178" y="232" width="18" height="10" rx="2" fill={`url(#${uid}-gold)`} />
                </g>
              ) : null}

              {/* Struggling shirt buttons */}
              {[179, 208, 239, 266].map((by) => (
                <g key={by}>
                  <circle cx="130" cy={by + 1} r="4.8" fill="#463E4A" opacity="0.24" />
                  <circle cx="130" cy={by} r="4.5" fill="#FFFDF9" stroke={t.gold} strokeWidth="1.6" />
                  <circle cx="130" cy={by} r="1.4" fill={t.accent} />
                </g>
              ))}

              {/* Belt + buckle peeking beneath the belly */}
              <path d="M36 271 Q130 284 224 271 L224 278 L36 278 Z" fill="#1D1A21" />
              <rect x="116" y="270" width="28" height="7.5" rx="2.2" fill={`url(#${uid}-gold)`} />
            </g>

            {/* Neck & collar */}
            <path d="M107 132 L130 160 L153 132 Z" fill={`url(#${uid}-skin)`} />
            <path d="M105 110 L105 140 Q130 156 155 140 L155 110 Z" fill={`url(#${uid}-skin)`} />
            <path d="M104 120 Q130 140 156 120 Q130 132 104 120 Z" fill="#A06B50" opacity="0.38" />

            {/* Collar flaps */}
            <path d="M101 129 L109 134 L126 158 L103 163 L91 140 Z" fill="#FAF7F4" stroke="#BEB3BA" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M159 129 L151 134 L134 158 L157 163 L169 140 Z" fill="#F2EEF0" stroke="#BEB3BA" strokeWidth="1.2" strokeLinejoin="round" />

            {/* Loosened signature tie styled per character */}
            <g>
              <path d="M126 156 L114 202 L120 210 L129 200 L131 156 Z" fill={t.panel} />
              <path
                d="M124 159 L139 159 L149 208 L132 225 L117 209 Z"
                fill={`url(#${uid}-tie)`}
                stroke={t.goldSoft}
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              {id === "sports" ? (
                <g stroke="#FFFFFF" strokeWidth="3.2" opacity="0.72">
                  <line x1="121" y1="170" x2="141" y2="164" />
                  <line x1="119" y1="186" x2="144" y2="179" />
                  <line x1="119" y1="202" x2="147" y2="194" />
                </g>
              ) : id === "computer" ? (
                <g stroke={t.accentSoft} strokeWidth="1.8" opacity="0.88" fill="none">
                  <path d="M131 164 L131 180 L138 187 L138 198" />
                  <path d="M126 176 L126 196 L132 204" />
                  <circle cx="138" cy="198" r="2.3" fill={t.accentSoft} />
                  <circle cx="131" cy="164" r="2" fill={t.accentSoft} />
                </g>
              ) : id === "rpg" ? (
                <g stroke={t.goldSoft} strokeWidth="1.8" fill="none" opacity="0.9">
                  <path d="M131 168 L138 182 L131 196 L124 182 Z" />
                  <line x1="131" y1="168" x2="131" y2="206" />
                </g>
              ) : id === "party" ? (
                <g>
                  <circle cx="129" cy="172" r="1.8" fill={t.goldSoft} />
                  <circle cx="136" cy="184" r="2" fill={t.accentSoft} />
                  <circle cx="126" cy="196" r="1.7" fill="#FFFFFF" />
                  <circle cx="138" cy="204" r="1.9" fill={t.goldSoft} />
                </g>
              ) : (
                <circle cx="132" cy="188" r="5" fill={t.gold} opacity="0.7" />
              )}
              {/* Knot */}
              <path
                d="M120 144 L143 144 L138 160 L124 160 Z"
                fill={t.accent}
                stroke={t.goldSoft}
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </g>

            {/* Character-specific shoulder accessory */}
            {id === "party" ? (
              <g>
                {[
                  { cx: 88, cy: 138, r: 15 },
                  { cx: 70, cy: 150, r: 17 },
                  { cx: 54, cy: 165, r: 18 },
                  { cx: 40, cy: 184, r: 19 },
                  { cx: 34, cy: 204, r: 16 },
                  { cx: 172, cy: 138, r: 15 },
                  { cx: 190, cy: 150, r: 17 },
                  { cx: 206, cy: 165, r: 18 },
                  { cx: 220, cy: 184, r: 19 },
                  { cx: 226, cy: 204, r: 16 },
                ].map((puff, i) => (
                  <circle
                    key={i}
                    cx={puff.cx}
                    cy={puff.cy}
                    r={puff.r}
                    fill={i % 2 === 0 ? t.accent : t.accentSoft}
                    opacity="0.92"
                  />
                ))}
              </g>
            ) : id === "rpg" ? (
              <g>
                <path d="M52 146 Q94 128 112 146 L86 196 L32 184 Z" fill="#3B1D70" stroke={t.gold} strokeWidth="2" />
                <path d="M208 146 Q166 128 148 146 L174 196 L228 184 Z" fill="#3B1D70" stroke={t.gold} strokeWidth="2" />
                <circle cx="96" cy="148" r="6" fill={`url(#${uid}-gold)`} />
                <circle cx="164" cy="148" r="6" fill={`url(#${uid}-gold)`} />
              </g>
            ) : id === "sports" ? (
              <g>
                <path d="M100 132 Q116 176 146 184 Q158 184 162 174" fill="none" stroke={t.gold} strokeWidth="3.2" />
                {/* Coach whistle */}
                <g transform="translate(154 170)">
                  <rect x="0" y="0" width="22" height="12" rx="6" fill="#E5E7EB" stroke="#4B5563" strokeWidth="1.2" />
                  <circle cx="6" cy="6" r="2.2" fill="#4B5563" />
                </g>
              </g>
            ) : id === "computer" ? (
              <g>
                <path d="M84 134 C66 144, 52 158, 42 178" fill="none" stroke={t.accent} strokeWidth="2.4" opacity="0.65" strokeDasharray="5 4" />
                <path d="M176 134 C194 144, 208 158, 218 178" fill="none" stroke={t.accent} strokeWidth="2.4" opacity="0.65" strokeDasharray="5 4" />
              </g>
            ) : null}

            {/* Celebrating hands burst */}
            {pose.showCelebration ? (
              <g>
                <g transform="translate(18 118) rotate(-18)">
                  <path d="M14 42 C10 34, 8 24, 11 16 M18 36 C17 24, 17 14, 21 8 M24 36 C26 24, 28 14, 32 10 M30 38 C34 28, 38 20, 42 18" fill="none" stroke="#F0C09B" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx="22" cy="40" rx="13" ry="12" fill="#E4B08D" />
                </g>
                <g transform="translate(198 108) rotate(18)">
                  <path d="M14 42 C10 34, 8 24, 11 16 M18 36 C17 24, 17 14, 21 8 M24 36 C26 24, 28 14, 32 10 M30 38 C34 28, 38 20, 42 18" fill="none" stroke="#F0C09B" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx="22" cy="40" rx="13" ry="12" fill="#E4B08D" />
                </g>
              </g>
            ) : null}
          </g>

          {/* ===== SHARED HEAD + CHARACTER-SPECIFIC HEADGEAR & EYEWEAR ===== */}
          <g transform={pose.headTransform} className="transition-transform duration-500 ease-out">
            {/* Beaver ears behind head */}
            {id === "beaver" ? (
              <g>
                <circle cx="88" cy="36" r="16" fill="#6E4427" stroke="#3D2414" strokeWidth="2" />
                <circle cx="88" cy="36" r="9" fill="#C48D6C" />
                <circle cx="172" cy="36" r="16" fill="#6E4427" stroke="#3D2414" strokeWidth="2" />
                <circle cx="172" cy="36" r="9" fill="#C48D6C" />
              </g>
            ) : null}

            {/* Ears (+ Party earrings) */}
            <ellipse cx="78" cy="83" rx="7.5" ry="12" fill="#DA9E7B" />
            <ellipse cx="182" cy="83" rx="7.5" ry="12" fill="#DA9E7B" />
            {id === "party" ? (
              <>
                <path d="M75 99 L80 109 L75 119 L70 109 Z" fill={t.accent} stroke={t.goldSoft} strokeWidth="1.2" />
                <path d="M185 99 L190 109 L185 119 L180 109 Z" fill={t.accent} stroke={t.goldSoft} strokeWidth="1.2" />
              </>
            ) : null}

            {/* Computer Henrik headset mic */}
            {id === "computer" ? (
              <g>
                <path d="M74 84 Q72 104 106 112" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="106" cy="112" r="4" fill={t.accent} />
                <rect x="68" y="72" width="11" height="22" rx="4" fill="#1E293B" stroke={t.accent} strokeWidth="1.4" />
              </g>
            ) : null}

            {/* Full charismatic middle-aged face */}
            <path
              d="M79 74 C79 39, 101 23, 130 23 C159 23, 181 39, 181 74 C181 94, 177 113, 164 125 C153 134, 142 138, 130 138 C118 138, 107 134, 96 125 C83 113, 79 94, 79 74 Z"
              fill={`url(#${uid}-skin)`}
              stroke="#9D5E4A"
              strokeOpacity="0.28"
              strokeWidth="1.4"
            />
            <path d="M108 128 Q130 136 152 128" fill="none" stroke="#B27058" strokeWidth="1.4" strokeLinecap="round" opacity="0.48" />

            {/* Subtle blush */}
            <ellipse cx="98" cy="96" rx="12" ry="7" fill={t.accent} opacity={id === "party" ? "0.28" : "0.14"} />
            <ellipse cx="162" cy="96" rx="12" ry="7" fill={t.accent} opacity={id === "party" ? "0.28" : "0.14"} />

            {/* Hair */}
            <path
              d="M76 74 C70 38, 86 14, 124 12 C154 10, 188 24, 184 74 C178 58, 172 49, 163 44 C150 35, 126 34, 106 42 C92 47, 82 58, 76 74 Z"
              fill={hairBase}
            />
            <path d="M92 31 C114 16, 148 16, 170 32" fill="none" stroke={hairHighlight} strokeWidth="3.8" strokeLinecap="round" opacity="0.65" />

            {/* Character-specific headgear */}
            {id === "sports" ? (
              <g>
                <path d="M77 50 Q130 34 183 50 L183 60 Q130 44 77 60 Z" fill={t.accent} />
                <path d="M78 54 Q130 38 182 54" fill="none" stroke={t.gold} strokeWidth="3" />
              </g>
            ) : id === "rpg" ? (
              <g>
                {/* Iconic wizard hat */}
                <ellipse cx="130" cy="44" rx="74" ry="13" fill="#2E135C" stroke={t.gold} strokeWidth="2.2" />
                <path d="M84 42 L118 -20 Q126 -24 152 -2 L176 42 Z" fill="#3B1A75" stroke={t.gold} strokeWidth="2" strokeLinejoin="round" />
                <path d="M92 34 Q130 22 168 34" fill="none" stroke={t.gold} strokeWidth="5" />
                <path d="M126 4 L128 10 L134 12 L128 14 L126 20 L124 14 L118 12 L124 10 Z" fill={t.goldSoft} />
              </g>
            ) : null}

            {/* Eyes */}
            <g>
              <ellipse cx="105" cy="78" rx="9.5" ry="6.2" fill="#FFFDF9" />
              <circle cx={105 + pose.eyeOffsetX} cy={78 + pose.eyeOffsetY} r="3.4" fill="#221928" />
              <circle cx={106.3 + pose.eyeOffsetX} cy={76.5 + pose.eyeOffsetY} r="1.2" fill="#FFFFFF" />
              {pose.lidCover > 0.2 ? (
                <path d={`M94 ${71 + pose.lidCover * 10} Q105 ${72 + pose.lidCover * 12} 116 ${71 + pose.lidCover * 10} L116 69 L94 69 Z`} fill="#D8A684" />
              ) : null}

              <ellipse cx="155" cy="78" rx="9.5" ry="6.2" fill="#FFFDF9" />
              <circle cx={155 + pose.eyeOffsetX} cy={78 + pose.eyeOffsetY} r="3.4" fill="#221928" />
              <circle cx={156.3 + pose.eyeOffsetX} cy={76.5 + pose.eyeOffsetY} r="1.2" fill="#FFFFFF" />
              {pose.lidCover > 0.2 ? (
                <path d={`M144 ${71 + pose.lidCover * 10} Q155 ${72 + pose.lidCover * 12} 166 ${71 + pose.lidCover * 10} L166 69 L144 69 Z`} fill="#D8A684" />
              ) : null}

              {id === "party" ? (
                <>
                  <path d="M93 75 Q105 70 116 76 M93 75 L86 71" fill="none" stroke="#1E0826" strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M144 76 Q155 70 167 75 M167 75 L174 71" fill="none" stroke="#1E0826" strokeWidth="2.6" strokeLinecap="round" />
                </>
              ) : null}
            </g>

            {/* Character-specific eyewear */}
            {id === "computer" ? (
              <g>
                <path d="M82 65 L178 65 L173 87 L138 87 L130 79 L122 87 L87 87 Z" fill={t.accent} fillOpacity="0.22" stroke={t.accent} strokeWidth="2.5" strokeLinejoin="round" />
                <line x1="90" y1="81" x2="100" y2="69" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.48" strokeLinecap="round" />
              </g>
            ) : id === "party" ? (
              <g>
                <path d="M84 67 Q102 64 120 71 Q120 88 104 90 Q87 90 84 67 Z" fill={t.accentSoft} fillOpacity="0.16" stroke={`url(#${uid}-gold)`} strokeWidth="2.6" />
                <path d="M176 67 Q158 64 140 71 Q140 88 156 90 Q173 90 176 67 Z" fill={t.accentSoft} fillOpacity="0.16" stroke={`url(#${uid}-gold)`} strokeWidth="2.6" />
                <path d="M120 75 Q130 71 140 75" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2.4" />
                <circle cx="85" cy="68" r="2.6" fill={t.accent} />
                <circle cx="175" cy="68" r="2.6" fill={t.accent} />
              </g>
            ) : (
              <g>
                <rect x="86" y="67" width="34" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.1" stroke={id === "rpg" ? t.gold : "#26201D"} strokeWidth="2.2" />
                <rect x="140" y="67" width="34" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.1" stroke={id === "rpg" ? t.gold : "#26201D"} strokeWidth="2.2" />
                <line x1="120" y1="76" x2="140" y2="76" stroke={id === "rpg" ? t.gold : "#26201D"} strokeWidth="2.2" />
              </g>
            )}

            {/* Eyebrows */}
            <path d={pose.leftBrow} fill="none" stroke={hairBase} strokeWidth="4.2" strokeLinecap="round" className="transition-all duration-300" />
            <path d={pose.rightBrow} fill="none" stroke={hairBase} strokeWidth="4.2" strokeLinecap="round" className="transition-all duration-300" />

            {/* Nose */}
            <path d="M128 75 L125 94 Q130 99 137 95 Q139 93 137 91" fill="none" stroke="#B36E5A" strokeWidth="2.1" strokeLinecap="round" />

            {/* Mouth (+ Beaver Henrik cheeky buck teeth!) */}
            <g>
              <path
                d={pose.mouthPath}
                fill={pose.mouthFill}
                stroke={lipStroke}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-200"
              />
              {pose.teethPath ? (
                <path d={pose.teethPath} fill="#FFFDF9" opacity="0.96" />
              ) : null}
              {id === "beaver" ? (
                <g fill="#FFFDF9" stroke="#C8C1B4" strokeWidth="0.9">
                  <rect x="124" y="109" width="5.5" height="9" rx="1.5" />
                  <rect x="130.5" y="109" width="5.5" height="9" rx="1.5" />
                </g>
              ) : null}
              {pose.tongueVisible ? (
                <ellipse cx="130" cy="118" rx="8.5" ry="4" fill={t.accentSoft} opacity="0.82" />
              ) : null}
            </g>
          </g>
        </svg>
      </div>

      {/* Subtle audio glow equalizer when speaking */}
      <div
        aria-hidden="true"
        className="absolute right-3.5 top-3.5 flex items-end gap-1 rounded-full bg-pub-bg/55 px-2.5 py-1.5 backdrop-blur-md"
      >
        {[0, 1, 2].map((bar) => (
          <span
            key={bar}
            className="w-1 rounded-full transition-all duration-300"
            style={{
              height: expression === "speaking" && !reducedMotion ? (bar === 1 ? 16 : 12) : 6,
              backgroundColor:
                expression === "speaking" ? (bar === 1 ? t.accent : t.gold) : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
