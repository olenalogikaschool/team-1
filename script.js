// =====================================================
// GeoQuest — script.js (весь JS в одному файлі)
// =====================================================

// ====== РЕЗЕРВНІ КРАЇНИ ======
var backupCountries = [
  { cca3: "UKR", name: { common: "Ukraine" }, translations: { ukr: { common: "Україна" } }, capital: ["Київ"], region: "Europe", population: 44134693, area: 603500 },
  { cca3: "FRA", name: { common: "France" }, translations: { ukr: { common: "Франція" } }, capital: ["Париж"], region: "Europe", population: 67391582, area: 551695 },
  { cca3: "JPN", name: { common: "Japan" }, translations: { ukr: { common: "Японія" } }, capital: ["Токіо"], region: "Asia", population: 125836021, area: 377930 },
  { cca3: "ITA", name: { common: "Italy" }, translations: { ukr: { common: "Італія" } }, capital: ["Рим"], region: "Europe", population: 59554023, area: 301336 },
  { cca3: "USA", name: { common: "United States" }, translations: { ukr: { common: "США" } }, capital: ["Вашингтон"], region: "Americas", population: 329484123, area: 9372610 },
  { cca3: "DEU", name: { common: "Germany" }, translations: { ukr: { common: "Німеччина" } }, capital: ["Берлін"], region: "Europe", population: 83240525, area: 357114 }
];

var countriesList = [];

var NAME_ALIASES = {
  "united states of america": "united states", "united states": "united states",
  "czechia": "czech republic", "czech republic": "czech republic",
  "korea, south": "south korea", "south korea": "south korea",
  "korea, north": "north korea", "north korea": "north korea",
  "russian federation": "russia", "russia": "russia",
  "viet nam": "vietnam", "vietnam": "vietnam",
  "lao people's democratic republic": "laos", "laos": "laos",
  "syrian arab republic": "syria", "syria": "syria",
  "iran, islamic republic of": "iran", "iran": "iran",
  "united republic of tanzania": "tanzania", "tanzania": "tanzania",
  "republic of moldova": "moldova", "moldova": "moldova",
  "bolivia, plurinational state of": "bolivia", "bolivia": "bolivia",
  "venezuela, bolivarian republic of": "venezuela", "venezuela": "venezuela",
  "brunei darussalam": "brunei", "brunei": "brunei",
  "côte d'ivoire": "ivory coast", "cote d'ivoire": "ivory coast", "ivory coast": "ivory coast",
  "democratic republic of congo": "democratic republic of the congo",
  "democratic republic of the congo": "democratic republic of the congo",
  "republic of the congo": "congo", "congo": "congo",
  "holy see": "vatican city", "vatican city": "vatican city",
  "eswatini": "swaziland", "swaziland": "swaziland",
  "north macedonia": "macedonia", "macedonia": "macedonia",
  "the bahamas": "bahamas", "bahamas": "bahamas",
  "the gambia": "gambia", "gambia": "gambia",
  "cabo verde": "cape verde", "cape verde": "cape verde",
  "timor-leste": "east timor", "east timor": "east timor",
  "burma": "myanmar", "myanmar": "myanmar",
  "micronesia, federated states of": "micronesia", "micronesia": "micronesia",
  "sao tome and principe": "são tomé and príncipe", "são tomé and príncipe": "são tomé and príncipe"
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

    country_back: "Повернутися до каталогу", country_loading: "Завантажуємо інформацію...",
    country_capital: "Столиця:", country_population: "Населення:", country_area: "Площа:",
    country_details: "Детальна інформація", country_subregion: "Субрегіон",
    country_languages: "Мови", country_currency: "Валюта", country_timezone: "Часовий пояс",
    country_calling_code: "Телефонний код", country_tld: "Домен", country_driving_side: "Сторона руху",
    country_neighbors: "Сусіди", country_fun_fact: "Цікавий факт",

    compare_title: "Порівняння країн", compare_subtitle: "Оберіть дві країни, щоб побачити різницю",
    compare_btn: "Порівняти", compare_select1: "-- Оберіть країну --", compare_select2: "-- Оберіть країну --",
    compare_prop: "Властивість", compare_capital: "Столиця", compare_population: "Населення", compare_area: "Площа (км²)",
    compare_select1_label: "Перша країна", compare_select2_label: "Друга країна",
    compare_region: "Регіон", compare_subregion: "Субрегіон",
    compare_languages: "Мови", compare_currencies: "Валюта", compare_borders: "Сусіди",
    compare_timezone: "Часовий пояс", compare_calling_code: "Телефонний код",
    compare_tld: "Домен", compare_driving: "Сторона руху",
    compare_driving_left: "Ліва", compare_driving_right: "Права",
    compare_not_found: "Нічого не знайдено",

    quiz_title: "Вгадай прапор", quiz_subtitle: "Перевір свої знання географії",
    quiz_question: "Питання", quiz_of: "з", quiz_score: "Бали:", quiz_streak: "Серія:", quiz_best: "Рекорд:",
    quiz_next: "Наступне питання", quiz_restart: "Грати ще раз", quiz_congrats: "Вітаємо!",
    quiz_result: "Твій результат:", quiz_best_result: "Твій рекорд:",

    about_title: "Про GeoQuest", about_subtitle: "Інтерактивний географічний вебсайт, створений для дослідження країн світу, вивчення географії та перевірки знань.",
    about_mission: "Наша мета", about_features: "Можливості сайту", about_team: "Наша команда", about_team_subtitle: "Троє авторів, які створили цей проєкт",
    mission_1: "Зробити вивчення географії цікавим та захопливим.",
    mission_2: "Допомогти користувачам дізнаватися більше про країни світу.",
    mission_3: "Надати можливість порівнювати держави за різними показниками.",
    mission_4: "Розвивати географічні знання за допомогою інтерактивних вікторин.",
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
    about_desc1: "Любить географію та захоплюється вивченням країн світу, їхньої історії, культури й особливостей.",
    about_desc2: "Любить комп'ютерні ігри, музику та нові знайомства. Цікавиться різними країнами, їхньою культурою та традиціями.",
    about_desc3: "Любить подорожувати, досліджувати культуру різних країн та котів. Зацікавився проєктом завдяки можливості відкривати для себе нове.",

    about_cta: "GeoQuest — відкривай світ, досліджуй країни та пізнавай нове!",
    about_btn: "Почати подорож",

    footer_desc: "Інтерактивний географічний сервіс для дослідження країн світу, порівняння держав та перевірки знань.",
    footer_nav: "Навігація", footer_data: "Дані",
    footer_copy: "© 2026 GeoQuest — відкривай світ без кордонів",
    footer_made: "Зроблено з ❤️ командою GeoQuest"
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

    country_back: "Back to catalog", country_loading: "Loading information...",
    country_capital: "Capital:", country_population: "Population:", country_area: "Area:",
    country_details: "Detailed information", country_subregion: "Subregion",
    country_languages: "Languages", country_currency: "Currency", country_timezone: "Timezone",
    country_calling_code: "Calling code", country_tld: "Domain", country_driving_side: "Driving side",
    country_neighbors: "Neighbors", country_fun_fact: "Fun fact",

    compare_title: "Compare Countries", compare_subtitle: "Choose two countries to see the difference",
    compare_btn: "Compare", compare_select1: "-- Select a country --", compare_select2: "-- Select a country --",
    compare_prop: "Property", compare_capital: "Capital", compare_population: "Population", compare_area: "Area (km²)",
    compare_select1_label: "First country", compare_select2_label: "Second country",
    compare_region: "Region", compare_subregion: "Subregion",
    compare_languages: "Languages", compare_currencies: "Currency", compare_borders: "Neighbors",
    compare_timezone: "Timezone", compare_calling_code: "Calling code",
    compare_tld: "Domain", compare_driving: "Driving side",
    compare_driving_left: "Left", compare_driving_right: "Right",
    compare_not_found: "Nothing found",

    quiz_title: "Guess the Flag", quiz_subtitle: "Test your geography knowledge",
    quiz_question: "Question", quiz_of: "of", quiz_score: "Score:", quiz_streak: "Streak:", quiz_best: "Best:",
    quiz_next: "Next question", quiz_restart: "Play again", quiz_congrats: "Congratulations!",
    quiz_result: "Your result:", quiz_best_result: "Your best:",

    about_title: "About GeoQuest", about_subtitle: "An interactive geography website created to explore countries, learn geography and test knowledge.",
    about_mission: "Our mission", about_features: "Site Features", about_team: "Our Team", about_team_subtitle: "Three authors who created this project",
    mission_1: "Make learning geography interesting and exciting.",
    mission_2: "Help users learn more about countries around the world.",
    mission_3: "Provide an opportunity to compare states by various indicators.",
    mission_4: "Develop geographical knowledge through interactive quizzes.",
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
    about_desc1: "Loves geography and enjoys learning about countries around the world, their history, cultures and unique features.",
    about_desc2: "Enjoys computer games, music and meeting new people. Interested in different countries, their cultures and traditions.",
    about_desc3: "Enjoys travelling, exploring different cultures and cats. Became interested in this project because of the opportunity to discover new things.",

    about_cta: "GeoQuest — discover the world, explore countries and learn new things!",
    about_btn: "Start the journey",

    footer_desc: "An interactive geography service for exploring countries, comparing states and testing knowledge.",
    footer_nav: "Navigation", footer_data: "Data",
    footer_copy: "© 2026 GeoQuest — discover the world without borders",
    footer_made: "Made with ❤️ by the GeoQuest team"
  }
};

// ====== ДОПОМІЖНІ ФУНКЦІЇ ======
function getLang() {
  var lang = localStorage.getItem("geoquest_lang");
  return (lang == null) ? "uk" : lang;
}

function getUaName(c) {
  if (c.translations && c.translations.ukr && c.translations.ukr.common) {
    return c.translations.ukr.common;
  }
  return c.name.common;
}

function getCapital(c) {
  if (c.capital && c.capital.length > 0) return c.capital[0];
  return "—";
}

function getFlag(c) {
  var code = c.cca2 || c.cca3;
  if (!code) return "";
  return "https://flagcdn.com/" + code.toLowerCase() + ".svg";
}

function formatNumber(n) {
  if (n === undefined || n === null || n === "") return "—";
  var num = Number(String(n).replace(/\s+/g, ""));
  if (isNaN(num)) return "—";
  return num.toLocaleString("uk-UA");
}

// ====== ХЕЛПЕРИ ДЛЯ ДАНИХ КРАЇНИ ======
function getLanguagesStr(c) {
  if (c.languages) {
    var arr = [];
    for (var k in c.languages) arr.push(c.languages[k]);
    return arr.join(", ");
  }
  return "—";
}

function getCurrenciesStr(c) {
  if (c.currencies) {
    var arr = [];
    for (var k in c.currencies) {
      var cur = c.currencies[k];
      arr.push(cur.name + (cur.symbol ? " (" + cur.symbol + ")" : ""));
    }
    return arr.join(", ");
  }
  return "—";
}

function getBordersStr(c, all) {
  if (c.borders && c.borders.length > 0) {
    var names = [];
    for (var i = 0; i < c.borders.length; i++) {
      var neighbor = findCountry(all, c.borders[i]);
      if (neighbor) names.push(getUaName(neighbor));
    }
    return names.join(", ") || "—";
  }
  return "—";
}

function getTimezonesStr(c) {
  if (c.timezones && c.timezones.length > 0) return c.timezones.join(", ");
  return "—";
}

function getCallingCodeStr(c) {
  if (c.idd && c.idd.root) {
    var suffix = "";
    if (c.idd.suffixes && c.idd.suffixes.length === 1) suffix = c.idd.suffixes[0];
    return c.idd.root + suffix;
  }
  return "—";
}

function getTLDStr(c) {
  if (c.tld && c.tld.length > 0) return c.tld.join(", ");
  return "—";
}

function getDrivingSideStr(c) {
  var d = translations[getLang()];
  if (c.car && c.car.side) {
    return c.car.side === "right" ? d.compare_driving_right : d.compare_driving_left;
  }
  return "—";
}

// ====== ГАРАНТУЄМО ШРИФТИ ======
function ensureFonts() {
  var head = document.head;
  if (!document.querySelector('link[href*="family=Montserrat"]')) {
    var linkM = document.createElement("link");
    linkM.rel = "stylesheet";
    linkM.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&display=swap";
    head.appendChild(linkM);
  }
  if (!document.querySelector('link[href*="family=Inter"]')) {
    var linkI = document.createElement("link");
    linkI.rel = "stylesheet";
    linkI.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";
    head.appendChild(linkI);
  }
}

// ====== ЗАВАНТАЖЕННЯ КРАЇН ======
function loadCountries(callback) {
  if (countriesList.length > 0) {
    callback(countriesList);
    return;
  }

  var CACHE_KEY = "geoquest_countries_v3";
  var CACHE_TTL = 12 * 60 * 60 * 1000;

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
      loadFallbackCountries()
        .then(function (list) { finalizeList(list, callback); })
        .catch(function (err2) {
          console.warn("Фолбек теж не спрацював:", err2);
          countriesList = backupCountries;
          callback(countriesList);
        });
    });
}

function loadCountriesAsync() {
  return new Promise(function (resolve) {
    loadCountries(resolve);
  });
}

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

function loadFallbackCountries() {
  return Promise.all([
    fetch("https://cdn.jsdelivr.net/gh/mledoze/countries@master/countries.json").then(function (r) { return r.json(); }),
    fetch("https://cdn.jsdelivr.net/npm/country-json@1.1.3/src/country-by-population.json").then(function (r) { return r.json(); }).catch(function () { return []; })
  ]).then(function (results) {
    var mledozeData = results[0];
    var popData = results[1] || [];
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
      if (c.population == null) {
        var eng = (c.name.common || "").toLowerCase().trim();
        if (popMap[eng] != null) c.population = popMap[eng];
        else {
          var alias = NAME_ALIASES[eng];
          if (alias && popMap[alias] != null) c.population = popMap[alias];
        }
      }
      list.push(c);
    }
    mergePopulationFromBackup(list);
    return list;
  });
}

function mergePopulationFromBackup(list) {
  var map = {};
  for (var i = 0; i < backupCountries.length; i++) {
    map[backupCountries[i].cca3] = backupCountries[i];
  }
  for (var j = 0; j < list.length; j++) {
    var b = map[list[j].cca3];
    if (!b) continue;
    if (list[j].population == null && b.population != null) list[j].population = b.population;
    if (list[j].area == null && b.area != null) list[j].area = b.area;
  }
}

function findCountry(list, code) {
  for (var i = 0; i < list.length; i++) {
    if (list[i].cca3 === code) return list[i];
  }
  return null;
}

// ====== ЗАВАНТАЖЕННЯ ФАКТІВ ======
var factsCache = null;

function loadFactsAsync() {
  if (factsCache) return Promise.resolve(factsCache);
  return fetch("facts.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      factsCache = data || {};
      return factsCache;
    })
    .catch(function (err) {
      console.warn("facts.json не завантажено:", err);
      factsCache = {};
      return factsCache;
    });
}

// ====== ПЕРЕКЛАД ======
function translatePage(lang) {
  var dict = translations[lang];
  var items = document.querySelectorAll("[data-translate]");
  for (var i = 0; i < items.length; i++) {
    var key = items[i].getAttribute("data-translate");
    if (dict[key]) items[i].textContent = dict[key];
  }
  var inputs = document.querySelectorAll("[data-translate-placeholder]");
  for (var j = 0; j < inputs.length; j++) {
    var key2 = inputs[j].getAttribute("data-translate-placeholder");
    if (dict[key2]) inputs[j].setAttribute("placeholder", dict[key2]);
  }
}

// ====== ТЕМА І МОВА ======
function applyLang(lang) {
  var dict = translations[lang];
  var langBtn = document.getElementById("langToggle");
  var keys = ["nav_home", "nav_countries", "nav_compare", "nav_quiz", "nav_about"];
  var links = document.querySelectorAll(".main-nav .nav-link");
  for (var i = 0; i < links.length; i++) {
    if (keys[i]) links[i].textContent = dict[keys[i]];
  }
  if (langBtn) langBtn.textContent = (lang === "uk") ? "EN" : "UA";
  translatePage(lang);
  if (document.getElementById("popularCountries")) initHome();
  if (document.getElementById("catalogGrid")) initCatalog();
  if (document.getElementById("countryContent")) initCountry();
  var results = document.getElementById("compareResults");
  if (results && results.innerHTML.trim() !== "") initCompare();
}

function initSettings() {
  var theme = localStorage.getItem("geoquest_theme") || "light";
  document.body.setAttribute("data-theme", theme);
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.innerHTML = (theme === "light") ? "🌙" : "☀️";
    themeBtn.onclick = function () {
      var next = (document.body.getAttribute("data-theme") === "light") ? "dark" : "light";
      document.body.setAttribute("data-theme", next);
      localStorage.setItem("geoquest_theme", next);
      themeBtn.innerHTML = (next === "light") ? "🌙" : "☀️";
    };
  }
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

// ====== МЕНЮ ======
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

// ====== АКТИВНИЙ ПУНКТ МЕНЮ ======
function setActiveNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav-link");
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
    if (links[i].getAttribute("href") === path) links[i].classList.add("active");
  }
}

// ====== АНІМАЦІЯ ЦИФР ======
function animateNumbersOnHomePage() {
  var numbers = document.querySelectorAll(".stat-number");
  for (var i = 0; i < numbers.length; i++) runCounter(numbers[i]);
}

function runCounter(el) {
  var target = Number(el.dataset.count);
  if (!target) return;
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

// ====== SCROLL-АНИМАЦІЇ ======
function initScrollAnimations() {
  var els = document.querySelectorAll(".why-card, .cta-inner, .section-head, .catalog-card, .country-card");
  if (els.length === 0) return;
  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.style.opacity = "1";
        entries[i].target.style.transform = "translateY(0) scale(1)";
        observer.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.1 });
  for (var j = 0; j < els.length; j++) {
    els[j].style.opacity = "0";
    els[j].style.transform = "translateY(30px) scale(0.96)";
    els[j].style.transition = "opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)";
    els[j].style.transitionDelay = (j * 0.05) + "s";
    observer.observe(els[j]);
  }
}

// ====== ГОЛОВНА ======
function initHome() {
  var grid = document.getElementById("popularCountries");
  if (!grid) return;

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

    // ===== ЖИВИЙ ПОШУК =====
    var form = document.getElementById("searchForm");
    var input = document.getElementById("searchInput");
    var results = document.getElementById("searchResults");

    if (input && results) {
      if (form) form.onsubmit = function (e) { e.preventDefault(); };

      var wrap = input.closest(".search-input-wrap");
      if (wrap && !wrap.querySelector(".search-clear-btn")) {
        var clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "search-clear-btn";
        clearBtn.setAttribute("aria-label", "Очистити");
        clearBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        clearBtn.style.display = "none";
        clearBtn.onclick = function () {
          input.value = "";
          clearBtn.style.display = "none";
          input.focus();
          showHint();
        };
        wrap.appendChild(clearBtn);
      }

      var activeIndex = -1;
      var debounceTimer;

      function highlightMatch(text, query) {
        if (!query) return text;
        var escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        var re = new RegExp("(" + escaped + ")", "ig");
        return text.replace(re, '<mark class="search-highlight">$1</mark>');
      }

      function showHint() {
        activeIndex = -1;
        results.innerHTML = '<p class="search-message search-hint"><i class="fa-solid fa-lightbulb"></i> Почніть вводити назву країни — результати з\'являться автоматично</p>';
      }

      function renderResults(text) {
        activeIndex = -1;
        text = text.trim();
        if (text === "") { showHint(); return; }
        var lower = text.toLowerCase();
        var out = "";
        var found = 0;
        for (var k = 0; k < all.length; k++) {
          var name = getUaName(all[k]);
          var nameLower = name.toLowerCase();
          var nameEn = (all[k].name.common || "").toLowerCase();
          if (nameLower.includes(lower) || nameEn.includes(lower)) {
            found++;
            out += '<a href="country.html?code=' + all[k].cca3 + '" class="search-result-item" style="animation-delay:' + (found * 0.04) + 's">';
            out += '<img src="' + getFlag(all[k]) + '" alt="' + name + '">';
            out += '<div class="info"><div class="name">' + highlightMatch(name, text) + '</div>';
            out += '<div class="capital">' + getCapital(all[k]) + '</div></div>';
            out += '<i class="fa-solid fa-chevron-right go"></i>';
            out += '</a>';
            if (found >= 12) break;
          }
        }
        if (found === 0) {
          results.innerHTML = '<p class="search-message"><i class="fa-solid fa-face-frown"></i> Нічого не знайдено за запитом «' + text + '». Спробуйте іншу назву.</p>';
        } else {
          var countText = (found === 12) ? "Показано перші 12 результатів" : "Знайдено: " + found;
          results.innerHTML = '<div class="search-results-count">' + countText + '</div>' + out;
        }
      }

      function updateActive(items) {
        for (var i = 0; i < items.length; i++) {
          items[i].classList.toggle("active", i === activeIndex);
        }
        if (activeIndex >= 0 && items[activeIndex]) {
          items[activeIndex].scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }

      input.oninput = function () {
        var clear = wrap && wrap.querySelector(".search-clear-btn");
        if (clear) clear.style.display = input.value.trim() ? "inline-flex" : "none";
        clearTimeout(debounceTimer);
        var val = input.value;
        if (val.trim() !== "") {
          results.innerHTML = '<div class="search-loading"><div class="spinner"></div><span>Шукаємо...</span></div>';
        }
        debounceTimer = setTimeout(function () { renderResults(val); }, 180);
      };

      input.onkeydown = function (e) {
        var items = results.querySelectorAll(".search-result-item");
        if (items.length === 0) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          activeIndex = (activeIndex + 1) % items.length;
          updateActive(items);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          activeIndex = (activeIndex - 1 + items.length) % items.length;
          updateActive(items);
        } else if (e.key === "Enter") {
          e.preventDefault();
          var target = (activeIndex >= 0 && items[activeIndex]) ? items[activeIndex] : items[0];
          if (target) target.click();
        } else if (e.key === "Escape") {
          input.value = "";
          if (wrap) {
            var cb = wrap.querySelector(".search-clear-btn");
            if (cb) cb.style.display = "none";
          }
          showHint();
        }
      };

      if (input.value.trim() !== "") renderResults(input.value);
      else showHint();
    }
  });
}

// ====== КАТАЛОГ ======
function initCatalog() {
  var grid = document.getElementById("catalogGrid");
  if (!grid) return;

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
        if (nameOk && regionOk) list.push(c);
      }
      if (sortType === "name-asc") list.sort(function (a, b) { return getUaName(a).localeCompare(getUaName(b), "uk"); });
      if (sortType === "name-desc") list.sort(function (a, b) { return getUaName(b).localeCompare(getUaName(a), "uk"); });
      if (sortType === "pop-desc") list.sort(function (a, b) { return (b.population || 0) - (a.population || 0); });
      if (sortType === "pop-asc") list.sort(function (a, b) { return (a.population || 0) - (b.population || 0); });

      var html = "";
      for (var j = 0; j < list.length; j++) {
        var country = list[j];
        html += '<article class="catalog-card">';
        html += '<img src="' + getFlag(country) + '" class="catalog-flag">';
        html += '<div class="catalog-info">';
        html += '<h3 class="catalog-name">' + getUaName(country) + '</h3>';
        html += '<p class="catalog-region">' + (country.region || "—") + '</p>';
        html += '<div class="catalog-details">';
        html += '<span><i class="fa-solid fa-city"></i>' + getCapital(country) + '</span>';
        html += '<span><i class="fa-solid fa-users"></i>' + formatNumber(country.population) + '</span>';
        html += '</div>';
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

// ====== СТОРІНКА КРАЇНИ ======
function initCountry() {
  var box = document.getElementById("countryContent");
  if (!box) return;

  var code = new URLSearchParams(window.location.search).get("code");
  if (!code) { box.innerHTML = "<h2>Країну не вибрано</h2>"; return; }

  Promise.all([loadCountriesAsync(), loadFactsAsync()]).then(function (results) {
    var all = results[0];
    var facts = results[1];
    var c = findCountry(all, code);
    if (!c) { box.innerHTML = "<h2>Помилка</h2>"; return; }
    renderCountryPage(box, c, all, facts);
  });
}

function renderCountryPage(box, c, all, facts) {
  var lang = getLang();
  var dict = translations[lang];

  function infoRow(label, value) {
    return '<div class="info-item"><span class="label">' + label + '</span><span class="value">' + value + '</span></div>';
  }
  function infoCard(icon, label, value) {
    return '<div class="info-card">' +
      '<div class="info-card-icon"><i class="fa-solid ' + icon + '"></i></div>' +
      '<div class="info-card-body">' +
        '<span class="info-card-label">' + label + '</span>' +
        '<span class="info-card-value">' + value + '</span>' +
      '</div>' +
    '</div>';
  }

  // HERO: прапор + назва + 4 базові факти
  var html = '<div class="country-hero">';
  html += '<div class="country-flag-large"><img src="' + getFlag(c) + '" alt="' + getUaName(c) + '"></div>';
  html += '<div class="country-titles">';
  html += '<h1>' + getUaName(c) + '</h1>';
  html += '<h2>' + (c.name.common || '') + '</h2>';
  html += '<span class="country-region-badge">' + (c.region || '—') + '</span>';
  html += '<div class="country-grid-info">';
  html += infoRow(dict.country_capital, getCapital(c));
  html += infoRow(dict.country_population, formatNumber(c.population));
  html += infoRow(dict.country_area, formatNumber(c.area) + ' км²');
  html += infoRow(dict.country_subregion, c.subregion || '—');
  html += '</div>';
  html += '</div>';
  html += '</div>';

  // РОЗШИРЕНА ІНФОРМАЦІЯ (6 карток)
  html += '<div class="country-extra-section">';
  html += '<h3 class="country-section-title"><i class="fa-solid fa-circle-info"></i> ' + dict.country_details + '</h3>';
  html += '<div class="country-info-grid">';
  html += infoCard("fa-language", dict.country_languages, getLanguagesStr(c));
  html += infoCard("fa-coins", dict.country_currency, getCurrenciesStr(c));
  html += infoCard("fa-clock", dict.country_timezone, getTimezonesStr(c));
  html += infoCard("fa-phone", dict.country_calling_code, getCallingCodeStr(c));
  html += infoCard("fa-globe", dict.country_tld, getTLDStr(c));
  html += infoCard("fa-car", dict.country_driving_side, getDrivingSideStr(c));
  html += '</div>';
  html += '</div>';

  // СУСІДИ
  if (c.borders && c.borders.length > 0) {
    html += '<div class="neighbors-section">';
    html += '<h3 class="country-section-title"><i class="fa-solid fa-map-location-dot"></i> ' + dict.country_neighbors + ' <span class="neighbors-count">(' + c.borders.length + ')</span></h3>';
    html += '<div class="neighbors-list">';
    var sortedBorders = c.borders.slice().sort(function (a, b) {
      var na = findCountry(all, a);
      var nb = findCountry(all, b);
      if (!na || !nb) return 0;
      return getUaName(na).localeCompare(getUaName(nb), "uk");
    });
    for (var i = 0; i < sortedBorders.length; i++) {
      var nb = findCountry(all, sortedBorders[i]);
      if (nb) {
        html += '<a href="country.html?code=' + nb.cca3 + '" class="neighbor-chip">';
        html += '<img src="' + getFlag(nb) + '" alt="" class="neighbor-flag">';
        html += '<span>' + getUaName(nb) + '</span>';
        html += '</a>';
      }
    }
    html += '</div>';
    html += '</div>';
  }

  // ЦІКАВИЙ ФАКТ (з facts.json)
  var factData = facts[c.cca3];
  var factText = "";
  if (factData) {
    if (typeof factData === "string") {
      factText = factData;
    } else if (factData[lang]) {
      factText = factData[lang];
    } else if (factData.uk) {
      factText = factData.uk;
    }
  }
  if (factText) {
    html += '<div class="country-fact-section">';
    html += '<div class="fact-card">';
    html += '<div class="fact-icon"><i class="fa-solid fa-lightbulb"></i></div>';
    html += '<div class="fact-body">';
    html += '<h3 class="fact-title">' + dict.country_fun_fact + '</h3>';
    html += '<p class="fact-text">' + factText + '</p>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
  }

  box.innerHTML = html;
}

// ====== ПОБУДОВА ТАБЛИЦІ ПОРІВНЯННЯ ======
function buildCompareTable(c1, c2, all) {
  var d = translations[getLang()];
  var html = '<table class="comparison-table">';

  html += '<thead><tr>';
  html += '<th>' + d.compare_prop + '</th>';
  html += '<th><div class="th-inner"><img class="flag-mini" src="' + getFlag(c1) + '" alt=""><span>' + getUaName(c1) + '</span></div></th>';
  html += '<th><div class="th-inner"><img class="flag-mini" src="' + getFlag(c2) + '" alt=""><span>' + getUaName(c2) + '</span></div></th>';
  html += '</tr></thead><tbody>';

  html += '<tr><td>' + d.compare_capital + '</td><td>' + getCapital(c1) + '</td><td>' + getCapital(c2) + '</td></tr>';
  html += '<tr><td>' + d.compare_region + '</td><td>' + (c1.region || "—") + '</td><td>' + (c2.region || "—") + '</td></tr>';
  html += '<tr><td>' + d.compare_subregion + '</td><td>' + (c1.subregion || "—") + '</td><td>' + (c2.subregion || "—") + '</td></tr>';
  html += '<tr><td>' + d.compare_population + '</td><td>' + formatNumber(c1.population) + '</td><td>' + formatNumber(c2.population) + '</td></tr>';
  html += '<tr><td>' + d.compare_area + '</td><td>' + formatNumber(c1.area) + ' км²</td><td>' + formatNumber(c2.area) + ' км²</td></tr>';
  html += '<tr><td>' + d.compare_languages + '</td><td>' + getLanguagesStr(c1) + '</td><td>' + getLanguagesStr(c2) + '</td></tr>';
  html += '<tr><td>' + d.compare_currencies + '</td><td>' + getCurrenciesStr(c1) + '</td><td>' + getCurrenciesStr(c2) + '</td></tr>';
  html += '<tr><td>' + d.compare_borders + '</td><td>' + getBordersStr(c1, all) + '</td><td>' + getBordersStr(c2, all) + '</td></tr>';
  html += '<tr><td>' + d.compare_timezone + '</td><td>' + getTimezonesStr(c1) + '</td><td>' + getTimezonesStr(c2) + '</td></tr>';
  html += '<tr><td>' + d.compare_calling_code + '</td><td>' + getCallingCodeStr(c1) + '</td><td>' + getCallingCodeStr(c2) + '</td></tr>';
  html += '<tr><td>' + d.compare_tld + '</td><td>' + getTLDStr(c1) + '</td><td>' + getTLDStr(c2) + '</td></tr>';
  html += '<tr><td>' + d.compare_driving + '</td><td>' + getDrivingSideStr(c1) + '</td><td>' + getDrivingSideStr(c2) + '</td></tr>';

  html += '</tbody></table>';
  return html;
}

// ====== SEARCHABLE SELECT КОМПОНЕНТ ======
function createSearchableSelect(container, items, onSelect) {
  var input = container.querySelector(".searchable-input");
  var list = container.querySelector(".searchable-list");
  var hidden = container.querySelector(".searchable-value");
  var arrow = container.querySelector(".select-arrow");
  var currentItems = items.slice();
  var activeIndex = -1;

  function setItems(newItems) {
    currentItems = newItems.slice();
    if (hidden.value) {
      var found = currentItems.filter(function (i) { return i.value === hidden.value; })[0];
      if (found) input.value = found.label;
    }
  }

  function renderList(filter) {
    var text = (filter || "").toLowerCase().trim();
    list.innerHTML = "";
    activeIndex = -1;
    for (var i = 0; i < currentItems.length; i++) {
      var item = currentItems[i];
      if (text && item.label.toLowerCase().indexOf(text) === -1) continue;
      var div = document.createElement("div");
      div.className = "searchable-item";
      if (item.value === hidden.value) div.classList.add("selected");
      div.innerHTML = '<img class="searchable-flag" src="' + item.flag + '" alt=""><span>' + item.label + '</span>';
      div.setAttribute("data-value", item.value);
      div.setAttribute("data-label", item.label);
      div.onclick = function () {
        var val = this.getAttribute("data-value");
        var lbl = this.getAttribute("data-label");
        selectItem(val, lbl);
      };
      list.appendChild(div);
    }
    if (list.children.length === 0) {
      var empty = document.createElement("div");
      empty.className = "searchable-empty";
      empty.textContent = (translations[getLang()].compare_not_found) || "Нічого не знайдено";
      list.appendChild(empty);
    }
  }

  function selectItem(val, label) {
    hidden.value = val;
    input.value = label;
    container.classList.remove("open");
    if (onSelect) onSelect(val);
  }

  function resetInputToSelection() {
    if (!hidden.value) {
      input.value = "";
    } else {
      var found = currentItems.filter(function (i) { return i.value === hidden.value; })[0];
      input.value = found ? found.label : "";
    }
  }

  input.onfocus = function () {
    container.classList.add("open");
    setTimeout(function () { input.select(); }, 0);
    var filter = "";
    if (input.value) {
      var selected = currentItems.filter(function (i) { return i.value === hidden.value; })[0];
      if (!selected || input.value !== selected.label) filter = input.value;
    }
    renderList(filter);
  };

  input.oninput = function () {
    hidden.value = "";
    container.classList.add("open");
    renderList(input.value);
    if (onSelect) onSelect("");
  };

  input.onkeydown = function (e) {
    var options = list.querySelectorAll(".searchable-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, options.length - 1);
      highlight(options);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      highlight(options);
    } else if (e.key === "Enter") {
      e.preventDefault();
      var target = options[activeIndex] || options[0];
      if (target) target.click();
    } else if (e.key === "Escape") {
      container.classList.remove("open");
      resetInputToSelection();
    }
  };

  input.onblur = function () {
    setTimeout(function () {
      if (!container.classList.contains("open")) return;
      container.classList.remove("open");
      resetInputToSelection();
    }, 120);
  };

  function highlight(options) {
    for (var i = 0; i < options.length; i++) {
      options[i].classList.toggle("active", i === activeIndex);
      if (i === activeIndex) options[i].scrollIntoView({ block: "nearest" });
    }
  }

  arrow.onclick = function (e) {
    e.stopPropagation();
    if (container.classList.contains("open")) {
      container.classList.remove("open");
      resetInputToSelection();
    } else {
      input.focus();
    }
  };

  return {
    setItems: setItems,
    getValue: function () { return hidden.value; },
    setValue: function (val) {
      var found = currentItems.filter(function (i) { return i.value === val; })[0];
      if (found) {
        hidden.value = val;
        input.value = found.label;
      }
    }
  };
}

// ====== ПОРІВНЯННЯ ======
var compareInitialized = false;

function initCompare() {
  var s1Container = document.getElementById("country1Select");
  var s2Container = document.getElementById("country2Select");
  var btn = document.getElementById("compareBtn");
  var res = document.getElementById("compareResults");
  if (!s1Container || !s2Container || !btn) return;
  if (res) res.style.display = "block";

  loadCountries(function (all) {
    var items = all.map(function (c) {
      return { value: c.cca3, label: getUaName(c), flag: getFlag(c) };
    });

    if (compareInitialized) {
      if (s1Container._ctrl) s1Container._ctrl.setItems(items);
      if (s2Container._ctrl) s2Container._ctrl.setItems(items);
      if (res && res.innerHTML.trim() !== "" && s1Container._ctrl && s2Container._ctrl) {
        var c1 = findCountry(all, s1Container._ctrl.getValue());
        var c2 = findCountry(all, s2Container._ctrl.getValue());
        if (c1 && c2) res.innerHTML = buildCompareTable(c1, c2, all);
      }
      return;
    }
    compareInitialized = true;

    var ctrl1, ctrl2;
    function refreshButton() {
      var v1 = ctrl1.getValue();
      var v2 = ctrl2.getValue();
      btn.disabled = !(v1 && v2 && v1 !== v2);
    }

    ctrl1 = createSearchableSelect(s1Container, items, refreshButton);
    ctrl2 = createSearchableSelect(s2Container, items, refreshButton);
    s1Container._ctrl = ctrl1;
    s2Container._ctrl = ctrl2;

    btn.onclick = function () {
      var c1 = findCountry(all, ctrl1.getValue());
      var c2 = findCountry(all, ctrl2.getValue());
      if (!c1 || !c2) return;
      if (res) {
        res.style.display = "block";
        res.classList.remove("compare-results");
        void res.offsetWidth;
        res.classList.add("compare-results");
        res.innerHTML = buildCompareTable(c1, c2, all);
      }
    };

    refreshButton();
  });
}

// ====== ВІКТОРИНА ======
function initQuiz() {
  var opts = document.getElementById("quizOptions");
  if (!opts) return;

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
    var best = Number(localStorage.getItem("geoquest_best")) || 0;
    bestTxt.innerText = best;

    function randomCountry() {
      return all[Math.floor(Math.random() * all.length)];
    }

    function checkAnswer(button, answer) {
      for (var i = 0; i < opts.children.length; i++) opts.children[i].disabled = true;
      if (answer === correctName) {
        button.classList.add("correct");
        msg.innerText = "Правильно! 🎉";
        msg.className = "quiz-message success";
        score++;
        streak++;
        scoreTxt.innerText = score;
        streakTxt.innerText = streak;
      } else {
        button.classList.add("wrong");
        msg.innerText = "Неправильно. Це " + correctName;
        msg.className = "quiz-message error";
        streak = 0;
        streakTxt.innerText = 0;
        for (var j = 0; j < opts.children.length; j++) {
          if (opts.children[j].innerText === correctName) opts.children[j].classList.add("correct");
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
      qNum++;
      currTxt.innerText = qNum;
      msg.innerText = "";
      msg.className = "quiz-message";
      nextBtn.style.display = "none";
      opts.innerHTML = "";

      var c = randomCountry();
      correctName = getUaName(c);
      flag.innerHTML = '<img src="' + getFlag(c) + '" style="width:100%; object-fit:contain;">';

      var variants = [correctName];
      while (variants.length < 4) {
        var randomName = getUaName(randomCountry());
        if (!variants.includes(randomName)) variants.push(randomName);
      }
      variants.sort(function () { return Math.random() - 0.5; });
      for (var i = 0; i < variants.length; i++) makeButton(variants[i]);
    }

    function makeButton(text) {
      var b = document.createElement("button");
      b.className = "quiz-option";
      b.innerText = text;
      b.onclick = function () { checkAnswer(b, text); };
      opts.appendChild(b);
    }

    nextBtn.onclick = nextQuestion;
    restartBtn.onclick = function () {
      score = 0; qNum = 0; streak = 0;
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
    btn.classList.toggle("visible", window.scrollY > 400);
  });
  btn.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
}

// ====== PAGE LOADER ======
function initPageLoader() {
  var loader = document.getElementById("pageLoader");
  var loaderLogo = document.getElementById("loaderLogo");
  if (!loader) return;
  if (sessionStorage.getItem("geoquest_loader_shown") === "true") {
    loader.classList.add("hidden");
    loader.style.display = "none";
    return;
  }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("page-loading");
  var safety = setTimeout(function () {
    document.body.classList.remove("page-loading");
    if (loader) loader.style.display = "none";
  }, 5000);

  setTimeout(function () {
    var headerLogo = document.querySelector(".site-header .logo");
    if (reduceMotion || !headerLogo || !loaderLogo) {
      clearTimeout(safety);
      document.body.classList.remove("page-loading");
      loader.classList.add("hidden");
      sessionStorage.setItem("geoquest_loader_shown", "true");
      setTimeout(function () { loader.style.display = "none"; }, 450);
      return;
    }
    var startRect = loaderLogo.getBoundingClientRect();
    var naturalWidth = loaderLogo.offsetWidth || startRect.width || 1;
    var naturalHeight = loaderLogo.offsetHeight || startRect.height || 1;
    var initialScale = startRect.width / naturalWidth;
    var targetRect = headerLogo.getBoundingClientRect();
    var startCX = startRect.left + startRect.width / 2;
    var startCY = startRect.top + startRect.height / 2;
    var targetCX = targetRect.left + targetRect.width / 2;
    var targetCY = targetRect.top + targetRect.height / 2;
    var dx = targetCX - startCX;
    var dy = targetCY - startCY;
    var sx = targetRect.width / naturalWidth;
    var sy = targetRect.height / naturalHeight;
    loader.classList.add("flying");
    var anim = loaderLogo.animate(
      [
        { transform: "translate(0px, 0px) scale(" + initialScale + ")" },
        { transform: "translate(" + dx + "px, " + dy + "px) scale(" + sx + ", " + sy + ")" }
      ],
      { duration: 850, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
    );
    anim.onfinish = function () {
      clearTimeout(safety);
      document.body.classList.remove("page-loading");
      loader.style.display = "none";
      sessionStorage.setItem("geoquest_loader_shown", "true");
    };
  }, 2000);
}

// ====== ЗАПУСК ======
document.addEventListener("DOMContentLoaded", function () {
  ensureFonts();
  initPageLoader();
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