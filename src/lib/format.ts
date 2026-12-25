import type { Locale } from "@/i18n/config";

const MONTHS: Record<Locale, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
};

/** "2027-05-03" → "May 3" / "3 мая" / "3-may" */
export function formatDay(iso: string, locale: Locale): string {
  const [, m, d] = iso.split("-").map(Number);
  const month = MONTHS[locale][m - 1];
  if (locale === "en") return `${month} ${d}`;
  return locale === "ru" ? `${d} ${month}` : `${d}-${month}`;
}

/** "2h 40m" → "2 ч 40 мин" / "2 soat 40 daqiqa" (unchanged in English) */
export function formatDuration(duration: string, locale: Locale): string {
  if (locale === "en") return duration;
  const [h, m] = locale === "ru" ? [" ч", " мин"] : [" soat", " daqiqa"];
  return duration.replace("h", h).replace("m", m);
}
