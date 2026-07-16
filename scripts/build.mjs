import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

await Promise.all([
  cp(resolve(root, "index.html"), resolve(dist, "index.html")),
  cp(resolve(root, "styles.css"), resolve(dist, "styles.css")),
  cp(resolve(root, "robots.txt"), resolve(dist, "robots.txt")),
  cp(resolve(root, "sitemap.xml"), resolve(dist, "sitemap.xml")),
  cp(resolve(root, "src"), resolve(dist, "src"), { recursive: true }),
  cp(resolve(root, "assets"), resolve(dist, "assets"), { recursive: true }),
]);

console.log("Production build ready: dist/");
