import { chromium } from "playwright";
import path from "node:path";

const baseUrl = "http://127.0.0.1:3000";
const routes = ["/", "/platform", "/use-cases", "/soire", "/pricing", "/request"];

const browser = await chromium.launch({ headless: true });
const pageResults = [];

for (const route of routes) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));
  const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
  const title = await page.title();
  const h1 = await page.locator("h1").first().innerText();
  const requestLinks = await page.locator('a[href^="/request"]').count();
  const soireLinks = await page
    .locator('a[href="https://world.drinksoire.com"]')
    .count();
  pageResults.push({
    route,
    status: response?.status(),
    title,
    h1,
    requestLinks,
    soireLinks,
    consoleErrors,
  });
  await page.close();
}

const screenshots = [];
const shotTargets = [
  { name: "desktop-home", width: 1440, height: 1100, route: "/" },
  { name: "mobile-home", width: 390, height: 1200, route: "/" },
  { name: "desktop-request", width: 1440, height: 1100, route: "/request?package=activation" },
  { name: "mobile-platform", width: 390, height: 1200, route: "/platform" },
];

for (const target of shotTargets) {
  const page = await browser.newPage({
    viewport: target,
    deviceScaleFactor: 1,
  });
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  await page.goto(`${baseUrl}${target.route}`, { waitUntil: "networkidle" });
  const file = path.resolve(`wrld-${target.name}-qa.png`);
  await page.screenshot({ path: file, fullPage: true });
  screenshots.push({ name: target.name, file, consoleErrors });
  await page.close();
}

const formPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await formPage.goto(`${baseUrl}/request?package=activation`, {
  waitUntil: "networkidle",
});
await formPage.waitForTimeout(1000);
const packagePreselect = await formPage
  .locator('select[name="desiredPackage"]')
  .inputValue();
await formPage.fill('input[name="name"]', "QA User");
await formPage.fill('input[name="email"]', "qa@example.com");
await formPage.fill('input[name="brandName"]', "QA Brand");
await formPage.fill('textarea[name="buildGoal"]', "Launch an activation WRLD");
await formPage.fill('input[name="audience"]', "Creators and venues");
await formPage.click('button[type="submit"]');
await formPage.locator(".form-message.success").waitFor({ timeout: 10000 });
const formMessage = await formPage.locator(".form-message.success").innerText();
await formPage.close();

const soirePage = await browser.newPage();
const externalSoireStatus = await soirePage
  .goto("https://world.drinksoire.com", {
    waitUntil: "domcontentloaded",
    timeout: 20000,
  })
  .then((response) => response?.status())
  .catch((error) => String(error));
await soirePage.close();

await browser.close();

console.log(
  JSON.stringify(
    { pageResults, screenshots, packagePreselect, formMessage, externalSoireStatus },
    null,
    2,
  ),
);
