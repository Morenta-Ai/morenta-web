import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "http://localhost:3000";
const outDir = process.env.SCREENSHOT_DIR ?? "screenshots";

const routes = [
  "/",
  "/services",
  "/services/mobile-app-development",
  "/services/full-stack-web-development",
  "/services/seo",
  "/services/ui-ux-design",
  "/services/ai-and-robotics",
  "/work",
  "/work/revive",
  "/about",
  "/contact",
  "/privacy",
  "/opengraph-image",
];

const failOnMissingLinks = true;

const interactions = {
  "/contact": {
    name: "contact-errors",
    run: async (page) => {
      await page.click('form button[type="submit"]');
      await page.waitForSelector('[role="alert"]');
    },
  },
};

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

/** Turns a route into a file-safe name. */
function fileNameFor(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replaceAll("/", "-");
}

/** Scrolls through the page so lazy images load, then returns to the top. */
async function loadLazyContent(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
}

/** Returns true for same-origin responses that came back 404. */
function isMissingLink(response) {
  return response.status() === 404 && response.url().startsWith(baseUrl);
}

/** Opens one route at one viewport, saves a full-page screenshot and returns problems and missing links. */
async function capture(browser, route, viewport, missingLinks) {
  const page = await browser.newPage({ viewport });
  const problems = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
      problems.push(`console error: ${message.text()}`);
    }
  });
  page.on("response", (response) => {
    if (isMissingLink(response)) missingLinks.add(new URL(response.url()).pathname);
  });
  page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));

  const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "load" });
  if (!response || response.status() >= 400) problems.push(`HTTP ${response?.status() ?? "no response"}`);
  await page.evaluate(() => document.fonts.ready);
  await loadLazyContent(page);
  await page.waitForTimeout(300);

  await page.screenshot({ path: `${outDir}/${viewport.name}-${fileNameFor(route)}.png`, fullPage: true });

  const interaction = interactions[route];
  if (interaction) {
    await interaction.run(page);
    await page.screenshot({ path: `${outDir}/${viewport.name}-${interaction.name}.png`, fullPage: true });
  }
  await page.close();
  return problems.map((problem) => `${route} (${viewport.name}): ${problem}`);
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const problems = [];
const missingLinks = new Set();
for (const route of routes) {
  for (const viewport of viewports) {
    problems.push(...(await capture(browser, route, viewport, missingLinks)));
  }
}
await browser.close();

if (missingLinks.size > 0) {
  const report = `Links to missing pages: ${[...missingLinks].sort().join(", ")}`;
  if (failOnMissingLinks) problems.push(report);
  else console.warn(report);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Captured screenshots of ${routes.length} routes in ${outDir}/`);
