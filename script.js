const translations = {
    tr: {
        pageTitle: 'Birim Çevirici ve Hesaplama Araçları',
        title: 'Birim Çevirici',
        lessThanSecond: '1 saniyeden az',
        day: 'gün',
        hour: 'sa',
        minute: 'dk',
        second: 'sn',
        darkModeOn: 'Koyu temaya geç',
        darkModeOff: 'Açık temaya geç',
        settingsLabel: 'Uygulama ayarları',
        languageLabel: 'Dil seçimi',
        developerPrefix: 'Geliştirici',
        developerSuffix: 'tarafından'
    },
    en: {
        pageTitle: 'Unit Converter and Calculators',
        title: 'Unit Converter',
        lessThanSecond: 'Less than 1 second',
        day: 'day',
        hour: 'hr',
        minute: 'min',
        second: 'sec',
        darkModeOn: 'Switch to dark theme',
        darkModeOff: 'Switch to light theme',
        settingsLabel: 'Application settings',
        languageLabel: 'Language selection',
        developerPrefix: 'Developed by',
        developerSuffix: ''
    }
};

let currentLanguage = localStorage.getItem('language') === 'en' ? 'en' : 'tr';
let languageAnimations = [];

document.addEventListener('DOMContentLoaded', () => {
    setupLanguageButtons();
    setupThemeToggle();
    applyLanguage(currentLanguage);
});

function setupLanguageButtons() {
    document.querySelectorAll('[data-language]').forEach(button => {
        button.addEventListener('click', () => {
            setLanguage(button.dataset.language);
        });
    });
}

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const storedTheme = localStorage.getItem('theme');
    const initialTheme = storedTheme || 'light';

    applyTheme(initialTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
    });
}

function applyTheme(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const isDark = theme === 'dark';

    document.body.classList.toggle('dark-mode', isDark);
    themeToggle.setAttribute('aria-label', translations[currentLanguage][isDark ? 'darkModeOff' : 'darkModeOn']);
    themeToggle.setAttribute('aria-pressed', String(isDark));
}

function setLanguage(language) {
    if (currentLanguage === language) return;
    languageAnimations.forEach(animation => animation.cancel());
    languageAnimations = [];
    currentLanguage = language;
    localStorage.setItem('language', language);
    applyLanguage(language);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    languageAnimations = ['workspace', 'toolDirectory']
        .map(id => document.getElementById(id))
        .filter(element => element.getClientRects().length && typeof element.animate === 'function')
        .map(element => element.animate(
            [{ opacity: 0.55, translate: '0 4px' }, { opacity: 1, translate: '0 0' }],
            { duration: 190, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' }
        ));
}

function applyLanguage(language) {
    const dictionary = translations[language];

    document.documentElement.lang = language;
    document.title = dictionary.pageTitle;
    document.querySelector('.settings-bar').setAttribute('aria-label', dictionary.settingsLabel);
    const languageSwitch = document.querySelector('.language-switch');
    languageSwitch.setAttribute('aria-label', dictionary.languageLabel);
    languageSwitch.dataset.activeLanguage = language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const translation = dictionary[element.dataset.i18n];
        if (translation !== undefined) element.textContent = translation;
    });

    languageSwitch.querySelectorAll('[data-language]').forEach(button => {
        const isActive = button.dataset.language === language;
        button.setAttribute('aria-pressed', String(isActive));
    });

    applyTheme(document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    document.dispatchEvent(new CustomEvent('tool-language-change', { detail: language }));
}

function formatTime(seconds) {
    const dictionary = translations[currentLanguage];

    if (seconds < 1) return dictionary.lessThanSecond;
    seconds = Math.round(seconds);

    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    let result = [];
    if (d > 0) result.push(`${d} ${dictionary.day}`);
    if (h > 0) result.push(`${h} ${dictionary.hour}`);
    if (m > 0) result.push(`${m} ${dictionary.minute}`);
    if (s > 0 || result.length === 0) result.push(`${s} ${dictionary.second}`);

    return result.slice(0, 2).join(' ');
}
