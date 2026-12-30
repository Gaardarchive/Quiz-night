import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";

export default async function RootPage() {
  const headerStore = await headers();
  const acceptLanguage = headerStore.get("accept-language")?.toLowerCase() ?? "";
  const preferredLocale = acceptLanguage.startsWith("da") || acceptLanguage.includes(",da")
    ? "da"
    : defaultLocale;

  redirect(`/${preferredLocale}`);
}
