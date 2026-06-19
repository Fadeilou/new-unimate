import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const locales = ['fr', 'pt', 'en'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  fr: 'Français',
  pt: 'Português',
  en: 'English',
};

export const routing = defineRouting({
  locales,
  defaultLocale: 'fr',
  localePrefix: 'always',
});

// Locale-aware navigation helpers — use these instead of next/link & next/navigation.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
