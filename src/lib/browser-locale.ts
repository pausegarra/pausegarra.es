import { isLocale, type Locale } from "./i18n";

export function getPathWithoutLocale(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length > 0 && isLocale(parts[0])) {
    parts.shift();
  }

  return `/${parts.join("/")}/`.replace(/\/+/g, "/") || "/";
}

export function getLocalizedPath(locale: Locale, pathname: string): string {
  const pathWithoutLocale = getPathWithoutLocale(pathname);
  return pathWithoutLocale === "/" ? `/${locale}/` : `/${locale}${pathWithoutLocale}`;
}
