import {type I18n, i18n, type MessageDescriptor} from '@lingui/core';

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

/**
 * We do a dynamic import of just the catalog that we need
 * @param locale any locale string
 */
export const dynamicActivate = async (locale: string) => {
  const { messages } = await import(
    /* @vite-ignore */
    `../locales/${locale}/messages.po`
  );
  i18n.load(locale, messages);
  i18n.activate(locale);
}

export const getLabelForKey = <Key extends string>(value: Key, lables: Record<Key, MessageDescriptor>, i18n: I18n) => {
  return i18n._(lables[value]);
}