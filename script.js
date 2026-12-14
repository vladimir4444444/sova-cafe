// 1. ПЕРЕВОДЫ. Слева ключ (как в data-i18n), справа текст.
const texts = {
  ru: {
    pageTitle: "Сова: ночное кафе",
    name: "Сова",
    navMenu: "Меню",
    navVisit: "Как найти",
    open: "Сейчас открыто, ждём до 06:00",
    closed: "Сейчас закрыто, откроемся в 20:00",
    heroTitle: "Кофе для тех, кто не спит",
    heroText: "Горячая еда, крепкий кофе и тихий столик. Открыты каждую ночь с 20:00 до 06:00.",
    heroButton: "Посмотреть меню",
    menuTitle: "Меню",
    drinks: "Напитки",
    americano: "Американо",
    latte: "Латте",
    raf: "Раф с ванилью",
    tea: "Чай с облепихой",
    food: "Еда",
    borsch: "Борщ со сметаной",
    pelmeni: "Пельмени",
    syrniki: "Сырники с вареньем",
    honeycake: "Медовик",
    visitTitle: "Как найти",
    addressLabel: "Адрес",
    address: "Здесь будет адрес кафе",
    hoursLabel: "Часы работы",
    hours: "Каждый день, 20:00–06:00",
    phoneLabel: "Телефон",
    phone: "Здесь будет телефон",
    footer: "Учебный пример. Такого кафе не существует."
  },
  ko: {
    pageTitle: "부엉이: 심야 카페",
    name: "부엉이",
    navMenu: "메뉴",
    navVisit: "오시는 길",
    open: "영업 중, 06:00까지",
    closed: "영업 종료, 20:00에 문을 엽니다",
    heroTitle: "잠들지 않는 사람들을 위한 커피",
    heroText: "따뜻한 음식과 진한 커피, 조용한 자리가 있습니다. 매일 밤 20:00부터 06:00까지 영업합니다.",
    heroButton: "메뉴 보기",
    menuTitle: "메뉴",
    drinks: "음료",
    americano: "아메리카노",
    latte: "카페 라떼",
    raf: "바닐라 라프 커피",
    tea: "산자나무 열매차",
    food: "음식",
    borsch: "사워크림을 곁들인 보르시",
    pelmeni: "펠메니 (러시아식 만두)",
    syrniki: "잼을 곁들인 시르니키 (치즈 팬케이크)",
    honeycake: "메도빅 (꿀 케이크)",
    visitTitle: "오시는 길",
    addressLabel: "주소",
    address: "카페 주소가 들어갈 자리입니다",
    hoursLabel: "영업시간",
    hours: "매일 20:00–06:00",
    phoneLabel: "전화",
    phone: "전화번호가 들어갈 자리입니다",
    footer: "연습용 예시 사이트입니다. 실제로 존재하지 않는 카페입니다."
  },
  en: {
    pageTitle: "Sova: late-night café",
    name: "Sova",
    navMenu: "Menu",
    navVisit: "Find us",
    open: "Open now, until 06:00",
    closed: "Closed now, opening at 20:00",
    heroTitle: "Coffee for people who are still awake",
    heroText: "Hot food, strong coffee and a quiet table. Open every night from 20:00 to 06:00.",
    heroButton: "See the menu",
    menuTitle: "Menu",
    drinks: "Drinks",
    americano: "Americano",
    latte: "Latte",
    raf: "Vanilla raf coffee",
    tea: "Sea buckthorn tea",
    food: "Food",
    borsch: "Borscht with sour cream",
    pelmeni: "Pelmeni dumplings",
    syrniki: "Syrniki (cheese pancakes) with jam",
    honeycake: "Honey cake",
    visitTitle: "Find us",
    addressLabel: "Address",
    address: "The café address goes here",
    hoursLabel: "Hours",
    hours: "Every day, 20:00–06:00",
    phoneLabel: "Phone",
    phone: "The phone number goes here",
    footer: "Sample project. This café does not exist."
  }
};

let currentLang = "ru";

// 2. ОТКРЫТО ИЛИ ЗАКРЫТО. Час берём по Сеулу, где бы ни был посетитель.
function isOpen(hour) {
  return hour >= 20 || hour < 6; // || означает «или»
}

function showStatus() {
  const hour = Number(new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul", hour: "numeric", hourCycle: "h23"
  }).format(new Date()));

  const status = document.getElementById("status");
  const open = isOpen(hour);
  status.textContent = open ? texts[currentLang].open : texts[currentLang].closed;
  status.classList.toggle("open", open);
  status.hidden = false;
}

// 3. СМЕНА ЯЗЫКА. Находим все метки и подставляем нужный текст.
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = texts[lang].pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = texts[lang][element.dataset.i18n];
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });

  showStatus();
}

// 4. ЗАПУСК. Следим за кнопками и помним выбранный язык.
document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("lang", button.dataset.lang); } catch { /* память браузера отключена */ }
  });
});

let savedLang = null;
try { savedLang = localStorage.getItem("lang"); } catch { /* память браузера отключена */ }

// Язык для нового посетителя: берём первые две буквы языка браузера ("ko-KR" → "ko").
// Если такого перевода нет, показываем английский.
function pickLanguage(browserLang) {
  const short = (browserLang || "").slice(0, 2).toLowerCase();
  return Object.hasOwn(texts, short) ? short : "en";
}

// Сначала смотрим, выбирал ли человек язык кнопкой. Если нет, решает браузер.
setLanguage(Object.hasOwn(texts, savedLang ?? "") ? savedLang : pickLanguage(navigator.language));
setInterval(showStatus, 60000); // раз в минуту проверяем время
