const COPY = {
  uz: {
    demo: "Demo",
    chooseLanguage: "Tilni tanlash",
    eyebrow: "Ta’lim va kitoblar",
    title: "Xush kelibsiz!",
    subtitle: "O‘qish va maktab uchun kerakli bo‘limlar bir joyda.",
    workspace: "Asosiy bo‘limlar",
    mainNavigation: "Asosiy navigatsiya",
    localDemo: "Bu ilova namoyish uchun. Ma’lumotlar faqat shu qurilmada.",
    footer: "Kitobxon · Mini ilova",
    localState: "Mahalliy demo",
    sectionLabel: "Bo‘lim",
    sections: {
      library: {
        title: "Kutubxona",
        description: "O‘qish uchun tavsiya etilgan kitoblar to‘plami.",
        cards: [
          ["Algebra asoslari", "Mashqlar va misollar bilan matematika qo‘llanmasi.", "Matematika"],
          ["Jahon geografiyasi", "Mamlakatlar, tabiat va xaritalar haqida.", "Geografiya"],
          ["Qiziqarli hikoyalar", "Mustaqil o‘qish uchun qisqa hikoyalar.", "Adabiyot"],
        ],
      },
      school: {
        title: "Maktab",
        description: "Maktab bo‘limini o‘quvchi yoki o‘qituvchi sifatida ko‘ring.",
        student: "O‘quvchi",
        teacher: "O‘qituvchi",
        studentTitle: "O‘quvchi maydoni",
        teacherTitle: "O‘qituvchi maydoni",
        studentDescription: "Darslar, o‘qish rejasi va foydali materiallar.",
        teacherDescription: "Dars tayyorlash va o‘quv materiallari.",
        studentCards: [["O‘qish rejam", "Shaxsiy reja demo ko‘rinishida."], ["Vazifalar", "Yaqin vazifalar shu yerda ko‘rinadi."]],
        teacherCards: [["Dars materiallari", "Dars uchun resurslar demo ko‘rinishida."], ["Sinf rejasi", "Sinf rejalari shu yerda ko‘rinadi."]],
      },
      book_search: {
        title: "Kitob qidirish",
        description: "Mahalliy demo katalogidan kitob nomi yoki muallif bo‘yicha qidiring.",
        searchPlaceholder: "Kitob nomi yoki muallif",
        searchButton: "Qidirish",
        searchEmpty: "Qidirish uchun so‘rov kiriting.",
        noResults: "Mos kitob topilmadi.",
        resultsFor: "Natijalar:",
      },
      news: {
        title: "Yangiliklar",
        description: "Ta’lim va kitobxonlik bo‘yicha so‘nggi e’lonlar.",
        cards: [
          ["Yangi kitoblar", "Demo kutubxona to‘plami yangilandi.", "Bugun"],
          ["O‘qish haftaligi", "Mutolaa haftaligi uchun tayyorgarlik boshlandi.", "Shu hafta"],
        ],
      },
      admin: {
        title: "Admin panel",
        description: "Boshqaruv ko‘rinishining namunasi.",
        noticeTitle: "Demo ko‘rinish — ruxsat tekshirilmaydi",
        notice: "Bu statik sahifa foydalanuvchi shaxsini tasdiqlamaydi. Haqiqiy admin huquqlari server tomonda tekshirilishi shart.",
        cards: [["Foydalanuvchilar", "Namoyish uchun umumiy ko‘rsatkich."], ["Kontent", "Bo‘limlarni boshqarish demo holatida."]],
      },
      support: {
        title: "Qo‘llab-quvvatlash",
        description: "Yordam olish bo‘yicha ma’lumot.",
        cards: [["Yordam markazi", "Savollar va javoblar bo‘limi demo holatida."], ["Aloqa", "Haqiqiy murojaat yuborish server integratsiyasini talab qiladi."]],
      },
    },
  },
  ru: {
    demo: "Демо",
    chooseLanguage: "Выбор языка",
    eyebrow: "Образование и книги",
    title: "Добро пожаловать!",
    subtitle: "Всё необходимое для учёбы и чтения в одном месте.",
    workspace: "Основные разделы",
    mainNavigation: "Основная навигация",
    localDemo: "Демонстрационное приложение. Данные хранятся только на устройстве.",
    footer: "Китобхон · Мини-приложение",
    localState: "Локальное демо",
    sectionLabel: "Раздел",
    sections: {
      library: {
        title: "Библиотека",
        description: "Подборка книг, рекомендованных для чтения.",
        cards: [
          ["Основы алгебры", "Пособие по математике с упражнениями и примерами.", "Математика"],
          ["Всемирная география", "О странах, природе и картах.", "География"],
          ["Интересные рассказы", "Короткие рассказы для самостоятельного чтения.", "Литература"],
        ],
      },
      school: {
        title: "Школа",
        description: "Просматривайте школьный раздел как ученик или учитель.",
        student: "Ученик",
        teacher: "Учитель",
        studentTitle: "Раздел ученика",
        teacherTitle: "Раздел учителя",
        studentDescription: "Уроки, план чтения и полезные материалы.",
        teacherDescription: "Подготовка уроков и учебные материалы.",
        studentCards: [["Мой план чтения", "Личный план в демонстрационном режиме."], ["Задания", "Здесь будут отображаться ближайшие задания."]],
        teacherCards: [["Материалы уроков", "Ресурсы для урока в демо-режиме."], ["План класса", "Здесь будут отображаться планы класса."]],
      },
      book_search: {
        title: "Поиск книг",
        description: "Ищите книги по названию или автору в локальном демо-каталоге.",
        searchPlaceholder: "Название книги или автор",
        searchButton: "Найти",
        searchEmpty: "Введите запрос для поиска.",
        noResults: "Подходящих книг не найдено.",
        resultsFor: "Результаты:",
      },
      news: {
        title: "Новости",
        description: "Последние объявления об образовании и чтении.",
        cards: [
          ["Новые книги", "Демонстрационная подборка библиотеки обновлена.", "Сегодня"],
          ["Неделя чтения", "Началась подготовка к неделе чтения.", "На этой неделе"],
        ],
      },
      admin: {
        title: "Панель администратора",
        description: "Демонстрационный вид панели управления.",
        noticeTitle: "Демо-режим — проверка доступа не выполняется",
        notice: "Эта статическая страница не подтверждает личность пользователя. Реальные права администратора необходимо проверять на сервере.",
        cards: [["Пользователи", "Демонстрационная сводная информация."], ["Контент", "Управление разделами в демо-режиме."]],
      },
      support: {
        title: "Поддержка",
        description: "Информация о получении помощи.",
        cards: [["Центр помощи", "Раздел вопросов и ответов в демо-режиме."], ["Связаться с нами", "Для отправки обращения нужна серверная интеграция."]],
      },
    },
  },
};

const SECTIONS = [
  ["library", "▤"],
  ["school", "⌂"],
  ["book_search", "⌕"],
  ["news", "◷"],
  ["admin", "⚙"],
  ["support", "?"],
];
const DEMO_BOOKS = [
  { title: "Algebra asoslari", author: "A. Karimov", titleRu: "Основы алгебры", authorRu: "А. Каримов" },
  { title: "Jahon geografiyasi", author: "N. Rahimova", titleRu: "Всемирная география", authorRu: "Н. Рахимова" },
  { title: "Qiziqarli hikoyalar", author: "M. Ismoilov", titleRu: "Интересные рассказы", authorRu: "М. Исмоилов" },
];

const params = new URLSearchParams(window.location.search);
let language = params.get("lang") === "ru" ? "ru" : "uz";
let currentSection = "library";
let schoolRole = "student";
const telegram = window.Telegram?.WebApp;

const nav = document.getElementById("section-nav");
const content = document.getElementById("section-content");
const copy = () => COPY[language];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function applyTheme() {
  const theme = telegram?.themeParams;
  if (!theme) return;
  const variables = {
    bg_color: "--tg-theme-bg-color",
    text_color: "--tg-theme-text-color",
    hint_color: "--tg-theme-hint-color",
    secondary_bg_color: "--tg-theme-secondary-bg-color",
    button_color: "--tg-theme-button-color",
    button_text_color: "--tg-theme-button-text-color",
  };
  for (const [key, variable] of Object.entries(variables)) {
    if (/^#[0-9a-f]{6}$/i.test(theme[key] || "")) {
      document.documentElement.style.setProperty(variable, theme[key]);
    }
  }
}

function renderNavigation() {
  nav.replaceChildren();
  nav.setAttribute("aria-label", copy().mainNavigation);
  for (const [key, icon] of SECTIONS) {
    const button = element("button", `nav-button${currentSection === key ? " is-active" : ""}`);
    button.type = "button";
    button.dataset.section = key;
    const iconNode = element("span", "nav-icon", icon);
    iconNode.setAttribute("aria-hidden", "true");
    const label = element("span", "nav-label", copy().sections[key].title);
    button.append(iconNode, label);
    button.addEventListener("click", () => {
      currentSection = key;
      render();
    });
    nav.append(button);
  }
}

function renderCards(cards) {
  const grid = element("div", "card-grid");
  for (const [title, description, meta] of cards) {
    const card = element("article", "info-card");
    card.append(element("h3", "", title), element("p", "", description));
    if (meta) card.append(element("span", "card-meta", meta));
    grid.append(card);
  }
  return grid;
}

function renderSchool(section) {
  const roleSwitch = element("div", "role-switch");
  roleSwitch.setAttribute("role", "group");
  for (const role of ["student", "teacher"]) {
    const button = element(
      "button",
      `role-button${schoolRole === role ? " is-active" : ""}`,
      section[role],
    );
    button.type = "button";
    button.setAttribute("aria-pressed", String(schoolRole === role));
    button.addEventListener("click", () => {
      schoolRole = role;
      render();
    });
    roleSwitch.append(button);
  }
  content.append(roleSwitch);
  const isStudent = schoolRole === "student";
  content.append(
    element("h3", "role-title", section[isStudent ? "studentTitle" : "teacherTitle"]),
    element("p", "section-description", section[isStudent ? "studentDescription" : "teacherDescription"]),
    renderCards(section[isStudent ? "studentCards" : "teacherCards"]),
  );
}

function renderBookSearch(section) {
  const form = element("form", "search-form");
  const input = element("input", "search-input");
  input.type = "search";
  input.name = "query";
  input.autocomplete = "off";
  input.placeholder = section.searchPlaceholder;
  input.setAttribute("aria-label", section.searchPlaceholder);
  const button = element("button", "search-button", section.searchButton);
  button.type = "submit";
  const result = element("p", "search-result");
  result.setAttribute("aria-live", "polite");
  const results = element("div", "search-results");
  form.append(input, button);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim().toLocaleLowerCase(language);
    result.textContent = "";
    results.replaceChildren();
    if (!query) {
      result.textContent = section.searchEmpty;
      return;
    }
    const matches = DEMO_BOOKS.filter((book) => {
      const title = language === "ru" ? book.titleRu : book.title;
      const author = language === "ru" ? book.authorRu : book.author;
      return `${title} ${author}`.toLocaleLowerCase(language).includes(query);
    });
    if (!matches.length) {
      result.textContent = section.noResults;
      return;
    }
    result.textContent = `${section.resultsFor} ${matches.length}`;
    results.append(renderCards(matches.map((book) => [
      language === "ru" ? book.titleRu : book.title,
      language === "ru" ? book.authorRu : book.author,
    ])));
  });
  content.append(form, result, results);
}

function renderAdmin(section) {
  const notice = element("div", "notice");
  notice.append(
    element("strong", "", section.noticeTitle),
    element("span", "", section.notice),
  );
  content.append(notice, renderCards(section.cards));
}

function render() {
  const section = copy().sections[currentSection];
  renderNavigation();
  content.replaceChildren();
  const heading = element("header", "section-heading");
  const headingText = element("div");
  headingText.append(
    element("p", "section-kicker", `${copy().sectionLabel} 0${SECTIONS.findIndex(([key]) => key === currentSection) + 1}`),
    element("h2", "", section.title),
    element("p", "section-description", section.description),
  );
  heading.append(headingText);
  content.append(heading);

  if (currentSection === "school") {
    renderSchool(section);
  } else if (currentSection === "book_search") {
    renderBookSearch(section);
  } else if (currentSection === "admin") {
    renderAdmin(section);
  } else {
    content.append(renderCards(section.cards));
  }
}

function setLanguage(nextLanguage) {
  if (!COPY[nextLanguage]) return;
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = copy()[node.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", copy()[node.dataset.i18nAria]);
  });
  document.querySelectorAll(".language-button").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  render();
}

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(language);
applyTheme();

if (telegram) {
  telegram.ready();
  telegram.expand();
  telegram.onEvent?.("themeChanged", applyTheme);
}
