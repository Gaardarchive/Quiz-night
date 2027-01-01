import { redirect } from "next/navigation";

/**
 * Shortest possible TV bookmark URL: redirects `/tv` straight to `/da/tv`.
 */
export default function TvShortRedirectPage() {
  redirect("/da/tv");
}
