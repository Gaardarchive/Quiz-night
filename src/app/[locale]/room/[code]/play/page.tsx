import { notFound } from "next/navigation";
import { PlayerRoomClient } from "@/components/rooms/PlayerRoomClient";
import { isLocale } from "@/i18n/config";

export default async function RoomPlayPage({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  if (!isLocale(locale)) notFound();

  return <PlayerRoomClient code={code} locale={locale} />;
}
