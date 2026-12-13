// =====================================================
// GeoQuest — script.js (повна версія з виправленим населенням)
// =====================================================

// ====== РЕЗЕРВНІ КРАЇНИ (якщо все інше не працює) ======
var backupCountries = [
  { cca3: "UKR", name: { common: "Ukraine" }, translations: { ukr: { common: "Україна" } }, capital: ["Київ"], region: "Europe", population: 44134693, area: 603500 },
  { cca3: "FRA", name: { common: "France" }, translations: { ukr: { common: "Франція" } }, capital: ["Париж"], region: "Europe", population: 67391582, area: 551695 },
  { cca3: "JPN", name: { common: "Japan" }, translations: { ukr: { common: "Японія" } }, capital: ["Токіо"], region: "Asia", population: 125836021, area: 377930 },
  { cca3: "ITA", name: { common: "Italy" }, translations: { ukr: { common: "Італія" } }, capital: ["Рим"], region: "Europe", population: 59554023, area: 301336 },
  { cca3: "USA", name: { common: "United States" }, translations: { ukr: { common: "США" } }, capital: ["Вашингтон"], region: "Americas", population: 329484123, area: 9372610 },
  { cca3: "DEU", name: { common: "Germany" }, translations: { ukr: { common: "Німеччина" } }, capital: ["Берлін"], region: "Europe", population: 83240525, area: 357114 }
];

// тут будуть усі країни
var countriesList = [];

// ====== МАПА АЛЬТЕРНАТИВНИХ НАЗВ (для фолбеку з country-json) ======
// Деякі країни мають різні назви в різних джерелах
var NAME_ALIASES = {
  "united states of america": "united states",
  "united states": "united states",
  "czechia": "czech republic",
  "czech republic": "czech republic",
  "korea, south": "south korea",
  "south korea": "south korea",
  "korea, north": "north korea",
  "north korea": "north korea",
  "russian federation": "russia",
  "russia": "russia",
  "viet nam": "vietnam",
  "vietnam": "vietnam",
  "lao people's democratic republic": "laos",
  "laos": "laos",
  "syrian arab republic": "syria",
  "syria": "syria",
  "iran, islamic republic of": "iran",
  "iran": "iran",
  "united republic of tanzania": "tanzania",
  "tanzania": "tanzania",
  "republic of moldova": "moldova",
  "moldova": "moldova",
  "bolivia, plurinational state of": "bolivia",
  "bolivia": "bolivia",
  "venezuela, bolivarian republic of": "venezuela",
  "venezuela": "venezuela",
  "brunei darussalam": "brunei",
  "brunei": "brunei",
  "côte d'ivoire": "ivory coast",
  "cote d'ivoire": "ivory coast",
  "ivory coast": "ivory coast",
  "democratic republic of congo": "democratic republic of the congo",
  "democratic republic of the congo": "democratic republic of the congo",
  "republic of the congo": "congo",
  "congo": "congo",
  "holy see": "vatican city",
  "vatican city": "vatican city",
  "eswatini": "swaziland",
  "swaziland": "swaziland",
  "north macedonia": "macedonia",
  "macedonia": "macedonia",
  "the bahamas": "bahamas",
  "bahamas": "bahamas",
  "the gambia": "gambia",
  "gambia": "gambia",
  "cabo verde": "cape verde",
  "cape verde": "cape verde",
  "timor-leste": "east timor",
  "east timor": "east timor",
  "burma": "myanmar",
  "myanmar": "myanmar",
  "micronesia, federated states of": "micronesia",
  "micronesia": "micronesia",
  "sao tome and principe": "são tomé and príncipe",
  "são tomé and príncipe": "são tomé and príncipe"
};

// ====== ПЕРЕКЛАДИ ======
var translations = {
  uk: {
    nav_home: "Головна", nav_countries: "Усі країни", nav_compare: "Порівняння", nav_quiz: "Вікторина", nav_about: "Про проєкт",
    hero_badge: "Інтерактивна географія", hero_title_1: "Відкривай світ", hero_title_2: "разом із",
    hero_subtitle: "Досліджуй країни світу, порівнюй держави, вивчай столиці, валюти й мови — усе в одному сучасному та зручному сервісі.",
    btn_explore: "Дослідити країни", btn_quiz: "Почати вікторину",
    stat_countries: "країн світу", stat_continents: "континентів", stat_languages: "мов",
    search_title: "Знайди будь-яку країну", search_btn: "Пошук", search_placeholder: "Введіть назву країни...",
    popular_title: "Популярні країни", popular_subtitle: "Найулюбленіші напрямки для дослідження",
    why_title: "Чому саме GeoQuest?", why_subtitle: "Три причини покохати географію знову",
    why_card1_title: "Досліджуй світ", why_card1_text: "Понад 250 країн світу з актуальними даними про столиці, населення, площу, валюти та мови — усе в одному місці.",
    why_card2_title: "Порівнюй країни", why_card2_text: "Обирай будь-які дві держави та порівнюй їхні характеристики у зручній таблиці — швидко, наочно та цікаво.",
    why_card3_title: "Перевіряй знання", why_card3_text: "Вікторина «Вгадай прапор» допоможе закріпити знання, перевірити себе та змагатися з друзями.",
    cta_title: "Готовий вирушити у навколосвітню подорож?", cta_subtitle: "Почни з каталогу країн або перевір свої знання у вікторині.",
    cta_btn1: "До каталогу", cta_btn2: "Вікторина",

    catalog_title: "Усі країни світу", catalog_subtitle: "Досліджуй, шукай та фільтруй понад 250 країн світу",
    catalog_region: "Усі континенти", catalog_sort_name_asc: "За назвою (А-Я)",
    catalog_search_placeholder: "Пошук країни за назвою...", catalog_btn_more: "Детальніше", catalog_loading: "Завантажуємо країни світу...",
    region_europe: "Європа", region_asia: "Азія", region_africa: "Африка", region_americas: "Америка", region_oceania: "Океанія",

    country_back: "Повернутися до каталогу", country_loading: "Завантажуємо інформацію...", country_capital: "Столиця:", country_population: "Населення:", country_area: "Площа:",

    compare_title: "Порівняння країн", compare_subtitle: "Оберіть дві країни, щоб побачити різницю",
    compare_btn: "Порівняти", compare_select1: "-- Оберіть країну --", compare_select2: "-- Оберіть країну --",
    compare_prop: "Властивість", compare_capital: "Столиця", compare_population: "Населення", compare_area: "Площа (км²)",
    compare_select1_label: "Перша країна", compare_select2_label: "Друга країна",

    quiz_title: "Вгадай прапор", quiz_subtitle: "Перевір свої знання географії",
    quiz_question: "Питання", quiz_of: "з", quiz_score: "Бали:", quiz_streak: "Серія:", quiz_best: "Рекорд:",
    quiz_next: "Наступне питання", quiz_restart: "Грати ще раз", quiz_congrats: "Вітаємо!",
    quiz_result: "Твій результат:", quiz_best_result: "Твій рекорд:",

    about_title: "Про GeoQuest", about_subtitle: "Інтерактивний географічний вебсайт, створений для дослідження країн світу, вивчення географії та перевірки знань.",
    about_mission: "Наша мета", about_features: "Можливості сайту", about_team: "Наша команда", about_team_subtitle: "Троє авторів, які створили цей проєкт",
    mission_1: "Зробити вивчення географії цікавим та захопливим.", mission_2: "Допомогти користувачам дізнаватися більше про країни світу.",
    mission_3: "Надати можливість порівнювати держави за різними показниками.", mission_4: "Розвивати географічні знання за допомогою інтерактивних вікторин.",
    feature1_title: "Каталог країн", feature1_text: "Понад 250 країн світу з актуальною інформацією.",
    feature2_title: "Детальна інформація", feature2_text: "Столиця, населення, площа, валюта, мови та сусіди.",
    feature3_title: "Порівняння", feature3_text: "Порівнюйте дві країни за ключовими показниками.",
    feature4_title: "Вікторина", feature4_text: "Гра «Вгадай прапор» для перевірки знань.",

    about_author1: "Денис Тюрін",
    about_author2: "Степан Дроцюк",
    about_author3: "Марк Кулініч",

    about_role1: "Розробник / Ідея",
    about_role2: "Учасник проєкту",
    about_role3: "Учасник проєкту",

    about_desc1: "Любить географію та захоплюється вивченням країн світу, їхньої історії, культури й особливостей. Знає майже всі країни світу та завжди прагне дізнаватися більше про нашу планету.",
    about_desc2: "Любить комп'ютерні ігри, музику та нові знайомства. Цікавиться різними країнами, їхньою культурою та традиціями. Завжди відкритий до нового.",
    about_desc3: "Любить подорожувати, досліджувати культуру різних країн та котів. Зацікавився проєктом завдяки можливості відкривати для себе нове.",

    about_cta: "GeoQuest — відкривай світ, досліджуй країни та пізнавай нове!",
    about_btn: "Почати подорож",

    footer_desc: "Інтерактивний географічний сервіс для дослідження країн світу, порівняння держав та перевірки знань.",
    footer_nav: "Навігація", footer_data: "Дані", footer_copy: "© 2026 GeoQuest — відкривай світ без кордонів", footer_made: "Зроблено з ❤️ командою GeoQuest"
  },

  en: {
    nav_home: "Home", nav_countries: "All Countries", nav_compare: "Compare", nav_quiz: "Quiz", nav_about: "About",
    hero_badge: "Interactive Geography", hero_title_1: "Discover the world", hero_title_2: "with",
    hero_subtitle: "Explore countries, compare nations, learn capitals, currencies and languages — all in one modern and convenient service.",
    btn_explore: "Explore Countries", btn_quiz: "Start Quiz",
    stat_countries: "countries", stat_continents: "continents", stat_languages: "languages",
    search_title: "Find any country", search_btn: "Search", search_placeholder: "Enter country name...",
    popular_title: "Popular Countries", popular_subtitle: "Favorite destinations for exploration",
    why_title: "Why GeoQuest?", why_subtitle: "Three reasons to love geography again",
    why_card1_title: "Explore the world", why_card1_text: "Over 250 countries with up-to-date data on capitals, population, area, currencies and languages — all in one place.",
    why_card2_title: "Compare countries", why_card2_text: "Choose any two countries and compare their characteristics in a convenient table — fast, visual and interesting.",
    why_card3_title: "Test your knowledge", why_card3_text: "The 'Guess the Flag' quiz will help you consolidate your knowledge, test yourself and compete with friends.",
    cta_title: "Ready to travel around the world?", cta_subtitle: "Start with the country catalog or test your knowledge in the quiz.",
    cta_btn1: "To Catalog", cta_btn2: "Quiz",

    catalog_title: "All Countries", catalog_subtitle: "Explore, search and filter over 250 countries",
    catalog_region: "All continents", catalog_sort_name_asc: "By name (A-Z)",
    catalog_search_placeholder: "Search country by name...", catalog_btn_more: "Learn more", catalog_loading: "Loading countries...",
    region_europe: "Europe", region_asia: "Asia", region_africa: "Africa", region_americas: "Americas", region_oceania: "Oceania",

    country_back: "Back to catalog", country_loading: "Loading information...", country_capital: "Capital:", country_population: "Population:", country_area: "Area:",

    compare_title: "Compare Countries", compare_subtitle: "Choose two countries to see the difference",
    compare_btn: "Compare", compare_select1: "-- Select a country --", compare_select2: "-- Select a country --",
    compare_prop: "Property", compare_capital: "Capital", compare_population: "Population", compare_area: "Area (km²)",
    compare_select1_label: "First country", compare_select2_label: "Second country",

    quiz_title: "Guess the Flag", quiz_subtitle: "Test your geography knowledge",
    quiz_question: "Question", quiz_of: "of", quiz_score: "Score:", quiz_streak: "Streak:", quiz_best: "Best:",
    quiz_next: "Next question", quiz_restart: "Play again", quiz_congrats: "Congratulations!",
    quiz_result: "Your result:", quiz_best_result: "Your best:",

    about_title: "About GeoQuest", about_subtitle: "An interactive geography website created to explore countries, learn geography and test knowledge.",
    about_mission: "Our mission", about_features: "Site Features", about_team: "Our Team", about_team_subtitle: "Three authors who created this project",
    mission_1: "Make learning geography interesting and exciting.", mission_2: "Help users learn more about countries around the world.",
    mission_3: "Provide an opportunity to compare states by various indicators.", mission_4: "Develop geographical knowledge through interactive quizzes.",
    feature1_title: "Country Catalog", feature1_text: "Over 250 countries with up-to-date information.",
    feature2_title: "Detailed Information", feature2_text: "Capital, population, area, currency, languages and neighbors.",
    feature3_title: "Comparison", feature3_text: "Compare two countries by key indicators.",
    feature4_title: "Quiz", feature4_text: "Guess the Flag game to test your knowledge.",

    about_author1: "Denys Tiurin",
    about_author2: "Stepan Drotsiuk",
    about_author3: "Mark Kulinich",

    about_role1: "Developer / Idea",
    about_role2: "Project Member",
    about_role3: "Project Member",

    about_desc1: "Loves geography and enjoys learning about countries around the world, their history, cultures and unique features. Knows almost all the countries of the world and is always eager to learn more about our planet.",
    about_desc2: "Enjoys computer games, music and meeting new people. Interested in different countries, their cultures and traditions. Always open to new experiences.",
    about_desc3: "Enjoys travelling, exploring different cultures and cats. Became interested in this project because of the opportunity to discover new things.",

    about_cta: "GeoQuest — discover the world, explore countries and learn new things!",
    about_btn: "Start the journey",

    footer_desc: "An interactive geography service for exploring countries, comparing states and testing knowledge.",
    footer_nav: "Navigation", footer_data: "Data", footer_copy: "© 2026 GeoQuest — discover the world without borders", footer_made: "Made with ❤️ by the GeoQuest team"
  }
};

// ====== ПРОСТІ ДОПОМІЖНІ ФУНКЦІЇ ======

function getLang() {
  var lang = localStorage.getItem("geoquest_lang");
  if (lang == null) {
    lang = "uk";
  }
  return lang;
}

function getUaName(c) {
  if (c.translations && c.translations.ukr && c.translations.ukr.common) {
    return c.translations.ukr.common;
  }
  return c.name.common;
}

function getCapital(c) {
  if (c.capital && c.capital.length > 0) {
    return c.capital[0];
  }
  return "—";
}

function getFlag(c) {
  var code = c.cca2;
  if (!code) {
    code = c.cca3;
  }
  if (!code) {
    return "";
  }
  return "https://flagcdn.com/" + code.toLowerCase() + ".svg";
}

// Безпечне форматування чисел (не падає на undefined/null/рядках з пробілами)
function formatNumber(n) {
  if (n === undefined || n === null || n === "") {
    return "—";
  }
  var num = Number(String(n).replace(/\s+/g, ""));
  if (isNaN(num)) {
    return "—";
  }
  return num.toLocaleString("uk-UA");
}

// ====== ЗАВАНТАЖЕННЯ КРАЇН ======
// 1) restcountries.com — головне джерело (population Є завжди)
// 2) mledoze + country-json — повний фолбек (~250 країн з населенням)
// 3) backupCountries — остання лінія оборони
function loadCountries(callback) {
  if (countriesList.length > 0) {
    callback(countriesList);
    return;
  }

  var CACHE_KEY = "geoquest_countries_v3";
  var CACHE_TTL = 12 * 60 * 60 * 1000; // 12 годин

  // 1) Кеш
  try {
    var cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      var cached = JSON.parse(cachedRaw);
      if (cached && cached.ts && (Date.now() - cached.ts) < CACHE_TTL
          && Array.isArray(cached.data) && cached.data.length > 50) {
        countriesList = cached.data;
        callback(countriesList);
        return;
      }
    }
  } catch (e) { /* ignore */ }

  // 2) Головне джерело — БЕЗ ?fields= (інакше population іноді губиться)
  fetchWithRetry("https://restcountries.com/v3.1/all", 2, 800)
    .then(function (data) {
      var list = [];
      for (var i = 0; i < data.length; i++) {
        var c = data[i];
        if (c.name && (c.cca2 || c.cca3)) {
          if (!c.cca3) c.cca3 = c.cca2;
          list.push(c);
        }
      }
      if (list.length < 50) throw new Error("Too few countries");
      finalizeList(list, callback);
    })
    .catch(function (err) {
      console.warn("restcountries.com недоступний:", err);
      // 3) Фолбек: mledoze + country-json + backup
      loadFallbackCountries()
        .then(function (list) { finalizeList(list, callback); })
        .catch(function (err2) {
          console.warn("Фолбек теж не спрацював:", err2);
          countriesList = backupCountries;
          callback(countriesList);
        });
    });
}

// Запит із ретраєм
function fetchWithRetry(url, retries, delay) {
  return fetch(url)
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .catch(function (err) {
      if (retries <= 0) throw err;
      return new Promise(function (resolve) {
        setTimeout(function () {
          resolve(fetchWithRetry(url, retries - 1, delay * 2));
        }, delay);
      });
    });
}

// Сортуємо, кешуємо і віддаємо назовні
function finalizeList(list, callback) {
  list.sort(function (a, b) {
    return getUaName(a).localeCompare(getUaName(b), "uk");
  });
  countriesList = list;
  try {
    localStorage.setItem("geoquest_countries_v3", JSON.stringify({
      data: list,
      ts: Date.now()
    }));
  } catch (e) { /* quota */ }
  callback(countriesList);
}

// Фолбек: mledoze + country-json (населення) + backup
function loadFallbackCountries() {
  return Promise.all([
    fetch("https://cdn.jsdelivr.net/gh/mledoze/countries@master/countries.json")
      .then(function (r) { return r.json(); }),
    fetch("https://cdn.jsdelivr.net/npm/country-json@1.1.3/src/country-by-population.json")
      .then(function (r) { return r.json(); })
      .catch(function () { return []; })
  ]).then(function (results) {
    var mledozeData = results[0];
    var popData = results[1] || [];

    // Мапа "назва → населення"
    var popMap = {};
    for (var i = 0; i < popData.length; i++) {
      var p = popData[i];
      if (p.country && p.population != null) {
        popMap[p.country.toLowerCase().trim()] = p.population;
      }
    }

    var list = [];
    for (var j = 0; j < mledozeData.length; j++) {
      var c = mledozeData[j];
      if (!c.name || (!c.cca2 && !c.cca3)) continue;
      if (!c.cca3) c.cca3 = c.cca2;

      // Заповнюємо population, якщо його немає
      if (c.population == null) {
        var eng = (c.name.common || "").toLowerCase().trim();
        if (popMap[eng] != null) {
          c.population = popMap[eng];
        } else {
          var alias = NAME_ALIASES[eng];
          if (alias && popMap[alias] != null) {
            c.population = popMap[alias];
          }
        }
      }
      list.push(c);
    }

    // Останній штрих — для відомих країн з backup
    mergePopulationFromBackup(list);
    return list;
  });
}

// Заповнити population/area з backupCountries, якщо десь загубились
function mergePopulationFromBackup(list) {
  var map = {};
  for (var i = 0; i < backupCountries.length; i++) {
    map[backupCountries[i].cca3] = backupCountries[i];
  }
  for (var j = 0; j < list.length; j++) {
    var b = map[list[j].cca3];
    if (!b) continue;
    if (list[j].population == null && b.population != null) list[j].population = b.population;
    if (list[j].area == null && b.area != null)             list[j].area = b.area;
  }
}

// Знайти країну за кодом
function findCountry(list, code) {
  for (var i = 0; i < list.length; i++) {
    if (list[i].cca3 === code) {
      return list[i];
    }
  }
  return null;
}

// ====== ПЕРЕКЛАД СТОРІНКИ ======
function translatePage(lang) {
  var dict = translations[lang];

  var items = document.querySelectorAll("[data-translate]");
  for (var i = 0; i < items.length; i++) {
    var key = items[i].getAttribute("data-translate");
    if (dict[key]) {
      items[i].textContent = dict[key];
    }
  }

  var inputs = document.querySelectorAll("[data-translate-placeholder]");
  for (var j = 0; j < inputs.length; j++) {
    var key2 = inputs[j].getAttribute("data-translate-placeholder");
    if (dict[key2]) {
      inputs[j].setAttribute("placeholder", dict[key2]);
    }
  }
}

// ====== ТЕМА І МОВА ======
function applyLang(lang) {
  var dict = translations[lang];
  var langBtn = document.getElementById("langToggle");

  var keys = ["nav_home", "nav_countries", "nav_compare", "nav_quiz", "nav_about"];
  var links = document.querySelectorAll(".main-nav .nav-link");
  for (var i = 0; i < links.length; i++) {
    if (keys[i]) {
      links[i].textContent = dict[keys[i]];
    }
  }

  if (langBtn) {
    langBtn.textContent = (lang === "uk") ? "EN" : "UA";
  }

  translatePage(lang);

  if (document.getElementById("popularCountries")) {
    initHome();
  }
  if (document.getElementById("catalogGrid")) {
    initCatalog();
  }
  var results = document.getElementById("compareResults");
  if (results && results.innerHTML.trim() !== "") {
    initCompare();
  }
}

function initSettings() {
  // ТЕМА
  var theme = localStorage.getItem("geoquest_theme");
  if (theme == null) {
    theme = "light";
  }
  document.body.setAttribute("data-theme", theme);

  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.innerHTML = (theme === "light") ? "🌙" : "☀️";

    themeBtn.onclick = function () {
      var current = document.body.getAttribute("data-theme");
      var next = (current === "light") ? "dark" : "light";
      document.body.setAttribute("data-theme", next);
      localStorage.setItem("geoquest_theme", next);
      themeBtn.innerHTML = (next === "light") ? "🌙" : "☀️";
    };
  }

  // МОВА
  applyLang(getLang());

  var langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.onclick = function () {
      var next = (getLang() === "uk") ? "en" : "uk";
      localStorage.setItem("geoquest_lang", next);
      applyLang(next);
    };
  }
}

// ====== МЕНЮ (для телефону) ======
function initMenu() {
  var btn = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (btn && nav) {
    btn.onclick = function () {
      btn.classList.toggle("active");
      nav.classList.toggle("open");
    };
  }
}

// ====== ПІДСВІТКА АКТИВНОГО ПУНКТУ МЕНЮ ======
function setActiveNav() {
  var path = window.location.pathname.split("/").pop();
  if (path === "") {
    path = "index.html";
  }
  var links = document.querySelectorAll(".nav-link");
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
    if (links[i].getAttribute("href") === path) {
      links[i].classList.add("active");
    }
  }
}

// ====== АНІМАЦІЯ ЦИФР НА ГОЛОВНІЙ ======
function animateNumbersOnHomePage() {
  var numbers = document.querySelectorAll(".stat-number");
  for (var i = 0; i < numbers.length; i++) {
    runCounter(numbers[i]);
  }
}

function runCounter(el) {
  var target = Number(el.dataset.count);
  if (!target) {
    return;
  }
  var current = 0;
  var timer = setInterval(function () {
    current = current + target / 40;
    if (current >= target) {
      el.innerText = target.toLocaleString("uk-UA");
      clearInterval(timer);
    } else {
      el.innerText = Math.floor(current).toLocaleString("uk-UA");
    }
  }, 30);
}

// ====== ПЛАВНА ПОЯВА БЛОКІВ ======
function initScrollAnimations() {
  var els = document.querySelectorAll(".why-card, .cta-inner, .section-head, .catalog-card, .country-card");
  if (els.length === 0) {
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.style.opacity = "1";
        entries[i].target.style.transform = "translateY(0)";
        observer.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.1 });

  for (var j = 0; j < els.length; j++) {
    els[j].style.opacity = "0";
    els[j].style.transform = "translateY(30px)";
    els[j].style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(els[j]);
  }
}

// ====== ГОЛОВНА СТОРІНКА ======
function initHome() {
  var grid = document.getElementById("popularCountries");
  if (!grid) {
    return;
  }

  animateNumbersOnHomePage();

  loadCountries(function (all) {
    var codes = ["UKR", "FRA", "JPN", "ITA", "USA", "DEU"];
    var dict = translations[getLang()];
    var html = "";

    for (var i = 0; i < codes.length; i++) {
      var c = findCountry(all, codes[i]);
      if (c) {
        html += '<article class="country-card">';
        html += '<div class="country-flag"><img src="' + getFlag(c) + '"></div>';
        html += '<div class="country-body">';
        html += '<h3 class="country-name">' + getUaName(c) + '</h3>';
        html += '<a href="country.html?code=' + c.cca3 + '" class="btn btn-primary" style="width:100%; justify-content:center;">' + dict.catalog_btn_more + '</a>';
        html += '</div></article>';
      }
    }
    grid.innerHTML = html;

    // пошук
    var form = document.getElementById("searchForm");
    var input = document.getElementById("searchInput");
    var results = document.getElementById("searchResults");

    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        var text = input.value.toLowerCase();
        var out = "";

        for (var k = 0; k < all.length; k++) {
          var name = getUaName(all[k]).toLowerCase();
          if (name.includes(text)) {
            out += '<a href="country.html?code=' + all[k].cca3 + '" class="search-result-item">';
            out += '<img src="' + getFlag(all[k]) + '">';
            out += '<div class="info"><div class="name">' + getUaName(all[k]) + '</div>';
            out += '<div class="capital">' + getCapital(all[k]) + '</div></div>';
            out += '</a>';
          }
        }

        if (out === "") {
          out = "<p>Нічого не знайдено</p>";
        }
        results.innerHTML = out;
      };
    }
  });
}

// ====== КАТАЛОГ КРАЇН ======
function initCatalog() {
  var grid = document.getElementById("catalogGrid");
  if (!grid) {
    return;
  }

  loadCountries(function (all) {
    var search = document.getElementById("catalogSearch");
    var region = document.getElementById("continentFilter");
    var sort = document.getElementById("sortFilter");

    function draw() {
      var text = search.value.toLowerCase();
      var reg = region.value;
      var sortType = sort.value;
      var dict = translations[getLang()];

      var list = [];
      for (var i = 0; i < all.length; i++) {
        var c = all[i];
        var nameOk = getUaName(c).toLowerCase().includes(text);
        var regionOk = (reg === "all" || c.region === reg);
        if (nameOk && regionOk) {
          list.push(c);
        }
      }

      if (sortType === "name-asc") {
        list.sort(function (a, b) {
          return getUaName(a).localeCompare(getUaName(b), "uk");
        });
      }
      if (sortType === "name-desc") {
        list.sort(function (a, b) {
          return getUaName(b).localeCompare(getUaName(a), "uk");
        });
      }
      if (sortType === "pop-desc") {
        list.sort(function (a, b) {
          return (b.population || 0) - (a.population || 0);
        });
      }
      if (sortType === "pop-asc") {
        list.sort(function (a, b) {
          return (a.population || 0) - (b.population || 0);
        });
      }

      var html = "";
      for (var j = 0; j < list.length; j++) {
        var country = list[j];
        html += '<article class="catalog-card">';
        html += '<img src="' + getFlag(country) + '" class="catalog-flag">';
        html += '<div class="catalog-info">';
        html += '<h3>' + getUaName(country) + '</h3>';
        html += '<p>' + getCapital(country) + '</p>';
        html += '<a href="country.html?code=' + country.cca3 + '" class="btn btn-primary">' + dict.catalog_btn_more + '</a>';
        html += '</div></article>';
      }
      grid.innerHTML = html;
    }

    draw();
    search.oninput = draw;
    region.onchange = draw;
    sort.onchange = draw;
  });
}

// ====== СТОРІНКА ОДНІЄЇ КРАЇНИ ======
function initCountry() {
  var box = document.getElementById("countryContent");
  if (!box) {
    return;
  }

  var code = new URLSearchParams(window.location.search).get("code");
  if (!code) {
    box.innerHTML = "<h2>Країну не вибрано</h2>";
    return;
  }

  loadCountries(function (all) {
    var c = findCountry(all, code);
    if (!c) {
      box.innerHTML = "<h2>Помилка</h2>";
      return;
    }

    var dict = translations[getLang()];
    var html = "";
    html += '<div class="country-hero">';
    html += '<img src="' + getFlag(c) + '" style="width:100%; border-radius:20px;">';
    html += '<div>';
    html += '<h1>' + getUaName(c) + '</h1>';
    html += '<p><b>' + dict.country_capital + '</b> ' + getCapital(c) + '</p>';
    html += '<p><b>' + dict.country_population + '</b> ' + formatNumber(c.population) + '</p>';
    html += '<p><b>' + dict.country_area + '</b> ' + formatNumber(c.area) + ' км²</p>';
    html += '</div></div>';
    box.innerHTML = html;
  });
}

// ====== ПОРІВНЯННЯ ======
function initCompare() {
  var s1 = document.getElementById("country1Select");
  var s2 = document.getElementById("country2Select");
  var btn = document.getElementById("compareBtn");
  var res = document.getElementById("compareResults");
  if (!s1 || !s2 || !btn) {
    return;
  }

  loadCountries(function (all) {
    var old1 = s1.value;
    var old2 = s2.value;

    var dict = translations[getLang()];
    var options = '<option value="">' + dict.compare_select1 + '</option>';
    for (var i = 0; i < all.length; i++) {
      options += '<option value="' + all[i].cca3 + '">' + getUaName(all[i]) + '</option>';
    }
    s1.innerHTML = options;
    s2.innerHTML = options;

    if (old1) { s1.value = old1; }
    if (old2) { s2.value = old2; }

    function checkButton() {
      if (s1.value && s2.value && s1.value !== s2.value) {
        btn.disabled = false;
      } else {
        btn.disabled = true;
      }
    }
    s1.onchange = checkButton;
    s2.onchange = checkButton;
    checkButton();

    function showTable() {
      var c1 = findCountry(all, s1.value);
      var c2 = findCountry(all, s2.value);
      if (!c1 || !c2) {
        return;
      }
      var d = translations[getLang()];

      var html = '<table class="comparison-table">';
      html += '<thead><tr>';
      html += '<th>' + d.compare_prop + '</th>';
      html += '<th>' + getUaName(c1) + '</th>';
      html += '<th>' + getUaName(c2) + '</th>';
      html += '</tr></thead><tbody>';

      html += '<tr><td>' + d.compare_capital + '</td>';
      html += '<td>' + getCapital(c1) + '</td>';
      html += '<td>' + getCapital(c2) + '</td></tr>';

      html += '<tr><td>' + d.compare_population + '</td>';
      html += '<td>' + formatNumber(c1.population) + '</td>';
      html += '<td>' + formatNumber(c2.population) + '</td></tr>';

      html += '<tr><td>' + d.compare_area + '</td>';
      html += '<td>' + formatNumber(c1.area) + '</td>';
      html += '<td>' + formatNumber(c2.area) + '</td></tr>';

      html += '</tbody></table>';
      res.innerHTML = html;
    }

    btn.onclick = showTable;

    if (res.innerHTML.trim() !== "" && !btn.disabled) {
      showTable();
    }
  });
}

// ====== ВІКТОРИНА ======
function initQuiz() {
  var opts = document.getElementById("quizOptions");
  if (!opts) {
    return;
  }

  loadCountries(function (all) {
    var flag = document.getElementById("quizFlag");
    var scoreTxt = document.getElementById("quizScore");
    var currTxt = document.getElementById("quizCurrent");
    var streakTxt = document.getElementById("quizStreak");
    var bestTxt = document.getElementById("quizBest");
    var msg = document.getElementById("quizMessage");
    var nextBtn = document.getElementById("quizNextBtn");
    var card = document.getElementById("quizCard");
    var resCard = document.getElementById("quizResultCard");
    var finalScore = document.getElementById("finalScore");
    var finalBest = document.getElementById("finalBest");
    var restartBtn = document.getElementById("quizRestartBtn");

    var score = 0;
    var qNum = 0;
    var streak = 0;
    var correctName = "";
    var best = Number(localStorage.getItem("geoquest_best"));
    if (!best) {
      best = 0;
    }
    bestTxt.innerText = best;

    function randomCountry() {
      var index = Math.floor(Math.random() * all.length);
      return all[index];
    }

    function checkAnswer(button, answer) {
      for (var i = 0; i < opts.children.length; i++) {
        opts.children[i].disabled = true;
      }

      if (answer === correctName) {
        button.classList.add("correct");
        msg.innerText = "Правильно! 🎉";
        score = score + 1;
        streak = streak + 1;
        scoreTxt.innerText = score;
        streakTxt.innerText = streak;
      } else {
        button.classList.add("wrong");
        msg.innerText = "Неправильно. Це " + correctName;
        streak = 0;
        streakTxt.innerText = 0;
        for (var j = 0; j < opts.children.length; j++) {
          if (opts.children[j].innerText === correctName) {
            opts.children[j].classList.add("correct");
          }
        }
      }
      nextBtn.style.display = "inline-flex";
    }

    function nextQuestion() {
      if (qNum >= 10) {
        card.style.display = "none";
        resCard.style.display = "block";
        finalScore.innerText = score;
        if (score > best) {
          best = score;
          localStorage.setItem("geoquest_best", best);
          bestTxt.innerText = best;
        }
        finalBest.innerText = best;
        return;
      }

      qNum = qNum + 1;
      currTxt.innerText = qNum;
      msg.innerText = "";
      nextBtn.style.display = "none";
      opts.innerHTML = "";

      var c = randomCountry();
      correctName = getUaName(c);
      flag.innerHTML = '<img src="' + getFlag(c) + '" style="width:100%; object-fit:contain;">';

      var variants = [correctName];
      while (variants.length < 4) {
        var randomName = getUaName(randomCountry());
        if (!variants.includes(randomName)) {
          variants.push(randomName);
        }
      }

      variants.sort(function () {
        return Math.random() - 0.5;
      });

      for (var i = 0; i < variants.length; i++) {
        makeButton(variants[i]);
      }
    }

    function makeButton(text) {
      var b = document.createElement("button");
      b.className = "quiz-option";
      b.innerText = text;
      b.onclick = function () {
        checkAnswer(b, text);
      };
      opts.appendChild(b);
    }

    nextBtn.onclick = nextQuestion;

    restartBtn.onclick = function () {
      score = 0;
      qNum = 0;
      streak = 0;
      scoreTxt.innerText = "0";
      streakTxt.innerText = "0";
      card.style.display = "block";
      resCard.style.display = "none";
      nextQuestion();
    };

    nextQuestion();
  });
}

// ====== КНОПКА "ВГОРУ" ======
function initScrollToTop() {
  var btn = document.createElement("button");
  btn.innerHTML = "↑";
  btn.className = "scroll-to-top";
  document.body.appendChild(btn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
}

// ====== ЗАПУСК ======
document.addEventListener("DOMContentLoaded", function () {
  initSettings();
  initMenu();
  initScrollAnimations();
  setActiveNav();
  initScrollToTop();
  initHome();
  initCatalog();
  initCountry();
  initCompare();
  initQuiz();
});