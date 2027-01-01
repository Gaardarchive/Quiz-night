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
      <path d="M-21 31 Q-10 34 -4 32" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M21 31 Q10 34 4 32" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M-22 41 Q-10 44 -4 41" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M22 41 Q10 44 4 41" fill="none" stroke="#DCC9E3" strokeWidth="1.3" strokeLinecap="round" />

      {/* Tie */}
      <path d="M-4 22 L4 22 L6 46 L0 52 L-6 46 Z" fill="#FF8A3D" stroke="#8C3718" strokeWidth="1" />
      <path d="M-5 19 L5 19 L3 25 L-3 25 Z" fill="#FF3B94" />
      <circle cx="0" cy="38" r="1.8" fill="#FFCA4B" />
      <circle cx="0" cy="45" r="1.8" fill="#FFCA4B" />

      {/* Neck & head */}
      <rect x="-8" y="10" width="16" height="12" rx="5" fill="#E8A988" />
      <ellipse cx="0" cy="-2" rx="18" ry="20" fill="#F2B89A" />

      {/* Earrings */}
      <path d="M-19 2 L-22 9 L-19 14 L-16 9 Z" fill="#FF3B94" stroke="#FFCA4B" strokeWidth="1" />
      <path d="M19 2 L22 9 L19 14 L16 9 Z" fill="#FF3B94" stroke="#FFCA4B" strokeWidth="1" />

      {/* Hair & headband */}
      <path d="M-18 -6 C-18 -24 18 -24 18 -6 C12 -14 -12 -14 -18 -6 Z" fill="#3B1A2E" />
      <path d="M-16 -12 Q0 -19 16 -12" fill="none" stroke="#FF3B94" strokeWidth="3.2" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="-10" cy="4" rx="4" ry="2.3" fill="#FF6B9D" opacity="0.45" />
      <ellipse cx="10" cy="4" rx="4" ry="2.3" fill="#FF6B9D" opacity="0.45" />

      {/* Eyebrows */}
      <path d="M-12 -10 Q-7 -13 -3 -11" fill="none" stroke="#3B1A2E" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 -11 Q7 -13 12 -10" fill="none" stroke="#3B1A2E" strokeWidth="2" strokeLinecap="round" />

      {/* Glasses */}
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

      {/* Smile */}
      <path d="M-7 7 Q0 15 7 7 Q0 9 -7 7 Z" fill="#6A1E33" />
      <path d="M-5 8 Q0 10 5 8" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </g>
  );
}

/**
 * Three-panel illustrated Party-Henrik storyboard for the live Quiz Night concept:
 * 1) Start the quiz on the TV (QR code pops up)
 * 2) Everyone scans with their phone & enters their name
 * 3) Answer live on your phone — Henrik runs the show & counts the points!
 */
export function HowItWorksPanels({ locale }: HowItWorksPanelsProps) {
  const hostDomain = locale === "en" ? "gaardarchive.com" : "gaardarchive.dk";
  const captions =
    locale === "da"
      ? [
          {
            num: "1",
            title: "Åbn på TV'et",
            sub: `Åbn browseren på dit TV og gå til ${hostDomain}/tv`,
          },
          {
            num: "2",
            title: "Scan QR-koden",
            sub: "Scan med mobilen — eller tast koden og dit navn",
          },
          {
            num: "3",
            title: "Henrik styrer alt",
            sub: "Svar på telefonen — point tælles automatisk",
          },
        ]
      : [
          {
            num: "1",
            title: "Open on your TV",
            sub: `Open your TV browser and go to ${hostDomain}/tv`,
          },
          {
            num: "2",
            title: "Scan the QR code",
            sub: "Scan with your phone — or enter code & name",
          },
          {
            num: "3",
            title: "Henrik hosts it",
            sub: "Tap your answer — points update automatically",
          },
        ];

  return (
    <div className="mt-8 grid max-w-2xl gap-3.5 sm:grid-cols-3">
      {/* PANEL 1 — TV with live QR code */}
      <figure className="overflow-hidden rounded-2xl bg-pub-panel/80 ring-1 ring-cream/12">
        <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hw-bg-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A1247" />
              <stop offset="100%" stopColor="#120720" />
            </linearGradient>
          </defs>
          <rect width="240" height="150" fill="url(#hw-bg-1)" />
          <ellipse cx="164" cy="68" rx="68" ry="44" fill="#FF3B94" opacity="0.2" />

          {/* TV screen showing browser bar + QR code */}
          <rect x="112" y="22" width="112" height="76" rx="8" fill="#0F061A" stroke="#FFCA4B" strokeWidth="2.5" />
          <rect x="118" y="28" width="100" height="64" rx="4" fill="#1F0D36" />
          {/* Mini browser address bar */}
          <rect x="122" y="31" width="92" height="10" rx="3" fill="#0D0418" />
          <text
            x="168"
            y="38.2"
            textAnchor="middle"
            fill="#FFE49A"
            fontSize="6.4"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            {hostDomain}/tv
          </text>
          {/* Crisp mini QR block */}
          <rect x="146" y="45" width="44" height="44" rx="4" fill="#FFFDF9" />
          <rect x="150" y="49" width="12" height="12" rx="1.5" fill="#120720" />
          <rect x="152.5" y="51.5" width="7" height="7" rx="1" fill="#FFFDF9" />
          <rect x="154.2" y="53.2" width="3.6" height="3.6" fill="#120720" />
          <rect x="174" y="49" width="12" height="12" rx="1.5" fill="#120720" />
          <rect x="176.5" y="51.5" width="7" height="7" rx="1" fill="#FFFDF9" />
          <rect x="178.2" y="53.2" width="3.6" height="3.6" fill="#120720" />
          <rect x="150" y="73" width="12" height="12" rx="1.5" fill="#120720" />
          <rect x="152.5" y="75.5" width="7" height="7" rx="1" fill="#FFFDF9" />
          <rect x="154.2" y="77.2" width="3.6" height="3.6" fill="#120720" />
          <rect x="166" y="64" width="6" height="6" fill="#FF3B94" />
          <rect x="174" y="72" width="5" height="5" fill="#120720" />
          <rect x="180" y="78" width="5" height="5" fill="#120720" />
          <rect x="167" y="78" width="5" height="5" fill="#120720" />
          {/* Stand */}
          <rect x="158" y="98" width="20" height="8" fill="#3B1A4E" />
          <rect x="142" y="106" width="52" height="5" rx="2.5" fill="#FFCA4B" opacity="0.85" />

          {/* Sparkles */}
          <path d="M22 24 L24.5 30 L30 32.5 L24.5 35 L22 41 L19.5 35 L14 32.5 L19.5 30 Z" fill="#FFCA4B" opacity="0.85" />
          <circle cx="98" cy="22" r="3" fill="#FF85BF" />

          <MiniHenrik cx={58} cy={92} scale={1.08} smile="big" lookAtTv />
          {/* Arm pointing proudly toward TV */}
          <path d="M80 112 Q94 98 106 86" fill="none" stroke="#FFF8F0" strokeWidth="8" strokeLinecap="round" />
          <circle cx="106" cy="84" r="6" fill="#F2B89A" stroke="#C98365" strokeWidth="1" />
        </svg>
        <figcaption className="flex items-start gap-2.5 border-t border-cream/8 px-3.5 py-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/10 text-xs font-extrabold text-brass-soft">
            {captions[0].num}
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold leading-snug text-cream">
              {captions[0].title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-cream-muted">
              {captions[0].sub}
            </p>
          </div>
        </figcaption>
      </figure>

      {/* PANEL 2 — Scan with phone & join instantly (unified card styling) */}
      <figure className="overflow-hidden rounded-2xl bg-pub-panel/80 ring-1 ring-cream/12">
        <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hw-bg-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A1247" />
              <stop offset="100%" stopColor="#120720" />
            </linearGradient>
          </defs>
          <rect width="240" height="150" fill="url(#hw-bg-2)" />
          <ellipse cx="120" cy="84" rx="80" ry="52" fill="#FF3B94" opacity="0.14" />
          <path d="M34 22 L36 27 L41 29 L36 31 L34 36 L32 31 L27 29 L32 27 Z" fill="#FFCA4B" />
          <path d="M204 28 L206 32 L210 34 L206 36 L204 40 L202 36 L198 34 L202 32 Z" fill="#FF85BF" />

          {/* Henrik center winking */}
          <MiniHenrik cx={96} cy={88} scale={1.1} smile="wink" />

          {/* Stylized smartphone on the right */}
          <g transform="translate(154, 24) rotate(8)">
            <rect width="58" height="102" rx="11" fill="#120720" stroke="#FFCA4B" strokeWidth="2.4" />
            <rect x="6" y="10" width="46" height="82" rx="6" fill="#2A1247" />
            <rect x="21" y="5" width="16" height="2.6" rx="1.3" fill="#FF85BF" opacity="0.6" />
            {/* Player joined badge */}
            <circle cx="29" cy="36" r="13" fill="#34D399" opacity="0.25" />
            <path d="M23 36 L27 40 L35 32" fill="none" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="12" y="56" width="34" height="7" rx="3.5" fill="#FFF8F0" opacity="0.85" />
            <rect x="12" y="68" width="34" height="14" rx="7" fill="#FF3B94" />
            <text x="29" y="78" textAnchor="middle" fill="#FFF8F0" fontSize="7" fontWeight="900" fontFamily="ui-sans-serif">
              KLAR!
            </text>
          </g>
        </svg>
        <figcaption className="flex items-start gap-2.5 border-t border-cream/8 px-3.5 py-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/10 text-xs font-extrabold text-brass-soft">
            {captions[1].num}
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold leading-snug text-cream">
              {captions[1].title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-cream-muted">
              {captions[1].sub}
            </p>
          </div>
        </figcaption>
      </figure>

      {/* PANEL 3 — Tap answers on phone while Henrik runs the show & scores */}
      <figure className="overflow-hidden rounded-2xl bg-pub-panel/80 ring-1 ring-cream/12">
        <svg viewBox="0 0 240 150" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hw-bg-3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A1247" />
              <stop offset="100%" stopColor="#120720" />
            </linearGradient>
          </defs>
          <rect width="240" height="150" fill="url(#hw-bg-3)" />

          {/* TV showing question + highlighted A + score pill */}
          <rect x="14" y="16" width="110" height="72" rx="8" fill="#0F061A" stroke="#FFCA4B" strokeWidth="2.2" />
          <rect x="20" y="22" width="98" height="60" rx="4" fill="#1F0D36" />
          <text
            x="69"
            y="44"
            textAnchor="middle"
            fill="#FFE49A"
            fontSize="18"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            +1 ★
          </text>
          <rect x="28" y="53" width="38" height="10" rx="3" fill="#34D399" />
          <text x="36" y="61" fill="#120720" fontSize="7" fontWeight="900" fontFamily="ui-sans-serif">A ✓</text>
          <rect x="72" y="53" width="38" height="10" rx="3" fill="#3B1D54" />
          <text x="80" y="61" fill="#FFE49A" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">B</text>
          <rect x="28" y="67" width="38" height="10" rx="3" fill="#3B1D54" />
          <text x="36" y="75" fill="#FFE49A" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">C</text>
          <rect x="72" y="67" width="38" height="10" rx="3" fill="#3B1D54" />
          <text x="80" y="75" fill="#FFE49A" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif">D</text>

          {/* Henrik celebrating */}
          <MiniHenrik cx={184} cy={78} scale={0.98} smile="big" lookAtTv />

          {/* Floating mini phone tapping A */}
          <g transform="translate(86, 94) rotate(-8)">
            <rect width="58" height="44" rx="8" fill="#120720" stroke="#FFCA4B" strokeWidth="2" />
            <rect x="6" y="6" width="22" height="14" rx="3" fill="#FFCA4B" />
            <text x="17" y="16" textAnchor="middle" fill="#120720" fontSize="9" fontWeight="900" fontFamily="ui-sans-serif">A</text>
            <rect x="31" y="6" width="21" height="14" rx="3" fill="#2A1247" />
            <rect x="6" y="24" width="22" height="14" rx="3" fill="#2A1247" />
            <rect x="31" y="24" width="21" height="14" rx="3" fill="#2A1247" />
          </g>

          {/* Sparkles */}
          <path d="M148 16 L150 21 L155 23 L150 25 L148 30 L146 25 L141 23 L146 21 Z" fill="#FFCA4B" />
        </svg>
        <figcaption className="flex items-start gap-2.5 border-t border-cream/8 px-3.5 py-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/10 text-xs font-extrabold text-brass-soft">
            {captions[2].num}
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold leading-snug text-cream">
              {captions[2].title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-cream-muted">
              {captions[2].sub}
            </p>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
