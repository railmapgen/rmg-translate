// Keep SUPPORTED_LANGUAGES limited to the core required languages so catalog apps
// (rmg-palette, rmg-templates) do not enforce mandatory translations for optional UI languages.
export const SUPPORTED_LANGUAGES = ['en', 'zh-Hans', 'zh-Hant'] as const;
export const OPTIONAL_LANGUAGES = ['ja', 'ko', 'fr', 'es', 'ru'] as const;
export type SupportedLanguageCode = (typeof SUPPORTED_LANGUAGES)[number];
export type OptionalLanguageCode = (typeof OPTIONAL_LANGUAGES)[number];
export type LanguageCode =
    | SupportedLanguageCode
    | 'ar' // Arabic
    | 'az' // Azerbaijani
    | 'ca' // Catalan
    | 'da' // Danish
    | 'de' // German
    | 'el' // Greek
    | 'en' // English
    | 'es' // Spanish
    | 'fa' // Persian
    | 'fi' // Finnish
    | 'fil' // Filipino
    | 'fr' // French
    | 'ga' // Irish
    | 'gd' // Scottish Gaelic
    | 'hi' // Hindi
    | 'he' // Hebrew
    | 'hr' // Croatian
    | 'hu' // Hungarian
    | 'id' // Indonesian
    | 'it' // Italian
    | 'ja' // Japanese
    | 'kk' // Kazakh
    | 'ko' // Korean
    | 'mi' // Māori
    | 'ms' // Malay
    | 'nl' // Dutch
    | 'no' // Norwegian
    | 'pl' // Polish
    | 'pt' // Portuguese
    | 'rm' // Romansh
    | 'ro' // Romanian
    | 'ru' // Russian
    | 'sv' // Swedish
    | 'ta' // Tamil
    | 'th' // Thai
    | 'tr' // Turkish
    | 'uk' // Ukrainian
    | 'ur' // Urdu
    | 'uz' // Uzbek
    | 'vi' // Vietnamese
    | 'zh' // Chinese
    | 'zh-Hans' // ChineseSimp
    | 'zh-Hant'; // ChineseTrad

export type Translation = Partial<Record<LanguageCode, string>>;

type LanguageName<L extends LanguageCode> = Record<L, string> &
    Record<SupportedLanguageCode, string> &
    // Record<OptionalLanguageCode, string> &
    Translation;
type LanguageNameMap<T extends LanguageCode> = { [K in T]: LanguageName<K> };

export const LANGUAGE_NAMES: LanguageNameMap<LanguageCode> = {
    ar: {
        ar: 'العربية',
        en: 'Arabic',
        es: 'Árabe',
        fr: 'Arabe',
        ko: '아랍어',
        ru: 'Арабский',
        'zh-Hans': '阿拉伯语',
        'zh-Hant': '阿拉伯語',
    },
    az: {
        az: 'Azərbaycanca',
        en: 'Azerbaijani',
        es: 'Azerbaiyano',
        fr: 'Azéri',
        ko: '아제르바이잔어',
        ru: 'Азербайджанский',
        'zh-Hans': '阿塞拜疆语',
        'zh-Hant': '阿塞拜疆語',
    },
    ca: {
        ca: 'Català',
        en: 'Catalan',
        es: 'Catalán',
        fr: 'Catalan',
        ko: '카탈루냐어',
        ru: 'Каталанский',
        'zh-Hans': '加泰罗尼亚语',
        'zh-Hant': '加泰隆尼亞語',
    },
    da: {
        da: 'Dansk',
        en: 'Danish',
        es: 'Danés',
        fr: 'Danois',
        ko: '덴마크어',
        ru: 'Датский',
        'zh-Hans': '丹麦语',
        'zh-Hant': '丹麥語',
    },
    de: {
        de: 'Deutsch',
        en: 'German',
        es: 'Alemán',
        fr: 'Allemand',
        ko: '독일어',
        ru: 'Немецкий',
        'zh-Hans': '德语',
        'zh-Hant': '德語',
    },
    el: {
        el: 'Ελληνικά',
        en: 'Greek',
        es: 'Griego',
        fr: 'Grec',
        ko: '그리스어',
        ru: 'Греческий',
        'zh-Hans': '希腊语',
        'zh-Hant': '希臘語',
    },
    en: {
        en: 'English',
        es: 'Inglés',
        fr: 'Anglais',
        ja: '英語',
        ko: '영어',
        ru: 'Английский',
        'zh-Hans': '英语',
        'zh-Hant': '英語',
    },
    es: {
        en: 'Spanish',
        es: 'Español',
        fr: 'Espagnol',
        ja: 'スペイン語',
        ko: '스페인어',
        ru: 'Испанский',
        'zh-Hans': '西班牙语',
        'zh-Hant': '西班牙語',
    },
    fa: {
        en: 'Persian',
        es: 'Persa',
        fa: 'فارسی',
        fr: 'Persan',
        ko: '페르시아어',
        ru: 'Персидский',
        'zh-Hans': '波斯语',
        'zh-Hant': '波斯語',
    },
    fi: {
        en: 'Finnish',
        es: 'Finés',
        fi: 'Suomi',
        fr: 'Finnois',
        ru: 'Финский',
        'zh-Hans': '芬兰语',
        'zh-Hant': '芬蘭語',
    },
    fil: {
        en: 'Filipino',
        es: 'Filipino',
        fil: 'Wikang Filipino',
        fr: 'Filipino',
        ru: 'Филиппинский',
        'zh-Hans': '菲律宾语',
        'zh-Hant': '菲律賓語',
    },
    fr: {
        en: 'French',
        es: 'Francés',
        fr: 'Français',
        ja: 'フランス語',
        ko: '프랑스어',
        ru: 'Французский',
        'zh-Hans': '法语',
        'zh-Hant': '法語',
    },
    ga: {
        en: 'Irish',
        es: 'Irlandés',
        fr: 'Irlandais',
        ga: 'Gaeilge',
        ko: '아일랜드어',
        ru: 'Ирландский',
        'zh-Hans': '爱尔兰语',
        'zh-Hant': '愛爾蘭語',
    },
    gd: {
        en: 'Scottish Gaelic',
        es: 'Gaélico escocés',
        fr: 'Gaélique écossais',
        gd: 'Gàidhlig',
        ko: '스코틀랜드 게일어',
        ru: 'Шотландский гэльский',
        'zh-Hans': '苏格兰盖尔语',
        'zh-Hant': '蘇格蘭蓋爾語',
    },
    he: {
        en: 'Hebrew',
        es: 'Hebreo',
        fr: 'Hébreu',
        he: 'עִבְרִית',
        ru: 'Иврит',
        'zh-Hans': '希伯来语',
        'zh-Hant': '希伯來語',
    },
    hi: {
        en: 'Hindi',
        es: 'Hindi',
        fr: 'Hindi',
        hi: 'हिन्दी',
        ko: '힌디어',
        ru: 'Хинди',
        'zh-Hans': '印地语',
        'zh-Hant': '印地語',
    },
    hr: {
        en: 'Croatian',
        es: 'Croata',
        fr: 'Croate',
        hr: 'Hrvatski',
        ru: 'Хорватский',
        'zh-Hans': '克罗地亚语',
        'zh-Hant': '克羅地亞語',
    },
    hu: {
        en: 'Hungarian',
        es: 'Húngaro',
        fr: 'Hongrois',
        hu: 'Magyar',
        ko: '헝가리어',
        ru: 'Венгерский',
        'zh-Hans': '匈牙利语',
        'zh-Hant': '匈牙利語',
    },
    id: {
        en: 'Indoesian',
        es: 'Indonesio',
        fr: 'Indonésien',
        id: 'Bahasa Indonesia',
        ko: '인도네시아어',
        ru: 'Индонезийский',
        'zh-Hans': '印尼语',
        'zh-Hant': '印尼語',
    },
    it: {
        en: 'Italian',
        es: 'Italiano',
        fr: 'Italien',
        it: 'Italiano',
        ko: '이탈리아어',
        ru: 'Итальянский',
        'zh-Hans': '意大利语',
        'zh-Hant': '意大利語',
    },
    ja: {
        en: 'Japanese',
        es: 'Japonés',
        fr: 'Japonais',
        ja: '日本語',
        ko: '일본어',
        ru: 'Японский',
        'zh-Hans': '日语',
        'zh-Hant': '日語',
    },
    kk: {
        en: 'Kazakh',
        es: 'Kazajo',
        fr: 'Kazakh',
        kk: 'Қазақша',
        ko: '카자흐어',
        ru: 'Казахский',
        'zh-Hans': '哈萨克语',
        'zh-Hant': '哈薩克語',
    },
    ko: {
        en: 'Korean',
        es: 'Coreano',
        fr: 'Coréen',
        ja: '韓国語',
        ko: '한국어',
        ru: 'Корейский',
        'zh-Hans': '韩语',
        'zh-Hant': '韓語',
    },
    mi: {
        en: 'Māori',
        es: 'Maorí',
        fr: 'Maori',
        mi: 'Māori',
        ru: 'Маори',
        'zh-Hans': '毛利语',
        'zh-Hant': '毛利語',
    },
    ms: {
        en: 'Malay',
        es: 'Malayo',
        fr: 'Malais',
        ko: '말레이어',
        ms: 'Bahasa Melayu',
        ru: 'Малайский',
        'zh-Hans': '马来语',
        'zh-Hant': '馬來語',
    },
    nl: {
        en: 'Dutch',
        es: 'Neerlandés',
        fr: 'Néerlandais',
        nl: 'Nederlands',
        ru: 'Нидерландский',
        'zh-Hans': '荷兰语',
        'zh-Hant': '荷蘭語',
    },
    no: {
        en: 'Norwegian',
        es: 'Noruego',
        fr: 'Norvégien',
        ko: '노르웨이어',
        no: 'Norsk',
        ru: 'Норвежский',
        'zh-Hans': '挪威语',
        'zh-Hant': '挪威語',
    },
    pl: {
        en: 'Polish',
        es: 'Polaco',
        fr: 'Polonais',
        ko: '폴란드어',
        pl: 'Polski',
        ru: 'Польский',
        'zh-Hans': '波兰语',
        'zh-Hant': '波蘭語',
    },
    pt: {
        en: 'Portuguese',
        es: 'Portugués',
        fr: 'Portugais',
        ko: '포르투갈어',
        pt: 'Português',
        ru: 'Португальский',
        'zh-Hans': '葡萄牙语',
        'zh-Hant': '葡萄牙語',
    },
    rm: {
        en: 'Romansh',
        es: 'Romanche',
        fr: 'Romanche',
        rm: 'Rumantsch',
        ru: 'Ретороманский',
        'zh-Hans': '罗曼什语',
        'zh-Hant': '羅曼什語',
    },
    ro: {
        en: 'Romanian',
        es: 'Rumano',
        fr: 'Roumain',
        ko: '루마니아어',
        ro: 'Română',
        ru: 'Румынский',
        'zh-Hans': '罗马尼亚语',
        'zh-Hant': '羅馬尼亞語',
    },
    ru: {
        en: 'Russian',
        es: 'Ruso',
        fr: 'Russe',
        ja: 'ロシア語',
        ko: '러시아어',
        ru: 'Русский',
        'zh-Hans': '俄语',
        'zh-Hant': '俄語',
    },
    sv: {
        en: 'Swedish',
        es: 'Sueco',
        fr: 'Suédois',
        ko: '스웨덴어',
        ru: 'Шведский',
        sv: 'Svenska',
        'zh-Hans': '瑞典语',
        'zh-Hant': '瑞典語',
    },
    ta: {
        en: 'Tamil',
        es: 'Tamil',
        fr: 'Tamoul',
        ru: 'Тамильский',
        ta: 'தமிழ்',
        'zh-Hans': '泰米尔语',
        'zh-Hant': '泰米爾語',
    },
    th: {
        en: 'Thai',
        es: 'Tailandés',
        fr: 'Thaï',
        ko: '태국어',
        ru: 'Тайский',
        th: 'ภาษาไทย',
        'zh-Hans': '泰语',
        'zh-Hant': '泰語',
    },
    tr: {
        en: 'Turkish',
        es: 'Turco',
        fr: 'Turc',
        ko: '튀르키예어',
        ru: 'Турецкий',
        tr: 'Türkçe',
        'zh-Hans': '土耳其语',
        'zh-Hant': '土耳其語',
    },
    uk: {
        en: 'Ukrainian',
        es: 'Ucraniano',
        fr: 'Ukrainien',
        ko: '우크라이나어',
        ru: 'Украинский',
        uk: 'Українська',
        'zh-Hans': '乌克兰语',
        'zh-Hant': '烏克蘭語',
    },
    ur: {
        en: 'Urdo',
        es: 'Urdu',
        fr: 'Ourdou',
        ko: '우르두어',
        ru: 'Урду',
        ur: 'اردو',
        'zh-Hans': '乌尔都语',
        'zh-Hant': '烏爾都語',
    },
    uz: {
        en: 'Uzbek',
        es: 'Uzbeko',
        fr: 'Ouzbek',
        ko: '우즈베크어',
        ru: 'Узбекский',
        uz: 'Oʻzbekcha',
        'zh-Hans': '乌兹别克语',
        'zh-Hant': '烏茲別克語',
    },
    vi: {
        en: 'Vietnamese',
        es: 'Vietnamita',
        fr: 'Vietnamien',
        ko: '베트남어',
        ru: 'Вьетнамский',
        vi: 'Tiếng Việt',
        'zh-Hans': '越南语',
        'zh-Hant': '越南語',
    },
    zh: {
        en: 'Chinese',
        es: 'Chino',
        fr: 'Chinois',
        ja: '中国語',
        ko: '중국어',
        ru: 'Китайский',
        zh: '中文',
        'zh-Hans': '中文',
        'zh-Hant': '中文',
    },
    'zh-Hans': {
        en: 'Simplified Chinese',
        es: 'Chino simplificado',
        fr: 'Chinois simplifié',
        ja: '中国語（簡体字）',
        ko: '중국어 간체자',
        ru: 'Китайский (упрощённый)',
        'zh-Hans': '简体中文',
        'zh-Hant': '簡體中文',
    },
    'zh-Hant': {
        en: 'Traditional Chinese',
        es: 'Chino tradicional',
        fr: 'Chinois traditionnel',
        ja: '中国語（繁体字）',
        ko: '중국어 정체자',
        ru: 'Китайский (традиционный)',
        'zh-Hans': '繁体中文',
        'zh-Hant': '繁體中文',
    },
};
