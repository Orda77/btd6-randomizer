# BTD6 Randomizer

An unofficial fan-made randomizer for **Bloons TD 6**. One spin selects a hero and a configurable squad of three to ten towers.

**Live app:** [Bloons TD 6 Tower Randomizer](https://orda77.github.io/Bloons-TD-6-Tower-Randomizer/)

## Features

- 18 heroes and 25 towers from the BTD6 version 55.0 roster;
- choose between 1 and 10 tower slots with the add and remove controls (three by default);
- optional **No duplicates** rule that can be switched on or off;
- reroll the hero or any individual tower without replacing the whole squad;
- responsive desktop and mobile interface;
- spin with the button or the `R` key;
- English and Russian interface with a saved language preference;
- settings menu with language controls and four saved background choices;
- animated in-game balloon sprites in the page background;
- locally bundled Luckiest Guy game-style interface font;
- filter menu for excluding individual heroes and towers from the roulette;
- saved filters, slot count, duplicate rule, and language preference;
- custom transparent WebP portraits for every hero and tower;
- works when `index.html` is opened directly and when hosted on GitHub Pages;
- no external JavaScript dependencies and no backend.

## Quick start

For the simplest preview, double-click `index.html`. No installation or local server is required.

For development with automatic browser refreshes, use Node.js 20 or newer:

```bash
npm run dev
```

Then open `http://127.0.0.1:5173`.

## Test and build

```bash
npm test
npm run build
npm run preview
```

Production files are written to `dist`.

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the project files.
2. Make sure the default branch is named `main`.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Push to `main` or manually run the **Deploy to GitHub Pages** workflow.

The site will be available at `https://USERNAME.github.io/REPOSITORY/`. Every asset path is relative, so the repository can have any name.

## Filters

Open **Filter** in the top-right corner. Click a hero or tower to cross it out and remove it from future spins; click it again to return it to the pool. The choice is stored in `localStorage`, and **Reset all** restores the complete roster.

The app always keeps at least one hero active. With **No duplicates** enabled, the filter keeps at least as many towers as there are slots; when repeats are allowed, one active tower is enough. Hero and tower records live in `src/data.js`; the `createPool` function in `src/roulette.js` accepts the selected IDs:

```js
globalThis.BTD6_ROULETTE.createPool({
  heroIds: ["quincy", "sauda"],
  towerIds: ["dart-monkey", "ice-monkey", "alchemist"],
});
```

Use `null` instead of a list to allow every item.

## Squad controls

Use the empty card with the plus sign to add another tower slot, up to ten. The minus button on a tower card removes that slot, down to the minimum of three. The circular-arrow button rerolls only that hero or tower. **No duplicates** is a real toggle: when active, every tower in the current squad is unique; when inactive, the same tower may appear in multiple slots.

## Character portraits

The project includes transparent WebP portraits for all 18 heroes and 25 towers. Hero files live in `assets/images/heroes`; tower files live in `assets/images/towers`. Each record in `src/data.js` points to its portrait:

```js
{
  id: "quincy",
  name: "Quincy",
  image: "./assets/images/heroes/quincy.webp",
}
```

Missing or unreadable image files fall back to the record's emoji automatically.

## Localization

English is the default language. Open **Settings** in the top-right corner and use the `EN / RU` switch to change the interface. The choice is saved in `localStorage` when the browser permits storage. Static interface strings and localized background names live in `src/app.js`; localized hero names, descriptions, tower names, and tower category names live in `src/data.js`.

## Backgrounds

The **Settings** menu offers the original dark-grid background plus Adora's Temple, Encrypted, and Monkey Meadow. Background images live in `assets/images/backgrounds`, and the selected option is saved in `localStorage`.

## Font

The interface uses locally bundled **Luckiest Guy** fonts from `assets/fonts`: the original version for English and the RUS-BEL-UKR variant for Russian. Their Apache 2.0 licenses and copyright notices are included next to the font files. Nunito and system fonts remain as final fallbacks.

## Legal

This is an unofficial, non-commercial fan project. Bloons TD 6, its character names, and related trademarks belong to Ninja Kiwi. This project is not affiliated with or endorsed by Ninja Kiwi.
