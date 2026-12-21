import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import "./sync-cv.mjs";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL("resume.html").href);
  await page.pdf({ path: "public/resume.pdf", preferCSSPageSize: true, printBackground: true });
} finally {
  await browser.close();
}
