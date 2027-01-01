import { notFound } from "next/navigation";
import { HostRoomClient } from "@/components/rooms/HostRoomClient";
import { isLocale } from "@/i18n/config";

export default async function RoomHostPage({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  if (!isLocale(locale)) notFound();

  return <HostRoomClient code={code} locale={locale} />;
}
