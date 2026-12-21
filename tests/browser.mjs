import { chromium } from "playwright";
import assert from "node:assert/strict";
import features from "../app/features.json" with { type: "json" };
const { projectsEnabled } = features;
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const url = "http://127.0.0.1:4317/";
  const errors = [];
  page.setDefaultTimeout(8000);
  const routes = projectsEnabled
    ? ["/", "/work/", "/projects/"]
    : ["/", "/work/"];
  const labels = projectsEnabled ? ["首页", "工作", "项目"] : ["首页", "工作"];
  async function checkRoute(path, activePath = path) {
    await page.waitForURL(new URL(path, url).href);
    await page
      .locator('header nav a[aria-current="page"][href="' + activePath + '"]')
      .waitFor();
    assert.deepEqual(
      await page
        .locator("header nav a")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
      routes,
    );
    assert.equal(await page.locator('a[href*="#"]').count(), 0);
    if (!projectsEnabled) {
      assert.equal(await page.locator('a[href^="/projects"]').count(), 0);
    }
    assert.equal(await page.locator("main h1").count(), 1);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
  }
  async function footerLayout() {
    return page.evaluate(() => {
      const footer = document.querySelector("footer").getBoundingClientRect();
      const stripe = document.querySelector(".hazard").getBoundingClientRect();
      return [
        footer.x,
        footer.width,
        footer.height,
        stripe.width,
        stripe.height,
        Math.abs(footer.top - stripe.bottom) < 1,
        Math.abs(
          document.documentElement.scrollHeight - footer.bottom - scrollY,
        ) < 1,
      ];
    });
  }
  async function navigate(path) {
    await page.click('header nav a[href="' + path + '"]');
    await checkRoute(path);
  }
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
  await checkRoute("/");
  assert.equal(
    await page.locator(".degree, .marquee, .marquee-row").count(),
    0,
  );
  assert.doesNotMatch(
    await page.locator("main").innerText(),
    /大连大学|CLASS OF 2026/,
  );
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [480, 320],
    [568, 320],
    [667, 375],
    [844, 390],
    [768, 1024],
    [1067, 1345],
    [1024, 600],
    [1280, 720],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(() => {
      const rect = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      const hero = rect(".hero"),
        line = rect(".hazard"),
        footer = rect("footer"),
        actions = rect(".albumLinks"),
        photo = rect(".portrait"),
        current = rect(".current"),
        [finch, jeff] = Array.from(
          document.querySelectorAll(".albumLinks button"),
          (el) => el.getBoundingClientRect(),
        );
      return {
        fits:
          document.documentElement.scrollHeight <= innerHeight &&
          document.documentElement.scrollWidth <= innerWidth,
        footer:
          Math.abs(line.bottom - footer.top) < 1 &&
          Math.abs(footer.bottom - innerHeight) < 1,
        content:
          photo.top >= hero.top &&
          actions.bottom <= hero.bottom &&
          current.bottom <= hero.bottom,
        separate:
          current.top >= actions.bottom || current.right <= actions.left,
        album:
          actions.top >= rect(".identity p").bottom &&
          finch.height >= 40 &&
          finch.top === jeff.top &&
          finch.right < jeff.left &&
          finch.left >= hero.left &&
          jeff.right <= hero.right,
      };
    });
    assert.deepEqual(
      layout,
      { fits: true, footer: true, content: true, separate: true, album: true },
      width + "x" + height,
    );
  }
  const background = page.locator(".backType span");
  assert.deepEqual(await background.allTextContents(), [
    "FULL STACK",
    "ENGINEER",
  ]);
  assert.equal(
    await background.evaluateAll(
      (lines) =>
        new Set(lines.map((el) => getComputedStyle(el).fontWeight)).size,
    ),
    1,
  );
  assert.deepEqual(
    await page.locator("header nav a").allTextContents(),
    labels,
  );
  assert.match(await page.locator(".identity p").innerText(), /全栈开发工程师/);
  assert.equal(await page.locator(".job, .project").count(), 0);
  assert.equal(
    await page
      .locator("main .sectionTitle, main .about, main .outreach")
      .count(),
    0,
  );
  assert.equal(
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "GitHub" })
      .getAttribute("href"),
    "https://github.com/JasonShangBop",
  );
  for (const label of labels) {
    await page.getByRole("link", { name: label, exact: true }).waitFor();
  }
  assert.equal(
    await page
      .locator('header [aria-label="联系我"], header [download]')
      .count(),
    0,
  );
  assert.equal(await page.locator(".logo svg").count(), 1);
  assert.equal(
    await page.locator(".identity a, header [aria-haspopup=dialog]").count(),
    0,
  );
  const finch = page.getByRole("button", { name: "FINCH", exact: true });
  const jeff = page.getByRole("button", { name: "JEFF", exact: true });
  assert.equal(await page.locator(".albumLinks img").count(), 0);
  assert.deepEqual(await page.locator(".wanted").allTextContents(), [
    "WANTED",
    "WANTED",
  ]);
  assert.doesNotMatch(
    await page.locator(".albumLinks").innerText(),
    /生活记录|宠物日常/,
  );
  await finch.click();
  const viewer = page.getByRole("dialog", { name: "生活相册" });
  await viewer.locator('img[src="/album/life.webp"]').waitFor();
  await viewer.getByText("1 / 2").waitFor();
  await page.keyboard.press("Escape");
  await jeff.click();
  await viewer.locator('img[src="/album/pet.webp"]').waitFor();
  await viewer.getByText("2 / 2").waitFor();
  await page.keyboard.press("ArrowLeft");
  await viewer.getByText("1 / 2").waitFor();
  await viewer.getByRole("button", { name: "下一张" }).click();
  await viewer.getByText("2 / 2").waitFor();
  await page.keyboard.press("Escape");
  await viewer.waitFor({ state: "hidden" });
  await page.getByRole("button", { name: "向尚家璇打个招呼" }).click();
  await page.getByText("你好呀！").waitFor();
  await page
    .getByRole("contentinfo")
    .getByRole("button", { name: "联系我" })
    .click();
  await page.locator("dialog .email").waitFor();
  await page.locator('dialog a[href="tel:19824349539"]').waitFor();
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator("header nav").evaluate((nav) => {
    nav.addEventListener("transitionrun", (event) => {
      if (
        event.pseudoElement === "::before" &&
        event.propertyName === "transform"
      )
        nav.dataset.sliding = "true";
    });
  });
  await page.click('header nav a[href="/work/"]');
  await checkRoute("/work/");
  await page.waitForFunction(() => {
    const nav = document.querySelector("header nav");
    const highlight = getComputedStyle(nav, "::before");
    const [first, second] = nav.querySelectorAll("a");
    return (
      nav.dataset.sliding === "true" &&
      Math.abs(
        new DOMMatrix(highlight.transform).m41 -
          (second.offsetLeft - first.offsetLeft),
      ) < 1
    );
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "networkidle" });
  await checkRoute("/work/");
  assert.equal(await page.locator(".job").count(), 4);
  await page.locator(".job summary").first().click();
  await page.locator(".job details[open]").getByText(/Redis/).waitFor();
  await page.locator(".job summary").first().click();
  await page.click(".theme");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await page.click(".theme");
  assert.equal(await page.locator(".keyboard, .keys").count(), 0);
  assert.equal(await page.locator("main .sectionTitle").count(), 1);
  const actionTarget = "/work/";
  await navigate("/");
  await page.click(".current");
  await checkRoute(actionTarget);
  await page.goBack();
  await checkRoute("/");
  await page.goForward();
  await checkRoute(actionTarget);
  for (const width of [320, 390, 768, 781, 820, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(url, { waitUntil: "networkidle" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
    const footerIcons = page.locator("footer .footerIcon");
    assert.equal(await footerIcons.count(), 2);
    assert(
      await footerIcons.evaluateAll((icons) =>
        icons.every(
          (el) =>
            el.getBoundingClientRect().width >= 40 &&
            el.getBoundingClientRect().left > innerWidth / 2,
        ),
      ),
    );
    if (width === 390) {
      if (process.env.UPDATE_PREVIEW) {
        await page.screenshot({ path: "preview-mobile.png" });
      }
      await page.click("footer button.footerIcon");
      await page.locator("dialog .email").waitFor();
      await page.keyboard.press("Escape");
      await finch.click();
      await viewer.getByText("1 / 2").waitFor();
      await page.keyboard.press("Escape");
    }
    await checkRoute("/");
    const homeFooter = await footerLayout();
    await navigate("/work/");
    await page.locator(".job").first().waitFor();
    const logos = page.locator(".companyLogo img");
    assert.equal(await logos.count(), 4);
    assert.equal(
      await logos.evaluateAll(async (imgs) => {
        await Promise.all(imgs.map((img) => img.decode()));
        return new Set(imgs.map((img) => img.currentSrc)).size;
      }),
      4,
    );
    assert.deepEqual(await footerLayout(), homeFooter, "footer at " + width);
    await page.locator(".job summary").first().click();
    assert.deepEqual(
      await footerLayout(),
      homeFooter,
      "expanded footer at " + width,
    );
    if (projectsEnabled) {
      await navigate("/projects/");
      await page.locator(".project").first().waitFor();
    }
  }
  if (projectsEnabled) {
    await page.reload({ waitUntil: "networkidle" });
    await checkRoute("/projects/");
    await page.locator(".project").first().click();
    await checkRoute("/projects/smart-logistics/", "/projects/");
    await page.click(".next");
    await checkRoute("/projects/forest-watch/", "/projects/");
    await page.click(".back");
    await checkRoute("/projects/");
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
      await checkRoute("/projects/");
    }
  } else {
    for (const path of [
      "projects/",
      "projects/smart-logistics/",
      "projects/forest-watch/",
      "projects/sim2real-fire/",
    ]) {
      await page.goto(url + path, { waitUntil: "networkidle" });
      await page.getByRole("heading", { name: "404" }).waitFor();
      assert.equal(await page.locator(".works, .article").count(), 0);
    }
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
