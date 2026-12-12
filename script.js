
const translations = {
    en: {
        nav_about: "About",
        nav_projects: "Projects",

        hero_label: "PERSONAL PORTFOLIO",
        hero_description: "I'm learning programming and web development, exploring new technologies and building projects along the way.",

        projects_label: "WHAT I'VE BEEN BUILDING",
        projects_title: "My Projects",

        motorex_description: "A modern website concept for an automotive garage.",
        bella_description: "A beauty studio website concept with a warm and elegant design.",
        buildpro_description: "A construction and renovation company website concept.",

        live_preview: "Live Preview",
        source_code: "Source Code",

        footer_text: "Built with curiosity."
    },

    pl: {
        nav_about: "O mnie",
        nav_projects: "Projekty",

        hero_label: "PORTFOLIO OSOBISTE",
        hero_description: "Uczę się programowania i tworzenia stron internetowych, poznaję nowe technologie i rozwijam własne projekty.",

        projects_label: "NAD CZYM PRACUJĘ",
        projects_title: "Moje projekty",

        motorex_description: "Koncepcja nowoczesnej strony internetowej warsztatu samochodowego.",
        bella_description: "Koncepcja strony salonu piękności w ciepłym i eleganckim stylu.",
        buildpro_description: "Koncepcja strony firmy budowlano-remontowej.",

        live_preview: "Podgląd strony",
        source_code: "Kod źródłowy",

        footer_text: "Tworzone z ciekawością."
    },

    ua: {
        nav_about: "Про мене",
        nav_projects: "Проєкти",

        hero_label: "ОСОБИСТЕ ПОРТФОЛІО",
        hero_description: "Я вивчаю програмування та веброзробку, знайомлюся з новими технологіями й створюю власні проєкти.",

        projects_label: "НАД ЧИМ Я ПРАЦЮЮ",
        projects_title: "Мої проєкти",

        motorex_description: "Концепція сучасного сайту для автомобільної майстерні.",
        bella_description: "Концепція сайту салону краси з теплим та елегантним дизайном.",
        buildpro_description: "Концепція сайту будівельної та ремонтної компанії.",

        live_preview: "Переглянути сайт",
        source_code: "Вихідний код",

        footer_text: "Створено з цікавістю."
    },

    ru: {
        nav_about: "Обо мне",
        nav_projects: "Проекты",

        hero_label: "ЛИЧНОЕ ПОРТФОЛИО",
        hero_description: "Я изучаю программирование и веб-разработку, знакомлюсь с новыми технологиями и создаю собственные проекты.",

        projects_label: "НАД ЧЕМ Я РАБОТАЮ",
        projects_title: "Мои проекты",

        motorex_description: "Концепция современного сайта для автомобильной мастерской.",
        bella_description: "Концепция сайта салона красоты с тёплым и элегантным дизайном.",
        buildpro_description: "Концепция сайта строительной и ремонтной компании.",

        live_preview: "Открыть сайт",
        source_code: "Исходный код",

        footer_text: "Создано с любопытством."
    }
};


function changeLanguage(language) {
    const selectedTranslations = translations[language];

    if (!selectedTranslations) {
        return;
    }

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (selectedTranslations[key]) {
            element.textContent = selectedTranslations[key];
        }
    });

    document.documentElement.lang = language;

    localStorage.setItem("merzost-language", language);

    document.querySelectorAll("[data-lang]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );
    });
}


// Language buttons
document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});


// Restore saved language or detect browser language
const savedLanguage = localStorage.getItem("merzost-language");

const browserLanguage = navigator.language.slice(0, 2);

const initialLanguage = translations[savedLanguage]
    ? savedLanguage
    : translations[browserLanguage]
        ? browserLanguage
        : "en";

changeLanguage(initialLanguage);
