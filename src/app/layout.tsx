import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quiz Night",
  description:
    "A TV-ready digital pub quiz platform in Danish and English.",
};

const THEME_BOOT_SCRIPT = `
(function () {
  try {
    var allowed = ["party"];
    var saved = window.localStorage.getItem("quiz-night:henrik-id");
    var id = allowed.indexOf(saved) !== -1 ? saved : "party";
    document.documentElement.dataset.henrik = id;
  } catch (e) {
    document.documentElement.dataset.henrik = "party";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-henrik="party"
      className={`${plusJakarta.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased text-cream">
        {children}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
