import {
  afterEach,
  beforeEach,
  describe,
  expect,
  mockI18nLoadAndActivate,
  mockMantineToggleColorScheme,
  render,
  test,
  userEvent,
  vi,
} from '@test-utils/setup.ts';

const { default: ShellHeader } = await import('@/components/layouts/shell-header.tsx');
const { detectLocale, dynamicActivate, locales } = await import('@/utils/i18n.ts');

test('renders logo', async () => {
  const { getByText } = await render(<ShellHeader />);
  await expect.element(getByText('Logo')).toBeInTheDocument();
});

test('renders language selector menu with all locales', async () => {
  const { getByLabelText } = await render(<ShellHeader />);

  const languageSelector = getByLabelText('select language');

  await expect.element(languageSelector).toBeInTheDocument();

  await userEvent.click(languageSelector);
  for (const lang of Object.values(locales).map((locale) => locale.name)) {
    await expect.element(getByLabelText(lang)).toBeInTheDocument();
  }
});

test('renders theme switch and toggles color scheme', async () => {
  const { getByLabelText, rerender } = await render(<ShellHeader />);
  const langSwitch = getByLabelText('toggle color scheme');
  await expect.element(langSwitch).toBeVisible();
  await expect.element(langSwitch).not.toBeChecked();

  await userEvent.click(langSwitch);
  await vi.waitFor(() => expect(mockMantineToggleColorScheme));

  await rerender(<ShellHeader />);
  await expect.element(langSwitch).toBeVisible();
  await expect.element(langSwitch).toBeChecked();
});

describe('locale selection', () => {
  let originalUrl: string;
  let originalLang: string;
  let originalPreference: string | null;

  const setUrlLocale = (locale: string | null) => {
    const url = new URL(location.href);
    if (locale === null) url.searchParams.delete('lang');
    else url.searchParams.set('lang', locale);
    history.replaceState(history.state, '', url);
  };

  beforeEach(() => {
    mockI18nLoadAndActivate.mockClear();
    originalUrl = location.href;
    originalLang = document.documentElement.lang;
    originalPreference = localStorage.getItem('lang');
    setUrlLocale(null);
    localStorage.removeItem('lang');
  });

  afterEach(() => {
    history.replaceState(history.state, '', originalUrl);
    document.documentElement.lang = originalLang;
    if (originalPreference === null) localStorage.removeItem('lang');
    else localStorage.setItem('lang', originalPreference);
    vi.restoreAllMocks();
  });

  test('activates the Hungarian catalog for a regional browser locale', async () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('hu-HU');
    setUrlLocale('unsupported');

    await dynamicActivate(detectLocale());

    const activation = mockI18nLoadAndActivate.mock.lastCall?.[0];
    expect(activation?.locale).toBe('hu');
    expect(Object.values(activation?.messages ?? {})).toContainEqual(['Nyelv kiválasztása']);
    expect(document.documentElement.lang).toBe('hu');
    expect(localStorage.getItem('lang')).toBeNull();
  });

  test('persists the selected locale for the next locale detection', async () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US');
    const header = await render(<ShellHeader />);

    await userEvent.click(header.getByRole('button', { name: 'select language' }));
    await userEvent.click(header.getByRole('menuitem', { name: 'Magyar' }));

    await expect.poll(() => localStorage.getItem('lang')).toBe('hu');
    expect(mockI18nLoadAndActivate.mock.lastCall?.[0]?.locale).toBe('hu');
    expect(document.documentElement.lang).toBe('hu');
    expect(detectLocale()).toBe('hu');
  });

  test('prefers the explicit override and then the URL without replacing storage', async () => {
    setUrlLocale('hu-HU');
    localStorage.setItem('lang', 'en');

    expect(detectLocale('en-GB')).toBe('en');
    expect(detectLocale()).toBe('hu');
    await dynamicActivate(detectLocale());
    expect(localStorage.getItem('lang')).toBe('en');
  });

  test('neither activates nor saves a superseded selection', async () => {
    await Promise.all([
      dynamicActivate('hu', { persist: true }),
      dynamicActivate('en'),
    ]);

    expect(mockI18nLoadAndActivate).toHaveBeenCalledTimes(1);
    expect(mockI18nLoadAndActivate.mock.lastCall?.[0]?.locale).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('lang')).toBeNull();
  });
});
