import { type I18n, i18n, type MessageDescriptor } from '@lingui/core';
import { fromNavigator, fromUrl } from '@lingui/detect-locale';

import en from '@/assets/en.png';
import hu from '@/assets/hu.png';

export const locales = {
  en: {
    name: 'English',
    icon: en,
  },
  hu: {
    name: 'Magyar',
    icon: hu,
  },
};
export const defaultLocale = 'en';

type Locale = keyof typeof locales;
const localeKey = 'lang';

const isLocale = (locale: string): locale is Locale =>
  Object.hasOwn(locales, locale);

const resolveLocale = (candidate?: string | null): Locale | undefined => {
  if (!candidate) return;

  try {
    const { baseName, language } = new Intl.Locale(candidate);
    if (isLocale(baseName)) return baseName;
    if (isLocale(language)) return language;
  } catch {
    // An invalid tag must not mask a valid preference from another source.
  }
};

const readStoredLocale = () => {
  try {
    return localStorage.getItem(localeKey);
  } catch {
    return null;
  }
};

export const detectLocale = (explicit?: string): Locale =>
  resolveLocale(explicit) ??
  resolveLocale(fromUrl(localeKey)) ??
  resolveLocale(readStoredLocale()) ??
  resolveLocale(fromNavigator()) ??
  defaultLocale;

let latestActivation = 0;

export const dynamicActivate = async (
  locale: Locale,
  { signal, persist = false }: { signal?: AbortSignal; persist?: boolean } = {},
) => {
  const activation = ++latestActivation;
  const isCurrent = () => activation === latestActivation && !signal?.aborted;

  try {
    const { messages } = await import(`../locales/${locale}/messages.po`);
    if (!isCurrent()) return;

    i18n.loadAndActivate({ locale, messages });
    document.documentElement.lang = locale;
  } catch (error) {
    if (isCurrent()) {
      console.error(`Could not activate the "${locale}" locale`, error);
    }
    return;
  }

  if (persist) {
    try {
      localStorage.setItem(localeKey, locale);
    } catch (error) {
      console.warn(`Could not save the "${locale}" locale preference`, error);
    }
  }
};

export const selectLocale = (candidate: string) => {
  const locale = resolveLocale(candidate);
  if (locale) void dynamicActivate(locale, { persist: true });
};

export const getLabelForKey = <Key extends string>(value: Key, lables: Record<Key, MessageDescriptor>, i18n: I18n) => {
  return i18n._(lables[value]);
}