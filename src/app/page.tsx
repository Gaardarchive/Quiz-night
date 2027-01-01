import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";
import { resolvePreferredLocale } from "@/lib/domain";

export default async function RootPage() {
  const headerStore = await headers();
  const preferredLocale = resolvePreferredLocale(
    headerStore.get("x-forwarded-host") ?? headerStore.get("host"),
    headerStore.get("accept-language"),
    defaultLocale,
  );

  redirect(`/${preferredLocale}`);
}
