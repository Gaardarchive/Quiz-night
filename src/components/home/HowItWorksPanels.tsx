"use client";

import type { Locale } from "@/types/quizmaster";

interface HowItWorksPanelsProps {
  locale: Locale;
}

/**
 * Reusable mini Party-Henrik head & shoulders SVG helper so all three
 * storyboard panels look unmistakably like the site's main Henrik host.
 */
function MiniHenrik({
  cx,
  cy,
  scale = 1,
  smile = "big",
  lookAtTv = false,
}: {
  cx: number;
  cy: number;
  scale?: number;
  smile?: "big" | "wink";
  lookAtTv?: boolean;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Pink feather boa */}
      <g fill="#FF5FA8">
        <circle cx="-23" cy="24" r="6.5" />
        <circle cx="-18" cy="31" r="6" fill="#FF3B94" />
        <circle cx="23" cy="24" r="6.5" />
        <circle cx="18" cy="31" r="6" fill="#FF3B94" />
      </g>
      <g fill="#FF85BF">
        <circle cx="-26" cy="18" r="5" />
        <circle cx="26" cy="18" r="5" />
      </g>

      {/* Rounded belly & tight white shirt */}
      <ellipse cx="0" cy="40" rx="28" ry="21" fill="#FFF8F0" stroke="#E4D4EA" strokeWidth="1.5" />
      {/* Struggling shirt crease lines */}
      <path d="M-21 31 Q-10 34 -4 32" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M21 31 Q10 34 4 32" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M-22 41 Q-10 44 -4 41" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M22 41 Q10 44 4 41" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />

      {/* Placket & orange/gold tie */}
      <path d="M-4 22 L4 22 L6 46 L0 52 L-6 46 Z" fill="#FF8A3D" stroke="#8C3718" strokeWidth="1" />
      <path d="M-5 19 L5 19 L3 25 L-3 25 Z" fill="#FF3B94" />
      <circle cx="0" cy="38" r="1.8" fill="#FFCA4B" />
      <circle cx="0" cy="45" r="1.8" fill="#FFCA4B" />

      {/* Neck & head */}
      <rect x="-8" y="10" width="16" height="12" rx="5" fill="#E8A988" />
      <ellipse cx="0" cy="-2" rx="18" ry="20" fill="#F2B89A" />

      {/* Dangling pink earrings */}
      <path d="M-19 2 L-22 9 L-19 14 L-16 9 Z" fill="#FF3B94" stroke="#FFCA4B" strokeWidth="1" />
      <path d="M19 2 L22 9 L19 14 L16 9 Z" fill="#FF3B94" stroke="#FFCA4B" strokeWidth="1" />

      {/* Hair & pink headband */}
      <path d="M-18 -6 C-18 -24 18 -24 18 -6 C12 -14 -12 -14 -18 -6 Z" fill="#3B1A2E" />
      <path d="M-16 -12 Q0 -19 16 -12" fill="none" stroke="#FF3B94" strokeWidth="3.2" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="-10" cy="4" rx="4" ry="2.3" fill="#FF6B9D" opacity="0.45" />
      <ellipse cx="10" cy="4" rx="4" ry="2.3" fill="#FF6B9D" opacity="0.45" />

      {/* Eyebrows */}
      <path d="M-12 -10 Q-7 -13 -3 -11" fill="none" stroke="#3B1A2E" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 -11 Q7 -13 12 -10" fill="none" stroke="#3B1A2E" strokeWidth="2" strokeLinecap="round" />

      {/* Glam gold-pink glasses */}
      <rect x="-14" y="-8" width="12" height="8" rx="3" fill="#FFF8F0" fillOpacity="0.25" stroke="#FFCA4B" strokeWidth="2" />
      <rect x="2" y="-8" width="12" height="8" rx="3" fill="#FFF8F0" fillOpacity="0.25" stroke="#FFCA4B" strokeWidth="2" />
      <line x1="-2" y1="-4" x2="2" y2="-4" stroke="#FFCA4B" strokeWidth="2" />

      {/* Eyes */}
      {smile === "wink" ? (
        <>
          <circle cx={lookAtTv ? -6 : -8} cy="-4" r="1.9" fill="#2A1220" />
          <path d="M5 -4 Q8 -6.5 11 -4" fill="none" stroke="#2A1220" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={lookAtTv ? -6 : -8} cy={lookAtTv ? -5 : -4} r="1.9" fill="#2A1220" />
          <circle cx={lookAtTv ? 10 : 8} cy={lookAtTv ? -5 : -4} r="1.9" fill="#2A1220" />
        </>
      )}

      {/* Big confident smile */}
      <path d="M-7 7 Q0 15 7 7 Q0 9 -7 7 Z" fill="#6A1E33" />
      <path d="M-5 8 Q0 10 5 8" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </g>
  );
}

/**
 * Three-panel illustrated storyboard showing how Quiz Night actually works:
 * 1) Henrik turns on the TV and Quiz Night starts
 * 2) Henrik is ready with paper and pen
 * 3) Henrik watches the question on the TV and writes the answer on paper
 */
export function HowItWorksPanels({ locale }: HowItWorksPanelsProps) {
  const captions =
    locale === "da"
      ? [
          { num: "1", title: "Tænd TV'et", sub: "Pubquizzen er på" },
          { num: "2", title: "Papir & blyant", sub: "Alt hvad I skal bruge" },
          { num: "3", title: "Skriv dit svar", sub: "Se TV'et & skriv ned" },
        ]
      : [
          { num: "1", title: "Turn on the TV", sub: "Quiz Night is live" },
          { num: "2", title: "Paper & pen", sub: "All you need to play" },
          { num: "3", title: "Write it down", sub: "Watch & jot your answer" },
        ];

  return (
    <div className="mt-8 grid max-w-2xl gap-3.5 sm:grid-cols-3">
      {/* PANEL 1 — Henrik turns on the TV */}
      <figure className="overflow-hidden rounded-2xl bg-pub-panel/80 ring-1 ring-cream/12">
        <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hw-bg-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A1247" />
              <stop offset="100%" stopColor="#120720" />
            </linearGradient>
            <linearGradient id="hw-tv-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF3B94" />
              <stop offset="55%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#FFCA4B" />
            </linearGradient>
          </defs>
          <rect width="240" height="150" fill="url(#hw-bg-1)" />
          {/* TV glow halo */}
          <ellipse cx="164" cy="68" rx="68" ry="44" fill="#FF3B94" opacity="0.22" />
          {/* TV screen */}
          <rect x="114" y="26" width="108" height="72" rx="8" fill="#0F061A" stroke="#FFCA4B" strokeWidth="2.5" />
          <rect x="120" y="32" width="96" height="60" rx="4" fill="url(#hw-tv-glow)" />
          <text
            x="168"
            y="60"
            textAnchor="middle"
            fill="#120720"
            fontSize="17"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            PUB
          </text>
          <text
            x="168"
            y="78"
            textAnchor="middle"
            fill="#120720"
            fontSize="17"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            QUIZ!
          </text>
          {/* TV stand */}
          <rect x="158" y="98" width="20" height="8" fill="#3B1A4E" />
          <rect x="142" y="106" width="52" height="5" rx="2.5" fill="#FFCA4B" opacity="0.85" />

          {/* Signal rays from remote */}
          <path d="M98 86 Q106 80 112 78" fill="none" stroke="#FFE49A" strokeWidth="2" strokeLinecap="round" />
          <path d="M96 80 Q103 73 108 70" fill="none" stroke="#FFE49A" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          <circle cx="112" cy="78" r="2.2" fill="#FFE49A" />

          {/* Sparkles */}
          <path d="M22 24 L24.5 30 L30 32.5 L24.5 35 L22 41 L19.5 35 L14 32.5 L19.5 30 Z" fill="#FFCA4B" opacity="0.85" />
          <circle cx="102" cy="24" r="3" fill="#FF85BF" />

          {/* Henrik */}
          <MiniHenrik cx={56} cy={92} scale={1.08} smile="big" lookAtTv />

          {/* Arm holding remote */}
          <path d="M78 112 Q89 102 92 94" fill="none" stroke="#FFF8F0" strokeWidth="8" strokeLinecap="round" />
          <rect x="86" y="79" width="12" height="22" rx="3.5" transform="rotate(24 92 90)" fill="#241638" stroke="#FFCA4B" strokeWidth="1.4" />
          <circle cx="93" cy="84" r="2" fill="#FF3B94" />
        </svg>
        <figcaption className="flex items-center gap-2.5 border-t border-cream/8 px-3.5 py-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/10 text-xs font-extrabold text-brass-soft">
            {captions[0].num}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-cream">
              {captions[0].title}
            </p>
            <p className="truncate text-[11px] text-cream-muted">
              {captions[0].sub}
            </p>
          </div>
        </figcaption>
      </figure>

      {/* PANEL 2 — Henrik ready with paper & pen */}
      <figure className="overflow-hidden rounded-2xl bg-brass/12 ring-1 ring-brass/45">
        <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hw-bg-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B1D54" />
              <stop offset="100%" stopColor="#1A0A2A" />
            </linearGradient>
          </defs>
          <rect width="240" height="150" fill="url(#hw-bg-2)" />
          {/* Warm golden spotlight behind Henrik */}
          <ellipse cx="120" cy="84" rx="84" ry="58" fill="#FFCA4B" opacity="0.16" />
          {/* Confetti sparkles */}
          <path d="M36 22 L38 27 L43 29 L38 31 L36 36 L34 31 L29 29 L34 27 Z" fill="#FFCA4B" />
          <path d="M204 28 L206 32 L210 34 L206 36 L204 40 L202 36 L198 34 L202 32 Z" fill="#FF85BF" />
          <circle cx="58" cy="40" r="3" fill="#FF8A3D" />
          <circle cx="182" cy="18" r="2.8" fill="#FFE49A" />

          {/* Henrik center */}
          <MiniHenrik cx={120} cy={88} scale={1.15} smile="wink" />

          {/* Notepad held on the left */}
          <g transform="translate(36, 68) rotate(-11)">
            <rect width="46" height="58" rx="5" fill="#FFFDF9" stroke="#FFCA4B" strokeWidth="2" />
            <rect x="0" y="0" width="46" height="10" rx="4" fill="#FF3B94" />
            <line x1="8" y1="22" x2="38" y2="22" stroke="#D1C2DC" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="32" x2="38" y2="32" stroke="#D1C2DC" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="42" x2="29" y2="42" stroke="#D1C2DC" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Hand holding notepad */}
          <circle cx="80" cy="108" r="7" fill="#F2B89A" stroke="#C98365" strokeWidth="1" />

          {/* Big yellow pencil held up on the right */}
          <g transform="translate(178, 52) rotate(24)">
            <rect x="-5" y="0" width="10" height="44" rx="2" fill="#FFCA4B" stroke="#7A4C0E" strokeWidth="1.2" />
            <rect x="-5" y="-7" width="10" height="9" rx="2" fill="#FF5FA8" />
            <polygon points="-5,44 5,44 0,55" fill="#F5D3B3" stroke="#7A4C0E" strokeWidth="1" />
            <polygon points="-2,51 2,51 0,55" fill="#2A1220" />
          </g>
          {/* Hand holding pencil */}
          <circle cx="164" cy="98" r="7" fill="#F2B89A" stroke="#C98365" strokeWidth="1" />
        </svg>
        <figcaption className="flex items-center gap-2.5 border-t border-brass/25 px-3.5 py-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brass text-xs font-extrabold text-pub-bg">
            {captions[1].num}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-cream">
              {captions[1].title}
            </p>
            <p className="truncate text-[11px] text-brass-soft/90">
              {captions[1].sub}
            </p>
          </div>
        </figcaption>
      </figure>

      {/* PANEL 3 — Henrik sees the question on TV & writes answer on paper */}
      <figure className="overflow-hidden rounded-2xl bg-pub-panel/80 ring-1 ring-cream/12">
        <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hw-bg-3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A1247" />
              <stop offset="100%" stopColor="#120720" />
            </linearGradient>
          </defs>
          <rect width="240" height="150" fill="url(#hw-bg-3)" />

          {/* TV showing a question + A/B/C */}
          <rect x="14" y="16" width="110" height="72" rx="8" fill="#0F061A" stroke="#FFCA4B" strokeWidth="2.2" />
          <rect x="20" y="22" width="98" height="60" rx="4" fill="#1F0D36" />
          <text
            x="69"
            y="45"
            textAnchor="middle"
            fill="#FFE49A"
            fontSize="20"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            ?
          </text>
          {/* Mini answer bars A / B / C */}
          <rect x="28" y="53" width="38" height="10" rx="3" fill="#FF3B94" opacity="0.85" />
          <text x="36" y="61" fill="#FFF8F0" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">A</text>
          <rect x="72" y="53" width="38" height="10" rx="3" fill="#3B1D54" />
          <text x="80" y="61" fill="#FFE49A" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">B</text>
          <rect x="28" y="67" width="38" height="10" rx="3" fill="#3B1D54" />
          <text x="36" y="75" fill="#FFE49A" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">C</text>
          <rect x="72" y="67" width="38" height="10" rx="3" fill="#3B1D54" />
          <text x="80" y="75" fill="#FFE49A" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">D</text>

          {/* Henrik looking up-left at the TV */}
          <MiniHenrik cx={182} cy={78} scale={0.98} smile="big" lookAtTv />

          {/* Desk/notepad foreground where Henrik writes "A!" */}
          <g transform="translate(86, 98) rotate(-4)">
            <rect width="88" height="44" rx="5" fill="#FFFDF9" stroke="#FFCA4B" strokeWidth="2" />
            <line x1="10" y1="16" x2="78" y2="16" stroke="#E0D3E8" strokeWidth="1.6" />
            <line x1="10" y1="28" x2="78" y2="28" stroke="#E0D3E8" strokeWidth="1.6" />
            <text
              x="16"
              y="26"
              fill="#FF3B94"
              fontSize="16"
              fontWeight="900"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              1. A ✓
            </text>
          </g>

          {/* Pencil actively writing on paper */}
          <g transform="translate(154, 108) rotate(36)">
            <rect x="-4" y="-32" width="8" height="30" rx="1.5" fill="#FFCA4B" stroke="#7A4C0E" strokeWidth="1.1" />
            <polygon points="-4,-2 4,-2 0,8" fill="#F5D3B3" stroke="#7A4C0E" strokeWidth="0.9" />
            <polygon points="-1.5,5 1.5,5 0,8" fill="#2A1220" />
          </g>
          {/* Hand writing */}
          <circle cx="152" cy="106" r="6.5" fill="#F2B89A" stroke="#C98365" strokeWidth="1" />
        </svg>
        <figcaption className="flex items-center gap-2.5 border-t border-cream/8 px-3.5 py-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/10 text-xs font-extrabold text-brass-soft">
            {captions[2].num}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-cream">
              {captions[2].title}
            </p>
            <p className="truncate text-[11px] text-cream-muted">
              {captions[2].sub}
            </p>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
