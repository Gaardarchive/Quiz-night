"use client";

import { useEffect } from "react";
import type { Locale } from "@/types/quizmaster";

/** Keeps `<html lang="...">` synchronized with the active route locale. */
export function LocaleLangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
