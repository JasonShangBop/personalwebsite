import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const url = "http://127.0.0.1:4317/";
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  if (process.env.UPDATE_PREVIEW) {
    await page.screenshot({ path: "preview.png" });
  }
  assert.equal(
    await page.locator(".person").getAttribute("src"),
    "/avatar-placeholder.svg",
  );
  assert.equal(await page.locator('img[src="/jason.webp"]').count(), 0);
  assert.equal(await page.locator(".project").count(), 3);
  const [pdf] = await Promise.all([
    page.waitForEvent("download"),
    page.click("a[download]"),
  ]);
  assert.equal(await pdf.failure(), null);
  await page.getByRole("button", { name: "向尚家璇打个招呼" }).click();
  await page.getByText("你好呀！").waitFor();
  await page.getByRole("button", { name: "打开生活相册" }).click();
  await page.click('[aria-label="下一张"]');
  await page.getByText("从山林到实验室").waitFor();
  await page.keyboard.press("Escape");
  await page.click("header .contact");
  await page.locator("dialog .email").waitFor();
  await page.locator('dialog a[href="tel:19824349539"]').waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".job").count(), 4);
  await page.locator(".job summary").first().click();
  await page.locator(".job details[open]").getByText(/Redis/).waitFor();
  await page.locator(".job summary").first().click();
  assert.equal(await page.locator(".achievements li").count(), 6);
  await page.click(".theme");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await page.click(".theme");
  await page.click(".keys button:last-child");
  await page.locator(".keyboard p").getByText("FARSITE").waitFor();
  for (const width of [320, 390, 768, 781, 820, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url, { waitUntil: "networkidle" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
    if (width === 390) {
      if (process.env.UPDATE_PREVIEW) {
        await page.screenshot({ path: "preview-mobile.png" });
      }
      await page.click(".menu");
      await page.click(".menuContact");
      await page.waitForURL(url + "#contact");
      await page.click(".outreach .contact");
      await page.locator("dialog .email").waitFor();
      await page.keyboard.press("Escape");
      await page.click(".menu");
      await page.click('.bar nav a[href="/#projects"]');
      await page.waitForURL(url + "#projects");
      await page.click('.tabs a[href="/#skills"]');
      await page.waitForURL(url + "#skills");
      await page.locator('.tabs a[aria-current][href="/#skills"]').waitFor();
    }
  }
  for (const href of await page
    .locator(".project")
    .evaluateAll((links) => links.map((l) => l.href))) {
    await page.goto(href, { waitUntil: "networkidle" });
    assert.ok(await page.locator("article section").count());
    if (href.includes("sim2real-fire")) {
      assert.equal(
        await page.locator(".sourceLink").getAttribute("href"),
        "https://github.com/TJU-IDVLab/Sim2Real-Fire",
      );
    }
    await page.click(".back");
    await page.waitForURL(url + "#projects");
  }
  if (process.env.CHECK_PREVIEW) {
    await page.goto("http://127.0.0.1:4318/jason.html", {
      waitUntil: "networkidle",
    });
    await page.getByRole("link", { name: "履历" }).click();
    assert.equal(await page.locator("#positions article").count(), 4);
    assert.equal(await page.locator("#awards p").count(), 6);
    await page.getByText("2025.12 — 2026.02").waitFor();
    for (const width of [320, 390, 820, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        String(width),
      );
    }
    await page.getByRole("link", { name: "项目", exact: true }).click();
    assert.equal(await page.locator(".work").count(), 3);
  }
  assert.deepEqual(errors, []);
  console.log("Browser checks passed");
} finally {
  await browser.close();
}
