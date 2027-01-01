import { notFound } from "next/navigation";
import { TvRoomClient } from "@/components/rooms/TvRoomClient";
import { isLocale } from "@/i18n/config";

export default async function RoomTvPage({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  if (!isLocale(locale)) notFound();

  return <TvRoomClient code={code} locale={locale} />;
}
