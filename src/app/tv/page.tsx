import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";
import { resolvePreferredLocale } from "@/lib/domain";

/**
 * Shortest possible TV bookmark URL:
 * - gaardarchive.dk/tv  -> /da/tv
 * - gaardarchive.com/tv -> /en/tv
 */
export default async function TvShortRedirectPage() {
  const headerStore = await headers();
  const preferredLocale = resolvePreferredLocale(
    headerStore.get("x-forwarded-host") ?? headerStore.get("host"),
    headerStore.get("accept-language"),
    defaultLocale,
  );

  redirect(`/${preferredLocale}/tv`);
}
