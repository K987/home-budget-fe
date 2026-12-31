import type { I18n, MessageDescriptor } from '@lingui/core';
import { vi } from 'vitest';

export const mockI18nLoad = vi.fn();
export const mockI18nActivate = vi.fn();
export const mockI18nLoadAndActivate = vi.fn<I18n['loadAndActivate']>();

vi.mock('@lingui/core', () => ({
  i18n: {
    _: vi.fn((str) => str),
    load: mockI18nLoad,
    activate: mockI18nActivate,
    loadAndActivate: mockI18nLoadAndActivate,
  },
}));

function isMessageDescriptor(obj: unknown): obj is MessageDescriptor {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof (obj as MessageDescriptor).id === 'string' &&
    typeof (obj as MessageDescriptor).message === 'string'
  );
}

function translate(msg: unknown) {
  return `i18n: ${isMessageDescriptor(msg) ? msg.message : String(msg)}`;
}

vi.mock('@lingui/react', () => ({
  useLingui: () => ({
    _: translate,
    i18n: {
      _: translate,
      date: (d: string) => `i18n: ${d}`,
      number: (n: number, format: Intl.NumberFormatOptions) => {
        if (format.style === 'currency' && format.currency) {
          return `i18n: ${n.toString()} ${format.currency}`;
        } else {
          return `i18n: ${n.toString()}`;
        }
      },
      locale: 'en',
    },
  }),
  Trans: (props: { message: string }) => props.message,
}));
