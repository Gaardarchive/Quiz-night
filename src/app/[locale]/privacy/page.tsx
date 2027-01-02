import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { isLocale } from "@/i18n/config";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const isDa = locale === "da";

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-4">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-brass/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brass-soft ring-1 ring-brass/30">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isDa ? "Privatliv & cookies" : "Privacy & Cookies"}</span>
        </div>
        <h1 className="font-display text-4xl font-semibold text-cream sm:text-5xl">
          {isDa ? "Privatliv & cookies" : "Privacy & Cookies"}
        </h1>
        <p className="text-sm text-cream-muted">
          {isDa
            ? "Sidst opdateret: januar 2027 · gældende for gaardarchive.dk og gaardarchive.com"
            : "Last updated: January 2027 · applies to gaardarchive.dk and gaardarchive.com"}
        </p>
      </header>

      <section className="space-y-6 rounded-[2rem] bg-pub-panel/85 p-6 text-sm leading-relaxed text-cream/90 ring-1 ring-cream/12 sm:p-8 sm:text-base">
        <div>
          <h2 className="font-display text-xl font-semibold text-cream">
            {isDa ? "1. Nødvendig lagring (localStorage)" : "1. Essential storage (localStorage)"}
          </h2>
          <p className="mt-1.5 text-cream-muted">
            {isDa
              ? "Vi gemmer kun små tekniske oplysninger i din browser for at siden virker — fx valgt vært, dit midlertidige spillernavn i live-rum, dine lokalt forseglede AI-quizzer og dit cookie-valg."
              : "We only store small technical items in your browser so the site works — such as your selected host, temporary player name in live rooms, locally sealed AI quizzes, and your cookie preference."}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-cream">
            {isDa ? "2. Live-spil (Supabase)" : "2. Live game rooms (Supabase)"}
          </h2>
          <p className="mt-1.5 text-cream-muted">
            {isDa
              ? "Når du starter eller deltager i et live-rum med QR-kode, gemmes rumkoden, det valgte spillernavn, svar og point midlertidigt i Supabase, så TV og telefoner kan synkronisere i realtid. Der kræves ingen login eller e-mail."
              : "When you host or join a live QR room, the room code, chosen display name, answers, and scores are stored temporarily in Supabase so the TV and phones stay in sync. No login or email is required."}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-cream">
            {isDa ? "3. AI-quizzer (Google Gemini)" : "3. AI quizzes (Google Gemini)"}
          </h2>
          <p className="mt-1.5 text-cream-muted">
            {isDa
              ? "Når du opretter en blind AI-quiz, sendes selve emnet, antal spørgsmål, sværhedsgrad og sprog til Google Gemini for at generere spørgsmålene. Skriv ikke følsomme personoplysninger i emnefeltet."
              : "When you create a blind AI quiz, only the topic, question count, difficulty, and language are sent to Google Gemini to generate the questions. Please do not enter sensitive personal data in the topic field."}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-cream">
            {isDa ? "4. Statistik & reklamer" : "4. Analytics & ads"}
          </h2>
          <p className="mt-1.5 text-cream-muted">
            {isDa
              ? "Vi bruger cookie-fri, anonym besøgsstatistik via Vercel Web Analytics. Valgfri Google Analytics 4 (GA4) og eventuelle sponsor-/annoncepauser indlæses kun, hvis du klikker 'Acceptér alle' i cookie-banneret. Du kan altid ændre dit valg via 'Cookie-indstillinger' i bunden af siden."
              : "We use cookie-free, anonymous traffic statistics via Vercel Web Analytics. Optional Google Analytics 4 (GA4) and future sponsor/ad breaks only load if you click 'Accept all' in the cookie banner. You can change your choice anytime via 'Cookie settings' in the footer."}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-cream">
            {isDa ? "5. Kontakt" : "5. Contact"}
          </h2>
          <p className="mt-1.5 text-cream-muted">
            {isDa
              ? "Har du spørgsmål til data eller privatliv, kan du kontakte os på lb@gaardarchive.dk."
              : "Questions about data or privacy? Contact us at lb@gaardarchive.dk."}
          </p>
        </div>
      </section>

      <div>
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-cream/18"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{isDa ? "Tilbage til forsiden" : "Back to home"}</span>
        </Link>
      </div>
    </div>
  );
}
