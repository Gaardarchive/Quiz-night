import { notFound } from "next/navigation";
import { CreateQuizClient } from "@/components/create/CreateQuizClient";
import { isLocale } from "@/i18n/config";

export default async function CreateQuizPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <CreateQuizClient locale={locale} />;
}
