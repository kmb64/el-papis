const translations = {
  en: {
    tagline: "We fu*cking love tacos",
    viewMenu: "View menu",
    aboutTitle: "About",
    aboutText: "Handpressed tacos specialising in fish, chicken, beef, prawns and pork.",
    menuTitle: "Menu",
    item1: "Birria beef short rib",
    item2: "Papis special prawns",
    visitTitle: "Visit",
    findUs: "Find us",
    hours: "Hours",
    sayHola: "Say hola",
    description: "El Papis — handpressed tacos specialising in fish, chicken, beef, prawns and pork.",
  },
  es: {
    tagline: "Amamos los p*tos tacos",
    viewMenu: "Ver menú",
    aboutTitle: "Nosotros",
    aboutText: "Tacos prensados a mano, especializados en pescado, pollo, res, camarones y cerdo.",
    menuTitle: "Menú",
    item1: "Birria de costilla de res",
    item2: "Camarones especiales de Papis",
    visitTitle: "Visítanos",
    findUs: "Dónde estamos",
    hours: "Horario",
    sayHola: "Di hola",
    description: "El Papis — tacos prensados a mano, especializados en pescado, pollo, res, camarones y cerdo.",
  },
};

const STORAGE_KEY = "el-papis-lang";
const buttons = document.querySelectorAll("[data-lang]");

function setLang(lang) {
  if (!translations[lang]) lang = "en";
  const t = translations[lang];

  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });
  document.querySelector('meta[name="description"]').content = t.description;
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: ignore */ }
}

buttons.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

// Remembered choice wins; otherwise English (the HTML default).
let saved = null;
try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
if (saved && saved !== "en") setLang(saved);

document.getElementById("year").textContent = new Date().getFullYear();
