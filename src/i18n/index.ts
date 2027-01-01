import type { LocaleCode } from './locales';
import type { SiteDictionary } from './types';
import { en } from './translations/en';
import { es } from './translations/es';
import { ja } from './translations/ja';
import { fr } from './translations/fr';
import { de } from './translations/de';
import { pt } from './translations/pt';
import { ko } from './translations/ko';
import { it } from './translations/it';
import { ru } from './translations/ru';
import { ar } from './translations/ar';

const DICTIONARIES: Record<LocaleCode, SiteDictionary> = {
  en,
  es,
  ja,
  fr,
  de,
  pt,
  ko,
  it,
  ru,
  ar,
};

export function getTranslations(locale: LocaleCode): SiteDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}
