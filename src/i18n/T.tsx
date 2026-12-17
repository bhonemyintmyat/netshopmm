"use client";

import type { DictKey } from "./dictionary";
import { useLanguage } from "./LanguageProvider";

// Lets server components render a translated string without becoming client components.
export default function T({ k }: { k: DictKey }) {
  const { t } = useLanguage();
  return <>{t(k)}</>;
}
