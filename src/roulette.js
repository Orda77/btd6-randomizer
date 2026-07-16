(() => {
const { HEROES, TOWERS } = globalThis.BTD6_DATA;

const DEFAULT_POOL_FILTER = Object.freeze({
  heroIds: null,
  towerIds: null,
});

const MIN_TOWER_SLOTS = 1;
const MAX_TOWER_SLOTS = 10;
const DEFAULT_TOWER_SLOTS = 3;
const DEFAULT_LOADOUT_OPTIONS = Object.freeze({
  towerCount: DEFAULT_TOWER_SLOTS,
  uniqueTowers: true,
});

function filterByIds(items, ids) {
  if (ids === null || ids === undefined) return [...items];
  const allowedIds = ids instanceof Set ? ids : new Set(ids);
  return items.filter((item) => allowedIds.has(item.id));
}

/**
 * Returns the active randomizer pool. Filters accept an array or Set of ids.
 * null means every item in that group is enabled.
 */
function createPool(filter = DEFAULT_POOL_FILTER, roster = { heroes: HEROES, towers: TOWERS }) {
  return {
    heroes: filterByIds(roster.heroes, filter.heroIds),
    towers: filterByIds(roster.towers, filter.towerIds),
  };
}

function sampleUnique(items, count, random = Math.random) {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("The item count must be a non-negative integer.");
  }

  if (items.length < count) {
    throw new RangeError(`The pool needs at least ${count} items to select ${count}.`);
  }

  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy.slice(0, count);
}

function sampleWithReplacement(items, count, random = Math.random) {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("The item count must be a non-negative integer.");
  }

  if (!items.length && count > 0) {
    throw new RangeError("The pool needs at least one item.");
  }

  return Array.from({ length: count }, () => items[Math.floor(random() * items.length)]);
}

function createLoadout(pool, optionsOrRandom = DEFAULT_LOADOUT_OPTIONS, randomArgument = Math.random) {
  const usesLegacySignature = typeof optionsOrRandom === "function";
  const options = usesLegacySignature ? DEFAULT_LOADOUT_OPTIONS : optionsOrRandom;
  const random = usesLegacySignature ? optionsOrRandom : randomArgument;
  const towerCount = options?.towerCount ?? DEFAULT_TOWER_SLOTS;
  const uniqueTowers = options?.uniqueTowers ?? true;

  if (!Number.isInteger(towerCount) || towerCount < MIN_TOWER_SLOTS || towerCount > MAX_TOWER_SLOTS) {
    throw new RangeError(`Tower count must be between ${MIN_TOWER_SLOTS} and ${MAX_TOWER_SLOTS}.`);
  }

  if (!pool.heroes.length) {
    throw new RangeError("The pool needs at least one hero.");
  }

  if (!pool.towers.length) {
    throw new RangeError("The pool needs at least one tower.");
  }

  if (uniqueTowers && pool.towers.length < towerCount) {
    throw new RangeError(`The pool needs at least ${towerCount} towers for a unique loadout.`);
  }

  return {
    hero: sampleUnique(pool.heroes, 1, random)[0],
    towers: uniqueTowers
      ? sampleUnique(pool.towers, towerCount, random)
      : sampleWithReplacement(pool.towers, towerCount, random),
  };
}

globalThis.BTD6_ROULETTE = Object.freeze({
  DEFAULT_POOL_FILTER,
  DEFAULT_LOADOUT_OPTIONS,
  DEFAULT_TOWER_SLOTS,
  MIN_TOWER_SLOTS,
  MAX_TOWER_SLOTS,
  createPool,
  sampleUnique,
  sampleWithReplacement,
  createLoadout,
});
})();
