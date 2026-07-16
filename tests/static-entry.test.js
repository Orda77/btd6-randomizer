import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("index uses classic scripts in dependency order for file protocol support", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const appSource = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
  const styles = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  const dataIndex = html.indexOf('src="./src/data.js"');
  const rouletteIndex = html.indexOf('src="./src/roulette.js"');
  const appIndex = html.indexOf('src="./src/app.js"');

  assert.ok(dataIndex >= 0);
  assert.ok(dataIndex < rouletteIndex);
  assert.ok(rouletteIndex < appIndex);
  assert.doesNotMatch(html, /<script[^>]+type=["']module["']/i);
  assert.match(html, /data-language="en"/);
  assert.match(html, /data-language="ru"/);
  assert.match(html, /<meta name="robots" content="index, follow, max-image-preview:large"/);
  assert.match(
    html,
    /<meta[\s\S]+name="google-site-verification"[\s\S]+content="jVWiT3exDCgleBxL8-Lv6FV5MT5HuTg3QkQlwWKeekI"/,
  );
  assert.match(
    html,
    /<link[\s\S]+rel="canonical"[\s\S]+href="https:\/\/orda77\.github\.io\/Bloons-TD-6-Tower-Randomizer\/"/,
  );
  assert.match(html, /<script type="application\/ld\+json">/);
  assert.match(html, /"@type": "WebApplication"/);
  assert.match(html, /Рандомайзер BTD6/);
  assert.match(html, /id="settings-button"/);
  assert.match(html, /id="settings-overlay"/);
  assert.equal((html.match(/data-background-option=/g) ?? []).length, 4);
  assert.doesNotMatch(html, /background(?:Default|Adora|Encrypted|Meadow)Hint/);
  assert.ok(html.indexOf('id="settings-overlay"') < html.indexOf('data-language="en"'));
  assert.match(html, /data-i18n="spin"/);
  assert.match(html, /class="github-link"/);
  assert.match(html, /href="https:\/\/github\.com\/Orda77\/Bloons-TD-6-Tower-Randomizer"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /data-i18n="githubLink"/);
  assert.match(appSource, /githubLink: "VIEW ON GITHUB"/);
  assert.match(appSource, /githubLink: "ПРОЕКТ НА GITHUB"/);
  assert.match(html, /id="filter-button"/);
  assert.match(html, /class="filter-button roulette-filter-button"/);
  assert.ok(html.indexOf('id="randomize-button"') < html.indexOf('id="filter-button"'));
  assert.match(html, /id="filter-overlay"/);
  assert.match(html, /id="hero-filter-list"/);
  assert.match(html, /id="tower-filter-list"/);
  assert.match(html, /id="tower-grid"/);
  assert.match(html, /id="no-duplicates-toggle"/);
  assert.match(html, /id="hero-reroll-button"/);
  assert.match(appSource, /id="add-tower-slot"/);
  assert.match(appSource, /data-reroll-tower/);
  assert.match(appSource, /data-remove-tower/);
  assert.match(appSource, /card-type[^\n]+\$\{category\}/);
  assert.doesNotMatch(appSource, /<p>\$\{category\}<\/p>/);
  assert.match(appSource, /event\.code === "KeyR"/);
  assert.match(appSource, /key === "к"/);
  assert.match(appSource, /btd6-background/);
  assert.equal((html.match(/assets\/images\/balloons\//g) ?? []).length, 8);
  assert.match(styles, /@keyframes bloon-flight/);
  assert.doesNotMatch(styles, /\.bloon::before|\.bloon::after/);
  assert.match(styles, /@font-face/);
  assert.match(styles, /assets\/fonts\/LuckiestGuy-Regular\.ttf/);
  assert.match(styles, /assets\/fonts\/LuckiestGuy-Cyrillic\.otf/);
  assert.match(styles, /html\[lang="ru"\]/);
});
