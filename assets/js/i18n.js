(function () {
  "use strict";

  var DICT = {
    ru: {
      "nav.about": "Обо мне",
      "nav.projects": "Проекты",
      "nav.resume": "Резюме",
      "nav.contact": "Контакты",
      "btn.write": "Написать",
      "btn.viewProjects": "Смотреть проекты",
      "btn.openSite": "Открыть сайт",
      "btn.code": "Код на GitHub",
      "btn.allContacts": "Все контакты",
      "footer.rights": "© 2026 Мухаммад Негматов",
      "about.hero.eyebrow": "Junior Python Backend Developer",
      "about.hero.title": "Восемь месяцев с нуля до продакшена",
      "about.hero.lede": "Мухаммад Негматов, Душанбе / Вахдат, Таджикистан. Python Developer с опытом ведения команды и продакшен-деплоя. Ищу junior-позицию и открыт для фриланс-проектов.",
      "about.path.title": "Путь в Softclub",
      "about.path.lede": "Девять месяцев, два этапа: сначала фундамент, потом продакшен-паттерны.",
      "about.path.basic.title": "Базовый курс",
      "about.path.python.title": "Python Backend",
      "about.achievements.title": "Достижения",
      "about.achievements.lede": "Реальные документы, реальные результаты.",
      "about.ceremony.title": "Церемония награждения",
      "about.ceremony.lede": "Момент, который стоил восьми месяцев работы.",
      "about.stack.title": "Технический стек",
      "about.stack.lede": "Всё, что реально стоит в проде на четырёх живых проектах.",
      "projects.hero.title": "Четыре проекта, четыре живых сервера",
      "projects.hero.lede": "Ниже не скриншоты Figma, а реальные страницы с реальным SSL. Открывайте прямо сейчас.",
      "projects.cta.title": "Нужен похожий бэкенд?",
      "projects.cta.lede": "Пишите, если нужен разработчик, который доводит архитектуру до продакшена, а не до презентации.",
      "resume.hero.lede": "Junior Python Developer · Душанбе / Вахдат, Таджикистан · Готов к удалёнке и офису, без релокации",
      "resume.download.title": "Скачать CV",
      "resume.download.lede": "Актуальная версия резюме, три языка. Реальные ссылки внутри каждого файла.",
      "contact.hero.title": "Расскажите о задаче, дальше решим вместе",
      "contact.hero.lede": "Отвечаю быстро. Подходит как разовый фриланс-проект, так и junior-позиция в команде.",
      "contact.availability": "Открыт для фриланса и junior-позиций · Душанбе / удалённо"
    },
    en: {
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.resume": "Resume",
      "nav.contact": "Contact",
      "btn.write": "Get in touch",
      "btn.viewProjects": "View projects",
      "btn.openSite": "Open site",
      "btn.code": "Code on GitHub",
      "btn.allContacts": "All contacts",
      "footer.rights": "© 2026 Muhammad Negmatov",
      "about.hero.eyebrow": "Junior Python Backend Developer",
      "about.hero.title": "Eight months from zero to production",
      "about.hero.lede": "Muhammad Negmatov, Dushanbe / Vahdat, Tajikistan. Python Developer with team-lead and production-deployment experience. Looking for a junior role, open to freelance work.",
      "about.path.title": "The road through Softclub",
      "about.path.lede": "Nine months, two stages: foundations first, then production patterns.",
      "about.path.basic.title": "Foundations course",
      "about.path.python.title": "Python Backend",
      "about.achievements.title": "Achievements",
      "about.achievements.lede": "Real documents, real results.",
      "about.ceremony.title": "Award ceremony",
      "about.ceremony.lede": "A moment that was worth eight months of work.",
      "about.stack.title": "Tech stack",
      "about.stack.lede": "Everything actually running in production across four live projects.",
      "projects.hero.title": "Four projects, four live servers",
      "projects.hero.lede": "These aren't Figma mockups, they're real pages with real SSL. Open them right now.",
      "projects.cta.title": "Need a backend like this?",
      "projects.cta.lede": "Reach out if you need a developer who takes architecture all the way to production, not just to a slide deck.",
      "resume.hero.lede": "Junior Python Developer · Dushanbe / Vahdat, Tajikistan · Open to remote and on-site, not open to relocation",
      "resume.download.title": "Download CV",
      "resume.download.lede": "The current version of the resume, three languages. Real links inside every file.",
      "contact.hero.title": "Tell me about the task, we'll take it from there",
      "contact.hero.lede": "I reply fast. Works for a one-off freelance project or a junior role on a team.",
      "contact.availability": "Open to freelance work and junior roles · Dushanbe / remote"
    },
    tg: {
      "nav.about": "Дар бораи ман",
      "nav.projects": "Лоиҳаҳо",
      "nav.resume": "Резюме",
      "nav.contact": "Тамос",
      "btn.write": "Навиштан",
      "btn.viewProjects": "Дидани лоиҳаҳо",
      "btn.openSite": "Кушодани сайт",
      "btn.code": "Код дар GitHub",
      "btn.allContacts": "Ҳамаи тамосҳо",
      "footer.rights": "© 2026 Неъматов Муҳаммад",
      "about.hero.eyebrow": "Junior Python Backend Developer",
      "about.hero.title": "Ҳашт моҳ аз сифр то production",
      "about.hero.lede": "Неъматов Муҳаммад, Душанбе / Ваҳдат, Тоҷикистон. Python Developer бо таҷрибаи роҳбарии гурӯҳ ва ҷойгиркунии production. Ҷустуҷӯи ҷои кор дар сатҳи junior, омода ба фриланс.",
      "about.path.title": "Роҳ дар Softclub",
      "about.path.lede": "Нӯҳ моҳ, ду марҳила: аввал асос, баъд намунаҳои production.",
      "about.path.basic.title": "Курси асосӣ",
      "about.path.python.title": "Python Backend",
      "about.achievements.title": "Дастовардҳо",
      "about.achievements.lede": "Ҳуҷҷатҳои воқеӣ, натиҷаҳои воқеӣ.",
      "about.ceremony.title": "Маросими супоридани мукофот",
      "about.ceremony.lede": "Лаҳзае, ки арзиши ҳашт моҳи корро дошт.",
      "about.stack.title": "Стеки техникӣ",
      "about.stack.lede": "Ҳама чизе, ки воқеан дар production-и чор лоиҳаи зинда истода истодааст.",
      "projects.hero.title": "Чор лоиҳа, чор сервери зинда",
      "projects.hero.lede": "Дар поён на скриншоти Figma, балки саҳифаҳои воқеӣ бо SSL-и воқеӣ. Ҳозир кушоед.",
      "projects.cta.title": "Ба чунин backend ниёз доред?",
      "projects.cta.lede": "Нависед, агар барномасозе лозим бошад, ки меъморӣ то production мебарад, на танҳо то презентатсия.",
      "resume.hero.lede": "Junior Python Developer · Душанбе / Ваҳдат, Тоҷикистон · Омода ба кори масофавӣ ва офис, бе кӯчиш",
      "resume.download.title": "Боргирии CV",
      "resume.download.lede": "Нусхаи навтарини резюме, се забон. Пайвандҳои воқеӣ дар дохили ҳар файл.",
      "contact.hero.title": "Дар бораи вазифа нависед, минбаъд якҷоя ҳал мекунем",
      "contact.hero.lede": "Ман зуд ҷавоб медиҳам. Ҳам барои лоиҳаи якдафъаинаи фриланс, ҳам барои вазифаи junior дар гурӯҳ мувофиқ аст.",
      "contact.availability": "Омода ба фриланс ва вазифаҳои junior · Душанбе / масофавӣ"
    }
  };

  function eraseThenType(el, newText) {
    var current = el.textContent;
    var eraseDuration = Math.min(360, current.length * 14);
    var typeDuration = Math.min(560, newText.length * 20);
    var start = performance.now();

    function erase(now) {
      var progress = Math.min(1, (now - start) / (eraseDuration || 1));
      var remaining = Math.ceil(current.length * (1 - progress));
      el.textContent = current.slice(0, remaining);
      if (progress < 1) {
        requestAnimationFrame(erase);
      } else {
        el.textContent = "";
        var typeStart = performance.now();
        requestAnimationFrame(function frame(now2) {
          var tProgress = Math.min(1, (now2 - typeStart) / (typeDuration || 1));
          var revealCount = Math.ceil(newText.length * tProgress);
          el.textContent = newText.slice(0, revealCount);
          if (tProgress < 1) requestAnimationFrame(frame);
        });
      }
    }
    requestAnimationFrame(erase);
  }

  function applyLang(lang, animate) {
    var dict = DICT[lang] || DICT.ru;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var text = dict[key];
      if (text === undefined) return;
      if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        eraseThenType(el, text);
      } else {
        el.textContent = text;
      }
    });
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    document.documentElement.setAttribute("lang", lang === "tg" ? "tg" : lang);
    localStorage.setItem("lang", lang);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var stored = localStorage.getItem("lang") || "ru";
    applyLang(stored, false);
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        if (lang === localStorage.getItem("lang")) return;
        applyLang(lang, true);
      });
    });
  });
})();
