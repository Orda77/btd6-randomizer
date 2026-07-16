(() => {
const { CATEGORY_COLORS, CATEGORY_LABELS, HEROES, TOWERS } = globalThis.BTD6_DATA;
const {
  DEFAULT_TOWER_SLOTS,
  MAX_TOWER_SLOTS,
  MIN_TOWER_SLOTS,
  createLoadout,
  createPool,
  sampleUnique,
} = globalThis.BTD6_ROULETTE;

const I18N = Object.freeze({
  en: Object.freeze({
    pageTitle: "BTD6 Randomizer — Bloons TD 6 Hero & Tower Roulette",
    metaDescription: "Free BTD6 hero and tower randomizer for Bloons TD 6 challenges. Generate one hero and up to ten towers with filters and rerolls.",
    homeLabel: "BTD6 Randomizer — home",
    rosterVersionTitle: "Roster version",
    rosterLabel: "Roster v55",
    languageLabel: "Language",
    challengeGenerator: "CHALLENGE GENERATOR",
    headingLine1: "Build a random",
    headingLine2: "monkey squad",
    introLine1: "One hero. 1–10 towers. Your rules.",
    introLine2: "The rest is up to your strategy.",
    poolSummaryLabel: "Randomizer pool summary",
    heroesLabel: "heroes",
    towersLabel: "towers",
    categoriesLabel: "categories",
    loadoutLabel: "Randomly selected squad",
    yourHero: "YOUR HERO",
    hero: "HERO",
    noDuplicates: "NO DUPLICATES",
    noDuplicatesLabel: "Prevent duplicate towers",
    tower: "TOWER",
    rerollHero: "Reroll hero",
    rerollTower: "Reroll tower {number}",
    removeTower: "Remove tower slot {number}",
    addTower: "ADD TOWER",
    addTowerLabel: "Add another tower slot",
    slotCounter: "{count} of {max} slots in use",
    minimumSlots: "At least 1 tower slot is required.",
    maximumSlots: "The maximum is 10 tower slots.",
    uniquePoolRequired: "Enable at least {towerCount} in the filter before turning on No duplicates.",
    noUniqueTowerAvailable: "No unused tower is available. Enable more towers or allow duplicates.",
    noHeroAlternative: "No other active hero is available for reroll.",
    noTowerAlternative: "No other active tower is available for reroll.",
    controlsLabel: "Randomizer controls",
    spin: "SPIN THE ROULETTE",
    newSquad: "Generate a new random squad",
    quickSpin: "quick spin",
    footerDisclaimer: "Unofficial fan project. Bloons TD 6 belongs to Ninja Kiwi.",
    rosterUpdated: "Roster updated for version 55.0",
    githubLink: "VIEW ON GITHUB",
    githubLinkLabel: "View the project on GitHub",
    portraitAlt: "{name} portrait",
    filterButton: "FILTER",
    filterButtonLabel: "Open randomizer filters",
    settingsButton: "SETTINGS",
    settingsButtonLabel: "Open settings",
    settingsTitle: "SETTINGS",
    settingsSubtitle: "Choose your language and the look of the randomizer.",
    closeSettings: "Close settings",
    settingsLanguage: "LANGUAGE",
    settingsLanguageHint: "Select the interface language.",
    settingsBackground: "BACKGROUND",
    settingsBackgroundHint: "Choose one of four background styles.",
    backgroundDefault: "STANDARD",
    backgroundAdora: "ADORA'S TEMPLE",
    backgroundEncrypted: "ENCRYPTED",
    backgroundMeadow: "MONKEY MEADOW",
    selectBackgroundDefault: "Use standard background",
    selectBackgroundAdora: "Use Adora's Temple background",
    selectBackgroundEncrypted: "Use Encrypted background",
    selectBackgroundMeadow: "Use Monkey Meadow background",
    settingsSavedHint: "Changes are saved automatically.",
    filterTitle: "RANDOMIZER POOL",
    filterSubtitle: "Choose which heroes and towers are allowed to appear.",
    closeFilters: "Close filters",
    filterHeroes: "HEROES",
    filterTowers: "TOWERS",
    heroesInPool: "heroes in pool",
    towersInPool: "towers in pool",
    resetFilters: "RESET ALL",
    done: "DONE",
    minimumNoticeUnique: "Keep at least 1 hero and {towerCount} active while No duplicates is on.",
    minimumNoticeDuplicates: "Keep at least 1 hero and 1 tower active.",
    minimumHero: "At least one hero must remain active.",
    minimumTowers: "At least {towerCount} must remain active with the current rules.",
    excludeItem: "Exclude {name} from the randomizer",
    includeItem: "Include {name} in the randomizer",
  }),
  ru: Object.freeze({
    pageTitle: "BTD6 Randomizer — Рандомайзер героев и башен Bloons TD 6",
    metaDescription: "Рандомайзер героев и башен BTD6: создайте случайный отряд из одного героя и до десяти башен с фильтрами и перевыбором.",
    homeLabel: "BTD6 Randomizer — на главную",
    rosterVersionTitle: "Версия состава персонажей",
    rosterLabel: "Состав v55",
    languageLabel: "Выбор языка",
    challengeGenerator: "ГЕНЕРАТОР ИСПЫТАНИЙ",
    headingLine1: "Собери случайный",
    headingLine2: "отряд обезьян",
    introLine1: "Один герой. От 1 до 10 башен. Твои правила.",
    introLine2: "Остальное зависит только от твоей стратегии.",
    poolSummaryLabel: "Состав пула рулетки",
    heroesLabel: "героев",
    towersLabel: "башен",
    categoriesLabel: "категории",
    loadoutLabel: "Случайно выбранный отряд",
    yourHero: "ТВОЙ ГЕРОЙ",
    hero: "ГЕРОЙ",
    noDuplicates: "БЕЗ ПОВТОРОВ",
    noDuplicatesLabel: "Запретить повторение башен",
    tower: "БАШНЯ",
    rerollHero: "Перевыбрать героя",
    rerollTower: "Перевыбрать башню {number}",
    removeTower: "Удалить слот башни {number}",
    addTower: "ДОБАВИТЬ БАШНЮ",
    addTowerLabel: "Добавить ещё один слот башни",
    slotCounter: "Используется слотов: {count} из {max}",
    minimumSlots: "Нужно оставить минимум 1 слот башни.",
    maximumSlots: "Можно добавить максимум 10 слотов башен.",
    uniquePoolRequired: "Перед включением режима без повторов оставьте в фильтре минимум {towerCount}.",
    noUniqueTowerAvailable: "Свободных уникальных башен нет. Добавьте башни в фильтре или разрешите повторы.",
    noHeroAlternative: "Для перевыбора нет другого активного героя.",
    noTowerAlternative: "Для перевыбора нет другой активной башни.",
    controlsLabel: "Управление рулеткой",
    spin: "КРУТАНУТЬ РУЛЕТКУ",
    newSquad: "Новый случайный отряд",
    quickSpin: "быстрый запуск",
    footerDisclaimer: "Неофициальный фанатский проект. Bloons TD 6 принадлежит Ninja Kiwi.",
    rosterUpdated: "Данные обновлены для версии 55.0",
    githubLink: "ПРОЕКТ НА GITHUB",
    githubLinkLabel: "Открыть страницу проекта на GitHub",
    portraitAlt: "Портрет: {name}",
    filterButton: "ФИЛЬТР",
    filterButtonLabel: "Открыть фильтры рулетки",
    settingsButton: "НАСТРОЙКИ",
    settingsButtonLabel: "Открыть настройки",
    settingsTitle: "НАСТРОЙКИ",
    settingsSubtitle: "Выберите язык и внешний вид рандомайзера.",
    closeSettings: "Закрыть настройки",
    settingsLanguage: "ЯЗЫК",
    settingsLanguageHint: "Выберите язык интерфейса.",
    settingsBackground: "ФОН",
    settingsBackgroundHint: "Выберите один из четырёх вариантов фона.",
    backgroundDefault: "СТАНДАРТНЫЙ",
    backgroundAdora: "ХРАМ АДОРЫ",
    backgroundEncrypted: "ШИФРОВКА",
    backgroundMeadow: "ОБЕЗЬЯНИЙ ЛУГ",
    selectBackgroundDefault: "Использовать стандартный фон",
    selectBackgroundAdora: "Использовать фон Храм Адоры",
    selectBackgroundEncrypted: "Использовать фон Шифровка",
    selectBackgroundMeadow: "Использовать фон Обезьяний луг",
    settingsSavedHint: "Изменения сохраняются автоматически.",
    filterTitle: "ПУЛ РУЛЕТКИ",
    filterSubtitle: "Выберите героев и башни, которые могут выпасть.",
    closeFilters: "Закрыть фильтры",
    filterHeroes: "ГЕРОИ",
    filterTowers: "БАШНИ",
    heroesInPool: "героев в пуле",
    towersInPool: "башен в пуле",
    resetFilters: "СБРОСИТЬ ВСЁ",
    done: "ГОТОВО",
    minimumNoticeUnique: "Оставьте активными минимум 1 героя и {towerCount}, пока включён режим без повторов.",
    minimumNoticeDuplicates: "Оставьте активными минимум 1 героя и 1 башню.",
    minimumHero: "В пуле должен остаться хотя бы один герой.",
    minimumTowers: "При текущих правилах в пуле должно остаться минимум {towerCount}.",
    excludeItem: "Исключить {name} из рулетки",
    includeItem: "Вернуть {name} в рулетку",
  }),
});

const heroCard = document.querySelector("#hero-card");
const heroImage = document.querySelector("#hero-image");
const heroGlyph = document.querySelector("#hero-glyph");
const heroName = document.querySelector("#hero-name");
const heroTitle = document.querySelector("#hero-title");
const towerGrid = document.querySelector("#tower-grid");
const towerHeading = document.querySelector("#tower-heading");
const noDuplicatesToggle = document.querySelector("#no-duplicates-toggle");
const towerRuleMessage = document.querySelector("#tower-rule-message");
const heroRerollButton = document.querySelector("#hero-reroll-button");
const randomizeButton = document.querySelector("#randomize-button");
const confettiLayer = document.querySelector("#confetti");
const languageButtons = [...document.querySelectorAll("[data-language]")];
const metaDescription = document.querySelector('meta[name="description"]');
const heroCount = document.querySelector("#hero-count");
const towerCount = document.querySelector("#tower-count");

const settingsButton = document.querySelector("#settings-button");
const settingsOverlay = document.querySelector("#settings-overlay");
const settingsCloseButton = document.querySelector("#settings-close");
const settingsDoneButton = document.querySelector("#settings-done");
const backgroundOptions = document.querySelector("#background-options");
const backgroundOptionButtons = [...document.querySelectorAll("[data-background-option]")];

const filterButton = document.querySelector("#filter-button");
const filterCountBadge = document.querySelector("#filter-count");
const filterOverlay = document.querySelector("#filter-overlay");
const filterCloseButton = document.querySelector("#filter-close");
const filterDoneButton = document.querySelector("#filter-done");
const filterResetButton = document.querySelector("#filter-reset");
const heroFilterList = document.querySelector("#hero-filter-list");
const towerFilterList = document.querySelector("#tower-filter-list");
const filterHeroCount = document.querySelector("#filter-hero-count");
const filterTowerCount = document.querySelector("#filter-tower-count");
const filterMessage = document.querySelector("#filter-message");

const restoredSettings = readSavedSettings();
let towerSlotCount = restoredSettings.towerSlotCount;
let uniqueTowers = restoredSettings.uniqueTowers;
const restoredFilter = readSavedFilters();
let selectedHeroIds = restoredFilter.heroIds;
let selectedTowerIds = restoredFilter.towerIds;
if (uniqueTowers && selectedTowerIds.size < towerSlotCount) {
  selectedTowerIds = new Set(TOWERS.map(({ id }) => id));
}
let activePool = createPool({ heroIds: selectedHeroIds, towerIds: selectedTowerIds });
let currentLanguage = readSavedLanguage();
let currentBackground = readSavedBackground();
let currentLoadout = null;

function readSavedLanguage() {
  try {
    const savedLanguage = globalThis.localStorage?.getItem("btd6-language");
    if (savedLanguage && I18N[savedLanguage]) return savedLanguage;
  } catch {
    // Some browsers restrict storage for local file URLs.
  }
  return "en";
}

function saveLanguage(language) {
  try {
    globalThis.localStorage?.setItem("btd6-language", language);
  } catch {
    // Language switching still works for the current session.
  }
}

function readSavedBackground() {
  const allowedBackgrounds = new Set(["default", "adora-temple", "encrypted", "monkey-meadow"]);
  try {
    const savedBackground = globalThis.localStorage?.getItem("btd6-background");
    if (savedBackground && allowedBackgrounds.has(savedBackground)) return savedBackground;
  } catch {
    // Some browsers restrict storage for local file URLs.
  }
  return "default";
}

function setBackground(background, { persist = true } = {}) {
  const optionExists = backgroundOptionButtons.some(
    (button) => button.dataset.backgroundOption === background,
  );
  if (!optionExists) return;

  currentBackground = background;
  document.body.dataset.background = background;
  backgroundOptionButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.backgroundOption === background));
  });

  if (!persist) return;
  try {
    globalThis.localStorage?.setItem("btd6-background", background);
  } catch {
    // Background switching still works for the current session.
  }
}

function readSavedSettings() {
  try {
    const saved = JSON.parse(globalThis.localStorage?.getItem("btd6-settings-v1") ?? "null");
    const towerSlotCount = Number(saved?.towerSlotCount);
    if (
      Number.isInteger(towerSlotCount)
      && towerSlotCount >= MIN_TOWER_SLOTS
      && towerSlotCount <= MAX_TOWER_SLOTS
      && typeof saved.uniqueTowers === "boolean"
    ) {
      return { towerSlotCount, uniqueTowers: saved.uniqueTowers };
    }
  } catch {
    // Invalid or unavailable storage falls back to the default rules.
  }

  return { towerSlotCount: DEFAULT_TOWER_SLOTS, uniqueTowers: true };
}

function saveSettings() {
  try {
    globalThis.localStorage?.setItem("btd6-settings-v1", JSON.stringify({
      towerSlotCount,
      uniqueTowers,
    }));
  } catch {
    // Rule changes still work for the current session.
  }
}

function readSavedFilters() {
  const allHeroIds = new Set(HEROES.map(({ id }) => id));
  const allTowerIds = new Set(TOWERS.map(({ id }) => id));

  try {
    const saved = JSON.parse(globalThis.localStorage?.getItem("btd6-filter-v1") ?? "null");
    if (saved && Array.isArray(saved.heroIds) && Array.isArray(saved.towerIds)) {
      const heroIds = new Set(saved.heroIds.filter((id) => allHeroIds.has(id)));
      const towerIds = new Set(saved.towerIds.filter((id) => allTowerIds.has(id)));
      if (heroIds.size >= 1 && towerIds.size >= 1) return { heroIds, towerIds };
    }
  } catch {
    // Invalid or unavailable storage falls back to the complete roster.
  }

  return { heroIds: allHeroIds, towerIds: allTowerIds };
}

function saveFilters() {
  try {
    globalThis.localStorage?.setItem("btd6-filter-v1", JSON.stringify({
      heroIds: [...selectedHeroIds],
      towerIds: [...selectedTowerIds],
    }));
  } catch {
    // Filtering still works for the current session.
  }
}

function t(key) {
  return I18N[currentLanguage][key] ?? I18N.en[key] ?? key;
}

function formatTranslation(key, values) {
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, value),
    t(key),
  );
}

function getItemName(item) {
  return item.names?.[currentLanguage] ?? item.name;
}

function getLoadoutOptions() {
  return { towerCount: towerSlotCount, uniqueTowers };
}

function formatTowerCount(count, { uppercase = false, accusative = false } = {}) {
  let noun;
  if (currentLanguage === "en") {
    noun = count === 1 ? "tower" : "towers";
  } else {
    const lastTwoDigits = count % 100;
    const lastDigit = count % 10;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) noun = "башен";
    else if (lastDigit === 1) noun = accusative ? "башню" : "башня";
    else if (lastDigit >= 2 && lastDigit <= 4) noun = "башни";
    else noun = "башен";
  }

  return `${count} ${uppercase ? noun.toUpperCase() : noun}`;
}

function getTowerHeading() {
  return formatTowerCount(towerSlotCount, { uppercase: true });
}

function getRequiredTowerPoolSize() {
  return uniqueTowers ? towerSlotCount : 1;
}

function getFilterMinimumNotice() {
  return uniqueTowers
    ? formatTranslation("minimumNoticeUnique", {
      towerCount: formatTowerCount(towerSlotCount, { accusative: true }),
    })
    : t("minimumNoticeDuplicates");
}

function setTowerRuleMessage(message = "", isError = false) {
  towerRuleMessage.textContent = message;
  towerRuleMessage.hidden = !message;
  towerRuleMessage.classList.toggle("is-error", isError);
}

function updateLoadoutControls() {
  towerHeading.textContent = getTowerHeading();
  noDuplicatesToggle.setAttribute("aria-pressed", String(uniqueTowers));
  noDuplicatesToggle.classList.toggle("is-active", uniqueTowers);
  noDuplicatesToggle.querySelector("i").textContent = uniqueTowers ? "✓" : "×";
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = t("pageTitle");
  metaDescription.content = t("metaDescription");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });
}

function setLanguage(language, { persist = true } = {}) {
  if (!I18N[language]) return;
  currentLanguage = language;
  applyStaticTranslations();
  if (persist) saveLanguage(language);
  if (currentLoadout) renderLoadout(currentLoadout);
  updateLoadoutControls();
  renderFilterLists();
  updateFilterSummary();
  setFilterMessage(getFilterMinimumNotice());
  setTowerRuleMessage();
}

function secureRandom() {
  if (!globalThis.crypto?.getRandomValues) return Math.random();
  const buffer = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buffer);
  return buffer[0] / 2 ** 32;
}

function portraitMarkup(item) {
  if (!item.image) {
    return `<span class="portrait-glyph" aria-hidden="true">${item.glyph}</span>`;
  }

  const alt = formatTranslation("portraitAlt", { name: getItemName(item) });
  return `<img class="portrait-image" src="${item.image}" alt="${alt}" data-fallback="${item.glyph}" />`;
}

function bindImageFallbacks(container) {
  container.querySelectorAll(".portrait-image[data-fallback]").forEach((image) => {
    image.addEventListener("error", () => {
      const fallback = document.createElement("span");
      fallback.className = "portrait-glyph";
      fallback.setAttribute("aria-hidden", "true");
      fallback.textContent = image.dataset.fallback;
      image.replaceWith(fallback);
    }, { once: true });
  });
}

function towerTemplate(tower, index) {
  const color = CATEGORY_COLORS[tower.category];
  const category = CATEGORY_LABELS[currentLanguage][tower.category];
  const towerNumber = index + 1;
  const rerollLabel = formatTranslation("rerollTower", { number: towerNumber });
  const removeLabel = formatTranslation("removeTower", { number: towerNumber });
  const removeDisabled = towerSlotCount <= MIN_TOWER_SLOTS;
  const towerName = getItemName(tower);

  return `
    <article class="result-card tower-card" data-tower-card-index="${index}" style="--category-color: ${color}">
      <div class="card-topline">
        <span class="card-type"><i class="type-dot"></i> ${category}</span>
        <div class="card-slot-actions">
          <button
            class="card-action"
            type="button"
            data-reroll-tower="${index}"
            aria-label="${rerollLabel}"
            title="${rerollLabel}"
          >↻</button>
          <button
            class="card-action card-action-remove"
            type="button"
            data-remove-tower="${index}"
            aria-label="${removeLabel}"
            title="${removeLabel}"
            ${removeDisabled ? "disabled" : ""}
          >−</button>
          <span class="slot-number">${String(index + 2).padStart(2, "0")}</span>
        </div>
      </div>
      <div class="portrait tower-portrait">
        ${portraitMarkup(tower)}
      </div>
      <div class="card-info">
        <span class="card-kicker">${t("tower")} ${index + 1}</span>
        <h2>${towerName}</h2>
      </div>
    </article>
  `;
}

function addTowerTemplate() {
  if (towerSlotCount >= MAX_TOWER_SLOTS) return "";

  const counter = formatTranslation("slotCounter", {
    count: towerSlotCount,
    max: MAX_TOWER_SLOTS,
  });

  return `
    <button
      class="add-tower-card"
      id="add-tower-slot"
      type="button"
      aria-label="${t("addTowerLabel")}"
    >
      <span class="add-tower-plus" aria-hidden="true">+</span>
      <strong>${t("addTower")}</strong>
      <small>${counter}</small>
    </button>
  `;
}

function renderLoadout(loadout) {
  currentLoadout = loadout;
  const localizedHeroName = getItemName(loadout.hero);
  heroGlyph.textContent = loadout.hero.glyph;
  if (loadout.hero.image) {
    heroImage.src = loadout.hero.image;
    heroImage.alt = formatTranslation("portraitAlt", { name: localizedHeroName });
    heroImage.hidden = false;
    heroGlyph.hidden = true;
  } else {
    heroImage.removeAttribute("src");
    heroImage.alt = "";
    heroImage.hidden = true;
    heroGlyph.hidden = false;
  }
  heroName.textContent = localizedHeroName;
  heroTitle.textContent = loadout.hero.titles[currentLanguage];
  towerGrid.innerHTML = `${loadout.towers.map(towerTemplate).join("")}${addTowerTemplate()}`;
  bindImageFallbacks(towerGrid);
  updateLoadoutControls();
}

function filterOptionTemplate(item, type) {
  const selectedIds = type === "hero" ? selectedHeroIds : selectedTowerIds;
  const isSelected = selectedIds.has(item.id);
  const secondaryText = type === "hero"
    ? item.titles[currentLanguage]
    : CATEGORY_LABELS[currentLanguage][item.category];
  const color = type === "hero" ? "#ffd83d" : CATEGORY_COLORS[item.category];
  const itemName = getItemName(item);
  const actionLabel = formatTranslation(isSelected ? "excludeItem" : "includeItem", { name: itemName });

  return `
    <button
      class="filter-option${isSelected ? "" : " is-excluded"}"
      type="button"
      data-filter-type="${type}"
      data-filter-id="${item.id}"
      aria-pressed="${String(!isSelected)}"
      aria-label="${actionLabel}"
      style="--filter-color: ${color}"
    >
      <span class="filter-option-media">${portraitMarkup(item)}</span>
      <span class="filter-option-copy">
        <strong>${itemName}</strong>
        <small>${secondaryText}</small>
      </span>
      <span class="filter-option-check" aria-hidden="true">${isSelected ? "✓" : "×"}</span>
    </button>
  `;
}

function renderFilterLists() {
  heroFilterList.innerHTML = HEROES.map((hero) => filterOptionTemplate(hero, "hero")).join("");
  towerFilterList.innerHTML = TOWERS.map((tower) => filterOptionTemplate(tower, "tower")).join("");
  bindImageFallbacks(heroFilterList);
  bindImageFallbacks(towerFilterList);
}

function updateActivePool() {
  activePool = createPool({ heroIds: selectedHeroIds, towerIds: selectedTowerIds });
  heroCount.textContent = activePool.heroes.length;
  towerCount.textContent = activePool.towers.length;

  const excludedCount = (HEROES.length - selectedHeroIds.size) + (TOWERS.length - selectedTowerIds.size);
  filterCountBadge.textContent = excludedCount;
  filterCountBadge.hidden = excludedCount === 0;
  updateFilterSummary();
}

function updateFilterSummary() {
  filterHeroCount.textContent = `${selectedHeroIds.size} / ${HEROES.length}`;
  filterTowerCount.textContent = `${selectedTowerIds.size} / ${TOWERS.length}`;
}

function setFilterMessage(message, isError = false) {
  filterMessage.textContent = message;
  filterMessage.classList.toggle("is-error", isError);
}

function handleFilterOptionClick(event) {
  const option = event.target.closest("[data-filter-type][data-filter-id]");
  if (!option) return;

  const { filterType: type, filterId: id } = option.dataset;
  const selectedIds = type === "hero" ? selectedHeroIds : selectedTowerIds;

  if (selectedIds.has(id)) {
    if (type === "hero" && selectedIds.size <= 1) {
      setFilterMessage(t("minimumHero"), true);
      return;
    }
    const requiredTowerCount = getRequiredTowerPoolSize();
    if (type === "tower" && selectedIds.size <= requiredTowerCount) {
      setFilterMessage(formatTranslation("minimumTowers", {
        towerCount: formatTowerCount(requiredTowerCount),
      }), true);
      return;
    }
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
  }

  saveFilters();
  updateActivePool();
  renderFilterLists();
  setFilterMessage(getFilterMinimumNotice());

  filterOverlay.querySelector(`[data-filter-type="${type}"][data-filter-id="${id}"]`)?.focus();
}

function resetFilters() {
  selectedHeroIds = new Set(HEROES.map(({ id }) => id));
  selectedTowerIds = new Set(TOWERS.map(({ id }) => id));
  saveFilters();
  updateActivePool();
  renderFilterLists();
  setFilterMessage(getFilterMinimumNotice());
}

function openFilters() {
  filterOverlay.hidden = false;
  document.body.classList.add("modal-open");
  renderFilterLists();
  updateFilterSummary();
  setFilterMessage(getFilterMinimumNotice());
  filterCloseButton.focus();
}

function closeFilters() {
  filterOverlay.hidden = true;
  document.body.classList.remove("modal-open");
  filterButton.focus();
}

function openSettings() {
  settingsOverlay.hidden = false;
  document.body.classList.add("modal-open");
  setBackground(currentBackground, { persist: false });
  settingsCloseButton.focus();
}

function closeSettings() {
  settingsOverlay.hidden = true;
  document.body.classList.remove("modal-open");
  settingsButton.focus();
}

function pickRandom(items) {
  return items[Math.floor(secureRandom() * items.length)];
}

function revealElement(element) {
  if (!element) return;
  element.classList.remove("reveal");
  window.requestAnimationFrame(() => element.classList.add("reveal"));
}

function rerollHero() {
  if (!currentLoadout || randomizeButton.disabled) return;
  const alternatives = activePool.heroes.filter(({ id }) => id !== currentLoadout.hero.id);
  if (!alternatives.length) {
    setTowerRuleMessage(t("noHeroAlternative"), true);
    return;
  }

  currentLoadout = { ...currentLoadout, hero: pickRandom(alternatives) };
  renderLoadout(currentLoadout);
  setTowerRuleMessage();
  revealElement(heroCard);
}

function rerollTower(index) {
  if (!currentLoadout || randomizeButton.disabled || !currentLoadout.towers[index]) return;
  const currentTower = currentLoadout.towers[index];
  const usedByOtherSlots = new Set(
    currentLoadout.towers
      .filter((_, towerIndex) => towerIndex !== index)
      .map(({ id }) => id),
  );
  const alternatives = activePool.towers.filter(({ id }) => (
    id !== currentTower.id && (!uniqueTowers || !usedByOtherSlots.has(id))
  ));

  if (!alternatives.length) {
    setTowerRuleMessage(t("noTowerAlternative"), true);
    return;
  }

  const towers = [...currentLoadout.towers];
  towers[index] = pickRandom(alternatives);
  currentLoadout = { ...currentLoadout, towers };
  renderLoadout(currentLoadout);
  setTowerRuleMessage();
  revealElement(towerGrid.querySelector(`[data-tower-card-index="${index}"]`));
  towerGrid.querySelector(`[data-reroll-tower="${index}"]`)?.focus();
}

function addTowerSlot() {
  if (!currentLoadout || randomizeButton.disabled) return;
  if (towerSlotCount >= MAX_TOWER_SLOTS) {
    setTowerRuleMessage(t("maximumSlots"), true);
    return;
  }

  const usedTowerIds = new Set(currentLoadout.towers.map(({ id }) => id));
  const candidates = uniqueTowers
    ? activePool.towers.filter(({ id }) => !usedTowerIds.has(id))
    : activePool.towers;

  if (!candidates.length) {
    setTowerRuleMessage(t("noUniqueTowerAvailable"), true);
    return;
  }

  const towers = [...currentLoadout.towers, pickRandom(candidates)];
  towerSlotCount += 1;
  currentLoadout = { ...currentLoadout, towers };
  saveSettings();
  renderLoadout(currentLoadout);
  setTowerRuleMessage();
  revealElement(towerGrid.querySelector(`[data-tower-card-index="${towerSlotCount - 1}"]`));
  towerGrid.querySelector(`[data-reroll-tower="${towerSlotCount - 1}"]`)?.focus();
}

function removeTowerSlot(index) {
  if (!currentLoadout || randomizeButton.disabled || !currentLoadout.towers[index]) return;
  if (towerSlotCount <= MIN_TOWER_SLOTS) {
    setTowerRuleMessage(t("minimumSlots"), true);
    return;
  }

  const towers = currentLoadout.towers.filter((_, towerIndex) => towerIndex !== index);
  towerSlotCount -= 1;
  currentLoadout = { ...currentLoadout, towers };
  saveSettings();
  renderLoadout(currentLoadout);
  setTowerRuleMessage();
  towerGrid.querySelector("#add-tower-slot")?.focus();
}

function toggleUniqueTowers() {
  if (randomizeButton.disabled) return;
  const nextUniqueValue = !uniqueTowers;

  if (nextUniqueValue && activePool.towers.length < towerSlotCount) {
    setTowerRuleMessage(formatTranslation("uniquePoolRequired", {
      towerCount: formatTowerCount(towerSlotCount, { accusative: true }),
    }), true);
    return;
  }

  uniqueTowers = nextUniqueValue;
  if (uniqueTowers && currentLoadout) {
    const uniqueIds = new Set(currentLoadout.towers.map(({ id }) => id));
    if (uniqueIds.size !== currentLoadout.towers.length) {
      currentLoadout = {
        ...currentLoadout,
        towers: sampleUnique(activePool.towers, towerSlotCount, secureRandom),
      };
    }
  }

  saveSettings();
  if (currentLoadout) renderLoadout(currentLoadout);
  updateLoadoutControls();
  setTowerRuleMessage();
}

heroImage.addEventListener("error", () => {
  heroImage.hidden = true;
  heroGlyph.hidden = false;
});

function setShuffleState(active) {
  randomizeButton.disabled = active;
  heroRerollButton.disabled = active;
  noDuplicatesToggle.disabled = active;
  towerGrid.querySelectorAll("[data-reroll-tower], #add-tower-slot").forEach((button) => {
    button.disabled = active;
  });
  towerGrid.querySelectorAll("[data-remove-tower]").forEach((button) => {
    button.disabled = active || towerSlotCount <= MIN_TOWER_SLOTS;
  });
  randomizeButton.classList.toggle("is-spinning", active);
  heroCard.classList.toggle("is-shuffling", active);
  towerGrid.querySelectorAll(".tower-card").forEach((card) => card.classList.toggle("is-shuffling", active));
}

function revealCards() {
  const cards = [heroCard, ...towerGrid.querySelectorAll(".tower-card")];
  cards.forEach((card, index) => {
    card.classList.remove("reveal");
    window.setTimeout(() => card.classList.add("reveal"), index * 45);
  });
}

function launchConfetti() {
  const colors = ["#ffd83d", "#ff6b5f", "#4aa8ff", "#72e695", "#b87cff"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 24; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${20 + secureRandom() * 60}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--drift", `${(secureRandom() - 0.5) * 220}px`);
    piece.style.setProperty("--spin", `${secureRandom() * 800 - 400}deg`);
    piece.style.animationDelay = `${secureRandom() * 130}ms`;
    fragment.append(piece);
  }

  confettiLayer.replaceChildren(fragment);
  window.setTimeout(() => confettiLayer.replaceChildren(), 1150);
}

async function randomize() {
  if (randomizeButton.disabled) return;
  setShuffleState(true);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shuffleSteps = reduceMotion ? 1 : 7;

  for (let step = 0; step < shuffleSteps; step += 1) {
    renderLoadout(createLoadout(activePool, getLoadoutOptions(), secureRandom));
    setShuffleState(true);
    await new Promise((resolve) => window.setTimeout(resolve, reduceMotion ? 0 : 64 + step * 7));
  }

  renderLoadout(createLoadout(activePool, getLoadoutOptions(), secureRandom));
  setShuffleState(false);
  revealCards();
  if (!reduceMotion) launchConfetti();
}

randomizeButton.addEventListener("click", randomize);
heroRerollButton.addEventListener("click", rerollHero);
noDuplicatesToggle.addEventListener("click", toggleUniqueTowers);
settingsButton.addEventListener("click", openSettings);
settingsCloseButton.addEventListener("click", closeSettings);
settingsDoneButton.addEventListener("click", closeSettings);
backgroundOptions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-background-option]");
  if (option) setBackground(option.dataset.backgroundOption);
});
settingsOverlay.addEventListener("click", (event) => {
  if (event.target === settingsOverlay) closeSettings();
});
filterButton.addEventListener("click", openFilters);
filterCloseButton.addEventListener("click", closeFilters);
filterDoneButton.addEventListener("click", closeFilters);
filterResetButton.addEventListener("click", resetFilters);
heroFilterList.addEventListener("click", handleFilterOptionClick);
towerFilterList.addEventListener("click", handleFilterOptionClick);
towerGrid.addEventListener("click", (event) => {
  const rerollButton = event.target.closest("[data-reroll-tower]");
  if (rerollButton) {
    rerollTower(Number(rerollButton.dataset.rerollTower));
    return;
  }

  const removeButton = event.target.closest("[data-remove-tower]");
  if (removeButton) {
    removeTowerSlot(Number(removeButton.dataset.removeTower));
    return;
  }

  if (event.target.closest("#add-tower-slot")) addTowerSlot();
});
filterOverlay.addEventListener("click", (event) => {
  if (event.target === filterOverlay) closeFilters();
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

function isQuickSpinShortcut(event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return false;
  const key = event.key?.toLowerCase();
  return event.code === "KeyR" || key === "r" || key === "к";
}

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target?.isContentEditable;

  if (event.key === "Escape" && !filterOverlay.hidden) {
    closeFilters();
    return;
  }

  if (event.key === "Escape" && !settingsOverlay.hidden) {
    closeSettings();
    return;
  }

  if (!isTyping && filterOverlay.hidden && settingsOverlay.hidden && isQuickSpinShortcut(event)) {
    event.preventDefault();
    randomize();
  }
});

updateActivePool();
setBackground(currentBackground, { persist: false });
setLanguage(currentLanguage, { persist: false });
renderLoadout(createLoadout(activePool, getLoadoutOptions(), secureRandom));
})();
