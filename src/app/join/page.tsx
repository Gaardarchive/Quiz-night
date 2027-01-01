import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";
import { resolvePreferredLocale } from "@/lib/domain";

/**
 * Clean short join URL shown under QR codes:
 * - gaardarchive.dk/join  -> /da/join
 * - gaardarchive.com/join -> /en/join
 */
export default async function JoinShortRedirectPage() {
  const headerStore = await headers();
  const preferredLocale = resolvePreferredLocale(
    headerStore.get("x-forwarded-host") ?? headerStore.get("host"),
    headerStore.get("accept-language"),
    defaultLocale,
  );

  redirect(`/${preferredLocale}/join`);
}
