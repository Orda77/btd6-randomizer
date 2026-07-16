(() => {
const ROSTER_VERSION = "55.0";

const CATEGORY_LABELS = Object.freeze({
  en: Object.freeze({
    primary: "Primary",
    military: "Military",
    magic: "Magic",
    support: "Support",
  }),
  ru: Object.freeze({
    primary: "Обычная",
    military: "Военная",
    magic: "Магическая",
    support: "Поддержка",
  }),
});

const CATEGORY_COLORS = Object.freeze({
  primary: "#4aa8ff",
  military: "#62d48e",
  magic: "#b87cff",
  support: "#ff9b4a",
});

const HEROES = Object.freeze([
  { id: "quincy", name: "Quincy", names: { en: "Quincy", ru: "Квинси" }, titles: { en: "Son of Quincy", ru: "Стрелок" }, glyph: "🏹", image: "./assets/images/heroes/quincy.webp" },
  { id: "gwendolin", name: "Gwendolin", names: { en: "Gwendolin", ru: "Гвендолин" }, titles: { en: "Pyromaniac", ru: "Пироман" }, glyph: "🔥", image: "./assets/images/heroes/gwendolin.webp" },
  { id: "striker-jones", name: "Striker Jones", names: { en: "Striker Jones", ru: "Ударник Джонс" }, titles: { en: "Artillery Commander", ru: "Командир артиллерии" }, glyph: "💥", image: "./assets/images/heroes/striker-jones.webp" },
  { id: "obyn-greenfoot", name: "Obyn Greenfoot", names: { en: "Obyn Greenfoot", ru: "Обин Зеленоног" }, titles: { en: "Forest Guardian", ru: "Страж леса" }, glyph: "🌿", image: "./assets/images/heroes/obyn-greenfoot.webp" },
  { id: "dan-dmonke", name: "Dan D’Monke", names: { en: "Dan D’Monke", ru: "Дэн Д'Монке" }, titles: { en: "Noble Warrior", ru: "Вежливая обезьяна" }, glyph: "🗡️", image: "./assets/images/heroes/dan-dmonke.webp" },
  { id: "benjamin", name: "Benjamin", names: { en: "Benjamin", ru: "Бенджамин" }, titles: { en: "Code Master", ru: "Обезьяна-кодер" }, glyph: "💻", image: "./assets/images/heroes/benjamin.webp" },
  { id: "pat-fusty", name: "Pat Fusty", names: { en: "Pat Fusty", ru: "Пэт Фасти" }, titles: { en: "Big and Powerful", ru: "Гигантская обезьяна" }, glyph: "👊", image: "./assets/images/heroes/pat-fusty.webp" },
  { id: "captain-churchill", name: "Captain Churchill", names: { en: "Captain Churchill", ru: "Капитан Черчилль" }, titles: { en: "Tank Commander", ru: "Танк" }, glyph: "🛡️", image: "./assets/images/heroes/captain-churchill.webp" },
  { id: "ezili", name: "Ezili", names: { en: "Ezili", ru: "Эзили" }, titles: { en: "Voodoo Master", ru: "Обезьяна-вуду" }, glyph: "🔮", image: "./assets/images/heroes/ezili.webp" },
  { id: "silas", name: "Silas", names: { en: "Silas", ru: "Силас" }, titles: { en: "Ice Shaper", ru: "Повелитель льда" }, glyph: "❄️", image: "./assets/images/heroes/silas.webp" },
  { id: "etienne", name: "Etienne", names: { en: "Etienne", ru: "Этьен" }, titles: { en: "Drone Operator", ru: "Дроновод" }, glyph: "🛸", image: "./assets/images/heroes/etienne.webp" },
  { id: "sauda", name: "Sauda", names: { en: "Sauda", ru: "Сауда" }, titles: { en: "Blade Master", ru: "Мечница" }, glyph: "⚔️", image: "./assets/images/heroes/sauda.webp" },
  { id: "rosalia", name: "Rosalia", names: { en: "Rosalia", ru: "Розалия" }, titles: { en: "Genius Inventor", ru: "Механик" }, glyph: "🚀", image: "./assets/images/heroes/rosalia.webp" },
  { id: "adora", name: "Adora", names: { en: "Adora", ru: "Адора" }, titles: { en: "High Priestess", ru: "Верховная жрица" }, glyph: "☀️", image: "./assets/images/heroes/adora.webp" },
  { id: "admiral-brickell", name: "Admiral Brickell", names: { en: "Admiral Brickell", ru: "Адмирал Брикелл" }, titles: { en: "Naval Commander", ru: "Командир флота" }, glyph: "⚓", image: "./assets/images/heroes/admiral-brickell.webp" },
  { id: "psi", name: "Psi", names: { en: "Psi", ru: "Пси" }, titles: { en: "Gifted Psionic", ru: "Обезьяна-псионик" }, glyph: "🧠", image: "./assets/images/heroes/psi.webp" },
  { id: "geraldo", name: "Geraldo", names: { en: "Geraldo", ru: "Джеральдо" }, titles: { en: "Mystic Shopkeeper", ru: "Мистический торговец" }, glyph: "🎒", image: "./assets/images/heroes/geraldo.webp" },
  { id: "corvus", name: "Corvus", names: { en: "Corvus", ru: "Корвус" }, titles: { en: "Spirit Walker", ru: "Шаман" }, glyph: "🐦‍⬛", image: "./assets/images/heroes/corvus.webp" },
]);

const TOWERS = Object.freeze([
  { id: "dart-monkey", name: "Dart Monkey", names: { en: "Dart Monkey", ru: "Обезьяна с дротиками" }, category: "primary", glyph: "🎯", image: "./assets/images/towers/dart-monkey.webp" },
  { id: "boomerang-monkey", name: "Boomerang Monkey", names: { en: "Boomerang Monkey", ru: "Обезьяна с бумерангом" }, category: "primary", glyph: "🪃", image: "./assets/images/towers/boomerang-monkey.webp" },
  { id: "bomb-shooter", name: "Bomb Shooter", names: { en: "Bomb Shooter", ru: "Бомбометатель" }, category: "primary", glyph: "💣", image: "./assets/images/towers/bomb-shooter.webp" },
  { id: "tack-shooter", name: "Tack Shooter", names: { en: "Tack Shooter", ru: "Шпилькомет" }, category: "primary", glyph: "⚙️", image: "./assets/images/towers/tack-shooter.webp" },
  { id: "ice-monkey", name: "Ice Monkey", names: { en: "Ice Monkey", ru: "Ледяная обезьяна" }, category: "primary", glyph: "🧊", image: "./assets/images/towers/ice-monkey.webp" },
  { id: "glue-gunner", name: "Glue Gunner", names: { en: "Glue Gunner", ru: "Клееметчик" }, category: "primary", glyph: "🟢", image: "./assets/images/towers/glue-gunner.webp" },
  { id: "desperado", name: "Desperado", names: { en: "Desperado", ru: "Десперадо" }, category: "primary", glyph: "🤠", image: "./assets/images/towers/desperado.webp" },

  { id: "sniper-monkey", name: "Sniper Monkey", names: { en: "Sniper Monkey", ru: "Обезьяна-снайпер" }, category: "military", glyph: "🎯", image: "./assets/images/towers/sniper-monkey.webp" },
  { id: "monkey-sub", name: "Monkey Sub", names: { en: "Monkey Sub", ru: "Подводник" }, category: "military", glyph: "⚓", image: "./assets/images/towers/monkey-sub.webp" },
  { id: "monkey-buccaneer", name: "Monkey Buccaneer", names: { en: "Monkey Buccaneer", ru: "Обезьяна-флибустьер" }, category: "military", glyph: "🏴‍☠️", image: "./assets/images/towers/monkey-buccaneer.webp" },
  { id: "monkey-ace", name: "Monkey Ace", names: { en: "Monkey Ace", ru: "Обезьяна-ас" }, category: "military", glyph: "✈️", image: "./assets/images/towers/monkey-ace.webp" },
  { id: "heli-pilot", name: "Heli Pilot", names: { en: "Heli Pilot", ru: "Вертолетчик" }, category: "military", glyph: "🚁", image: "./assets/images/towers/heli-pilot.webp" },
  { id: "mortar-monkey", name: "Mortar Monkey", names: { en: "Mortar Monkey", ru: "Обезьяна с мортирой" }, category: "military", glyph: "🧨", image: "./assets/images/towers/mortar-monkey.webp" },
  { id: "dartling-gunner", name: "Dartling Gunner", names: { en: "Dartling Gunner", ru: "Дротикомет" }, category: "military", glyph: "🔫", image: "./assets/images/towers/dartling-gunner.webp" },

  { id: "wizard-monkey", name: "Wizard Monkey", names: { en: "Wizard Monkey", ru: "Обезьяна-маг" }, category: "magic", glyph: "🪄", image: "./assets/images/towers/wizard-monkey.webp" },
  { id: "super-monkey", name: "Super Monkey", names: { en: "Super Monkey", ru: "Супер-обезьяна" }, category: "magic", glyph: "🦸", image: "./assets/images/towers/super-monkey.webp" },
  { id: "ninja-monkey", name: "Ninja Monkey", names: { en: "Ninja Monkey", ru: "Обезьяна-ниндзя" }, category: "magic", glyph: "🥷", image: "./assets/images/towers/ninja-monkey.webp" },
  { id: "alchemist", name: "Alchemist", names: { en: "Alchemist", ru: "Алхимик" }, category: "magic", glyph: "⚗️", image: "./assets/images/towers/alchemist.webp" },
  { id: "druid", name: "Druid", names: { en: "Druid", ru: "Друид" }, category: "magic", glyph: "🌩️", image: "./assets/images/towers/druid.webp" },
  { id: "mermonkey", name: "Mermonkey", names: { en: "Mermonkey", ru: "Морбезьян" }, category: "magic", glyph: "🔱", image: "./assets/images/towers/mermonkey.webp" },

  { id: "banana-farm", name: "Banana Farm", names: { en: "Banana Farm", ru: "Банановая ферма" }, category: "support", glyph: "🍌", image: "./assets/images/towers/banana-farm.webp" },
  { id: "spike-factory", name: "Spike Factory", names: { en: "Spike Factory", ru: "Шиповой завод" }, category: "support", glyph: "🔩", image: "./assets/images/towers/spike-factory.webp" },
  { id: "monkey-village", name: "Monkey Village", names: { en: "Monkey Village", ru: "Обезьянья деревня" }, category: "support", glyph: "🏘️", image: "./assets/images/towers/monkey-village.webp" },
  { id: "engineer-monkey", name: "Engineer Monkey", names: { en: "Engineer Monkey", ru: "Обезьяна-инженер" }, category: "support", glyph: "🔧", image: "./assets/images/towers/engineer-monkey.webp" },
  { id: "beast-handler", name: "Beast Handler", names: { en: "Beast Handler", ru: "Укротитель" }, category: "support", glyph: "🦖", image: "./assets/images/towers/beast-handler.webp" },
]);

globalThis.BTD6_DATA = Object.freeze({
  ROSTER_VERSION,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  HEROES,
  TOWERS,
});
})();
