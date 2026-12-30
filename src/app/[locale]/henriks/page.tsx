import { notFound } from "next/navigation";
import { ChooseHenrikClient } from "@/components/henriks/ChooseHenrikClient";
import { isLocale } from "@/i18n/config";

export default async function HenriksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <ChooseHenrikClient locale={locale} />;
}
