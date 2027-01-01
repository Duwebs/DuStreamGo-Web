export type LocaleCode = 'en' | 'es' | 'ja' | 'fr' | 'de' | 'pt' | 'ko' | 'it' | 'ru' | 'ar';

export interface LocaleMeta {
  code: LocaleCode;
  label: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_LIST: LocaleMeta[] = [
  { code: 'en', label: 'English', ogLocale: 'en_US', dir: 'ltr' },
  { code: 'es', label: 'Español', ogLocale: 'es_ES', dir: 'ltr' },
  { code: 'ja', label: '日本語', ogLocale: 'ja_JP', dir: 'ltr' },
  { code: 'fr', label: 'Français', ogLocale: 'fr_FR', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', ogLocale: 'de_DE', dir: 'ltr' },
  { code: 'pt', label: 'Português', ogLocale: 'pt_BR', dir: 'ltr' },
  { code: 'ko', label: '한국어', ogLocale: 'ko_KR', dir: 'ltr' },
  { code: 'it', label: 'Italiano', ogLocale: 'it_IT', dir: 'ltr' },
  { code: 'ru', label: 'Русский', ogLocale: 'ru_RU', dir: 'ltr' },
  { code: 'ar', label: 'العربية', ogLocale: 'ar_SA', dir: 'rtl' },
];

export const NON_DEFAULT_LOCALES: LocaleCode[] = LOCALE_LIST
  .filter((l) => l.code !== 'en')
  .map((l) => l.code);

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALE_LIST.find((l) => l.code === code) ?? LOCALE_LIST[0];
}
