import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "http://localhost:3000";
const outDir = process.env.SCREENSHOT_DIR ?? "screenshots";

const routes = ["/"];

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

/** Turns a route into a file-safe name. */
function fileNameFor(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replaceAll("/", "-");
}

/** Opens one route at one viewport, saves a full-page screenshot and returns any problems found. */
async function capture(browser, route, viewport) {
  const page = await browser.newPage({ viewport });
  const problems = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`console error: ${message.text()}`);
  });
  page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));

  const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "load" });
  if (!response || response.status() >= 400) problems.push(`HTTP ${response?.status() ?? "no response"}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  await page.screenshot({ path: `${outDir}/${viewport.name}-${fileNameFor(route)}.png`, fullPage: true });
  await page.close();
  return problems.map((problem) => `${route} (${viewport.name}): ${problem}`);
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const problems = [];
for (const route of routes) {
  for (const viewport of viewports) {
    problems.push(...(await capture(browser, route, viewport)));
  }
}
await browser.close();

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Captured ${routes.length * viewports.length} screenshots in ${outDir}/`);
