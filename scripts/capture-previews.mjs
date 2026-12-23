import { chromium } from "playwright";
import { mkdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "products");

const sites = [
  { name: "thru", url: "https://www.thrulife.in", wait: 3000 },
  { name: "vibesbnb", url: "https://www.vibesbnb.com", wait: 5000 },
  { name: "difm", url: "https://difm-eight.vercel.app/", wait: 4000 },
  { name: "pawsbnb", url: "https://pawsbnb.vercel.app/", wait: 5000 },
  { name: "gnez", url: "https://gnez.in", wait: 4000 },
];

// Optional: pass site names to capture only those, e.g. `node scripts/capture-previews.mjs vibesbnb gnez`
const only = process.argv.slice(2);
const targets = only.length ? sites.filter((s) => only.includes(s.name)) : sites;

await mkdir(outDir, { recursive: true });

// Set PW_CHANNEL=chrome to use the installed Chrome instead of Playwright's bundled browser.
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

for (const site of targets) {
  try {
    await page.goto(site.url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(site.wait);
    await page.screenshot({
      path: path.join(outDir, `${site.name}.png`),
      type: "png",
    });
    console.log(`Captured ${site.name}`);
  } catch (error) {
    console.error(`Failed ${site.name}:`, error.message);
  }
}

await browser.close();
