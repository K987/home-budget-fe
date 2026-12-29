import { i18n } from '@lingui/core';
import { detect, fromNavigator, fromStorage, fromUrl } from '@lingui/detect-locale';
import { I18nProvider } from '@lingui/react';
import { type MantineColorScheme, MantineProvider } from '@mantine/core';
import React, { useEffect } from 'react';

import { mantineTheme } from '@/theme.ts';
import '@mantine/core/styles.css';
import { defaultLocale, dynamicActivate, locales } from '@/utils/i18n.ts';

interface AppProviderProps {
  locale?: string;
  forceScheme?: MantineColorScheme;
  children: React.ReactNode;
}

const AppProvider = ({ locale, forceScheme, children }: AppProviderProps) => {
  const requestedLocale =
    locale ?? detect(fromUrl('lang'), fromStorage('lang'), fromNavigator());
  const activeLocale =
    requestedLocale && Object.hasOwn(locales, requestedLocale)
      ? requestedLocale
      : defaultLocale;

  useEffect(() => {
    dynamicActivate(activeLocale).catch((error: unknown) => {
      console.error(`Could not load the "${activeLocale}" message catalog`, error);
    });
  }, [activeLocale]);
  return (
    <I18nProvider i18n={i18n}>
      <MantineProvider
        theme={mantineTheme}
        defaultColorScheme={forceScheme || 'light'}
      >
        {children}
      </MantineProvider>
    </I18nProvider>
  );
};

export default AppProvider;
