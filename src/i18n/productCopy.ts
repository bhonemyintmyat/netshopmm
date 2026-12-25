import type { DictKey } from "./dictionary";

export type ProductCopyKeys = {
  shortDescription: DictKey;
  warranty: DictKey;
  delivery: DictKey;
};

// Maps each product's data fields to the matching keys in the i18n dictionary.
export const productCopyKeys: Record<string, ProductCopyKeys> = {
  "vpn-singapore": { shortDescription: "k30", warranty: "k32", delivery: "k33" },
  "muse-ai-token": { shortDescription: "k35", warranty: "k37", delivery: "k38" },
  "chatgpt-plus": { shortDescription: "k187", warranty: "k37", delivery: "k33" },
  "zoom-premium": { shortDescription: "k188", warranty: "k189", delivery: "k190" },
  "canva-pro": { shortDescription: "k40", warranty: "k46", delivery: "k39" },
  "spotify-premium": { shortDescription: "k41", warranty: "k46", delivery: "k39" },
  "youtube-premium": { shortDescription: "k42", warranty: "k46", delivery: "k39" },
  "telegram-premium": { shortDescription: "k43", warranty: "k46", delivery: "k39" },
  "capcut-pro": { shortDescription: "k44", warranty: "k46", delivery: "k39" },
  "duolingo-super": { shortDescription: "k45", warranty: "k46", delivery: "k39" },
};

// Package labels, durations and badges live in products.ts in English; these map them for translation.
export const packageCopyKeys: Record<string, { label: DictKey; duration: DictKey }> = {
  "1 Month": { label: "k115", duration: "k118" },
  "3 Months": { label: "k116", duration: "k119" },
  "6 Months": { label: "k117", duration: "k120" },
  "1B Token": { label: "k122", duration: "k121" },
  "4B Token": { label: "k123", duration: "k121" },
  "28 Days": { label: "k191", duration: "k191" },
  "Own Mail - 1 Month": { label: "k192", duration: "k118" },
  "Shared Account - 1 Month": { label: "k193", duration: "k118" },
};

export const packageNoteKeys: Record<string, DictKey> = {
  Popular: "k113",
  "Best value": "k114",
};
