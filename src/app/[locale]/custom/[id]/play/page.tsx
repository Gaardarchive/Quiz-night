import { notFound } from "next/navigation";
import { CustomQuizPlayerClient } from "@/components/create/CustomQuizPlayerClient";
import { isLocale } from "@/i18n/config";

export default async function CustomQuizPlayPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();

  return <CustomQuizPlayerClient id={id} locale={locale} />;
}
