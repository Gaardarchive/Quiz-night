import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CookieConsentBanner } from "@/components/analytics/CookieConsentBanner";
import { HenrikProvider } from "@/components/henrik/HenrikProvider";
import { FeedbackWidget } from "@/components/layout/FeedbackWidget";
import { LocaleLangSync } from "@/components/layout/LocaleLangSync";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { QuizmasterProvider, QuizmasterStage } from "@/components/quizmaster";
import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return {
    title: dictionary.meta.siteTitle,
    description: dictionary.meta.siteDescription,
    alternates: {
      canonical:
        locale === "en"
          ? "https://gaardarchive.com/en"
          : "https://gaardarchive.dk/da",
      languages: {
        en: "https://gaardarchive.com/en",
        da: "https://gaardarchive.dk/da",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <HenrikProvider>
      <QuizmasterProvider locale={locale}>
        <LocaleLangSync locale={locale} />
        <div className="flex min-h-screen flex-col overflow-x-clip">
          <SiteHeader locale={locale} dictionary={dictionary} />

          <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-10 px-4 py-6 sm:px-8 sm:py-8 lg:flex-row lg:items-start lg:gap-14 lg:px-12 lg:py-12">
            <main className="min-w-0 flex-1">{children}</main>
            <QuizmasterStage dictionary={dictionary} />
          </div>

          <SiteFooter locale={locale} dictionary={dictionary} />
        </div>
        <CookieConsentBanner locale={locale} />
        {process.env.NODE_ENV === "development" ? (
          <FeedbackWidget locale={locale} />
        ) : null}
      </QuizmasterProvider>
    </HenrikProvider>
  );
}
