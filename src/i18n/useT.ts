import en from './en.json';
import zh from './zh.json';

export type Locale = 'en' | 'zh';

const dict = { en, zh } as const;

export type Dict = typeof en;

export function getDict(lang: Locale): Dict {
  return dict[lang] as Dict;
}

export const locales: Locale[] = ['en', 'zh'];

export function otherLocale(lang: Locale): Locale {
  return lang === 'en' ? 'zh' : 'en';
}

export function htmlLang(lang: Locale): string {
  return lang === 'zh' ? 'zh-Hans' : 'en';
}
