import test from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import "../src/data.js";
import "../src/roulette.js";

const { CATEGORY_LABELS, HEROES, TOWERS } = globalThis.BTD6_DATA;
const {
  DEFAULT_LOADOUT_OPTIONS,
  MIN_TOWER_SLOTS,
  createLoadout,
  createPool,
  sampleUnique,
  sampleWithReplacement,
} = globalThis.BTD6_ROULETTE;

async function assertPortraitsExist(items) {
  await Promise.all(items.map(({ image }) => {
    assert.ok(image);
    const relativePath = image.replace(/^\.\//, "");
    return access(new URL(`../${relativePath}`, import.meta.url));
  }));
}

test("the current roster contains 18 heroes and 25 towers", () => {
  assert.equal(HEROES.length, 18);
  assert.equal(TOWERS.length, 25);
  assert.equal(new Set(HEROES.map(({ id }) => id)).size, HEROES.length);
  assert.equal(new Set(TOWERS.map(({ id }) => id)).size, TOWERS.length);
});

test("all hero portraits exist in the project", async () => {
  await assertPortraitsExist(HEROES);
});

test("all tower portraits exist in the project", async () => {
  await assertPortraitsExist(TOWERS);
});

test("all selectable background images exist in the project", async () => {
  const backgrounds = [
    "../assets/images/backgrounds/adora-temple.jpg",
    "../assets/images/backgrounds/encrypted.jpg",
    "../assets/images/backgrounds/monkey-meadow.jpg",
  ];
  await Promise.all(backgrounds.map((path) => access(new URL(path, import.meta.url))));
});

test("all animated game balloon sprites exist in the project", async () => {
  const balloons = ["red", "blue", "green", "yellow", "pink", "purple", "zebra", "rainbow"];
  await Promise.all(balloons.map((name) => (
    access(new URL(`../assets/images/balloons/${name}.webp`, import.meta.url))
  )));
});

test("the Latin and Cyrillic Luckiest Guy fonts and their licenses exist", async () => {
  await Promise.all([
    access(new URL("../assets/fonts/LuckiestGuy-Regular.ttf", import.meta.url)),
    access(new URL("../assets/fonts/LuckiestGuy-LICENSE.txt", import.meta.url)),
    access(new URL("../assets/fonts/LuckiestGuy-Cyrillic.otf", import.meta.url)),
    access(new URL("../assets/fonts/LuckiestGuy-Cyrillic-LICENSE.txt", import.meta.url)),
    access(new URL("../assets/fonts/LuckiestGuy-Cyrillic-COPYRIGHT.txt", import.meta.url)),
  ]);
});

test("the Russian roster matches the supplied translation", () => {
  assert.ok(HEROES.every(({ names, titles }) => names.en && names.ru && titles.en && titles.ru));
  assert.ok(TOWERS.every(({ names }) => names.en && names.ru));
  assert.deepEqual(HEROES.map(({ names }) => names.ru), [
    "Квинси",
    "Гвендолин",
    "Ударник Джонс",
    "Обин Зеленоног",
    "Дэн Д'Монке",
    "Бенджамин",
    "Пэт Фасти",
    "Капитан Черчилль",
    "Эзили",
    "Силас",
    "Этьен",
    "Сауда",
    "Розалия",
    "Адора",
    "Адмирал Брикелл",
    "Пси",
    "Джеральдо",
    "Корвус",
  ]);
  assert.deepEqual(HEROES.map(({ titles }) => titles.ru), [
    "Стрелок",
    "Пироман",
    "Командир артиллерии",
    "Страж леса",
    "Вежливая обезьяна",
    "Обезьяна-кодер",
    "Гигантская обезьяна",
    "Танк",
    "Обезьяна-вуду",
    "Повелитель льда",
    "Дроновод",
    "Мечница",
    "Механик",
    "Верховная жрица",
    "Командир флота",
    "Обезьяна-псионик",
    "Мистический торговец",
    "Шаман",
  ]);
  assert.deepEqual(TOWERS.map(({ names }) => names.ru), [
    "Обезьяна с дротиками",
    "Обезьяна с бумерангом",
    "Бомбометатель",
    "Шпилькомет",
    "Ледяная обезьяна",
    "Клееметчик",
    "Десперадо",
    "Обезьяна-снайпер",
    "Подводник",
    "Обезьяна-флибустьер",
    "Обезьяна-ас",
    "Вертолетчик",
    "Обезьяна с мортирой",
    "Дротикомет",
    "Обезьяна-маг",
    "Супер-обезьяна",
    "Обезьяна-ниндзя",
    "Алхимик",
    "Друид",
    "Морбезьян",
    "Банановая ферма",
    "Шиповой завод",
    "Обезьянья деревня",
    "Обезьяна-инженер",
    "Укротитель",
  ]);
  assert.equal(CATEGORY_LABELS.en.primary, "Primary");
  assert.equal(CATEGORY_LABELS.ru.primary, "Обычная");
});

test("a loadout contains one hero and three unique towers", () => {
  const loadout = createLoadout(createPool(), () => 0.42);
  assert.ok(HEROES.includes(loadout.hero));
  assert.equal(loadout.towers.length, 3);
  assert.equal(new Set(loadout.towers.map(({ id }) => id)).size, 3);
});

test("tower slots can be reduced to one while the default remains three", () => {
  assert.equal(MIN_TOWER_SLOTS, 1);
  assert.equal(DEFAULT_LOADOUT_OPTIONS.towerCount, 3);

  const loadout = createLoadout(
    createPool(),
    { towerCount: 1, uniqueTowers: true },
    () => 0.42,
  );

  assert.equal(loadout.towers.length, 1);
});

test("a loadout can contain up to ten unique towers", () => {
  const loadout = createLoadout(
    createPool(),
    { towerCount: 10, uniqueTowers: true },
    () => 0.42,
  );

  assert.equal(loadout.towers.length, 10);
  assert.equal(new Set(loadout.towers.map(({ id }) => id)).size, 10);
});

test("duplicate mode samples towers with replacement", () => {
  const pool = createPool({ towerIds: [TOWERS[0].id] });
  const loadout = createLoadout(
    pool,
    { towerCount: 7, uniqueTowers: false },
    () => 0.25,
  );

  assert.equal(loadout.towers.length, 7);
  assert.equal(new Set(loadout.towers.map(({ id }) => id)).size, 1);
  assert.equal(sampleWithReplacement(["tower"], 4, () => 0.5).length, 4);
});

test("filters restrict the pool to allowed ids", () => {
  const heroIds = [HEROES[2].id];
  const towerIds = TOWERS.slice(4, 8).map(({ id }) => id);
  const pool = createPool({ heroIds, towerIds });
  const loadout = createLoadout(pool, () => 0.1);

  assert.equal(loadout.hero.id, heroIds[0]);
  assert.ok(loadout.towers.every(({ id }) => towerIds.includes(id)));
});

test("sampleUnique does not mutate its input", () => {
  const original = TOWERS.slice(0, 5);
  const snapshot = [...original];
  sampleUnique(original, 3, () => 0.5);
  assert.deepEqual(original, snapshot);
});

test("the pool is validated before randomization", () => {
  assert.throws(() => createLoadout({ heroes: [], towers: TOWERS }), /at least one hero/);
  assert.throws(() => createLoadout({ heroes: HEROES, towers: TOWERS.slice(0, 2) }), /at least 3 towers/);
  assert.throws(
    () => createLoadout(createPool(), { towerCount: 11, uniqueTowers: true }),
    /between 1 and 10/,
  );
});
