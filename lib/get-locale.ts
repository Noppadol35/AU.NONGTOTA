import { cookies, headers } from "next/headers";
import { LOCALE_COOKIE, resolveLocale, type Locale } from "./i18n";

/** Server only. Next 14: cookies()/headers() are synchronous. */
export function getLocale(): Locale {
  return resolveLocale(
    cookies().get(LOCALE_COOKIE)?.value,
    headers().get("accept-language"),
  );
}
