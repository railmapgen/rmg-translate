import enTranslation from './translations/en.json';
import zhHansTranslation from './translations/zh-Hans.json';
import zhHantTranslation from './translations/zh-Hant.json';
import jaTranslation from './translations/ja.json';
import koTranslation from './translations/ko.json';
import frTranslation from './translations/fr.json';
import esTranslation from './translations/es.json';
import ruTranslation from './translations/ru.json';
import type { OptionalLanguageCode, SupportedLanguageCode } from './util/types';

export const defaultTranslation: Record<SupportedLanguageCode, Record<string, never>> & {
    [l in OptionalLanguageCode]?: Record<string, never>;
} = {
    en: enTranslation as never,
    'zh-Hans': zhHansTranslation as never,
    'zh-Hant': zhHantTranslation as never,
    ja: jaTranslation as never,
    ko: koTranslation as never,
    fr: frTranslation as never,
    es: esTranslation as never,
    ru: ruTranslation as never,
};

export * from './util/types';
