import { getRequestConfig } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { isLocale } from "@/lib/content";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = requested && isLocale(requested) ? requested : routing.defaultLocale;
  const messages = (await import(`@/src/locales/${locale}.json`)).default;

  return { locale, messages };
});
