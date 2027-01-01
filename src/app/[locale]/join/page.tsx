import { notFound } from "next/navigation";
import { JoinRoomClient } from "@/components/rooms/JoinRoomClient";
import { isLocale } from "@/i18n/config";

export default async function JoinPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ code?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { code } = await searchParams;

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-6">
      <JoinRoomClient locale={locale} initialCode={code} />
    </div>
  );
}
