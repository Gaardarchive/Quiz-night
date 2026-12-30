import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold tracking-[0.2em] text-magenta-soft uppercase">
        404
      </p>
      <h1 className="mt-3 font-display text-5xl font-semibold text-cream">
        Wrong stage door.
      </h1>
      <p className="mt-3 text-base text-cream-muted">
        Your Henrik is waiting back on the main stage.
      </p>
      <Link
        href="/en"
        className="mt-8 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-7 py-3.5 text-sm font-bold text-pub-bg transition hover:brightness-105"
      >
        Back to Quiz Night
      </Link>
    </main>
  );
}