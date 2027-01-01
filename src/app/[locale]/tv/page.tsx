import { notFound } from "next/navigation";
import { TvPairingClient } from "@/components/tv/TvPairingClient";
import { isLocale } from "@/i18n/config";

export default async function TvPairingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <TvPairingClient locale={locale} />;
}
