export const locales = ["th", "en"] as const;
export type Locale = (typeof locales)[number];
export const LOCALE_COOKIE = "locale";

function isLocale(v: string | null | undefined): v is Locale {
  return v === "th" || v === "en";
}

/**
 * Cookie ('th' | 'en') wins. Otherwise parse Accept-Language by q-weight and
 * pick the first tag whose primary subtag is th or en. Nothing matched -> 'en'.
 */
export function resolveLocale(
  cookieValue?: string | null,
  acceptLanguage?: string | null,
): Locale {
  if (isLocale(cookieValue)) return cookieValue;
  if (!acceptLanguage) return "en";

  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      let q = 1;
      for (const p of params) {
        const m = p.trim().match(/^q=([0-9.]+)$/i);
        if (m) q = Number.parseFloat(m[1]);
      }
      return { tag: tag.trim().toLowerCase(), q: Number.isNaN(q) ? 0 : q, index };
    })
    .filter((x) => x.tag && x.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of ranked) {
    const primary = tag.split("-")[0];
    if (primary === "th") return "th";
    if (primary === "en") return "en";
  }
  return "en";
}
