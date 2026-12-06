import { expect, test, type Page } from "@playwright/test";

const canvas = (page: Page) => page.locator("canvas");
const scrollTo = async (page: Page, progress: number) => {
  await page.evaluate((value) => {
    const scroller = document.scrollingElement!;
    window.scrollTo(0, (scroller.scrollHeight - scroller.clientHeight) * value);
  }, progress);
};
const rendered = (page: Page, frame: number) =>
  expect(canvas(page)).toHaveAttribute("data-frame", String(frame), {
    timeout: 15_000,
  });

test("first/last endpoints, reverse scrolling, final hold, and no autoplay", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await rendered(page, 1);
  await page.waitForTimeout(300);
  await rendered(page, 1);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Steven A.",
  );
  await page.screenshot({ path: "test-results/desktop-home.png" });
  await scrollTo(page, 0.5);
  await rendered(page, 60);
  await scrollTo(page, 1);
  await rendered(page, 118);
  await page.waitForTimeout(300);
  await rendered(page, 118);
  await page.screenshot({ path: "test-results/desktop-final.png" });
  await scrollTo(page, 0.25);
  await rendered(page, 30);
  await scrollTo(page, 0);
  await rendered(page, 1);
  expect(errors).toEqual([]);
});

test("portrait/landscape resizing retains frame and caps pixel density", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  await rendered(page, 1);
  expect(
    await canvas(page).evaluate(
      (element) => (element as HTMLCanvasElement).width,
    ),
  ).toBe(780);
  await page.screenshot({ path: "test-results/mobile-first.png" });
  await scrollTo(page, 1);
  await rendered(page, 118);
  await page.screenshot({ path: "test-results/mobile-final.png" });
  await page.setViewportSize({ width: 844, height: 390 });
  await scrollTo(page, 1);
  await rendered(page, 118);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await scrollTo(page, 0);
  await rendered(page, 1);
  await context.close();
});

test("slow loads preserve the displayed frame; missing target is skipped gracefully", async ({
  page,
}) => {
  let active = 0;
  let peak = 0;
  await page.route("**/sequence/**", async (route) => {
    if (route.request().resourceType() === "fetch") {
      active++;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 80));
      if (route.request().url().endsWith("ezgif-frame-060.jpg")) {
        active--;
        await route.fulfill({ status: 404, body: "" });
        return;
      }
      const response = await route.fetch();
      active--;
      await route.fulfill({ response });
    } else await route.continue();
  });
  await page.goto("/");
  await rendered(page, 1);
  await scrollTo(page, 0.5);
  await page.waitForTimeout(1000);
  expect(await canvas(page).getAttribute("data-frame")).not.toBeNull();
  expect(await canvas(page).getAttribute("data-frame")).not.toBe("60");
  await expect(canvas(page)).toHaveCSS("opacity", "1");
  await scrollTo(page, 1);
  await rendered(page, 118);
  expect(peak).toBeLessThanOrEqual(4);
  await page.unrouteAll({ behavior: "wait" });
});

test("reduced motion has one static frame, no scroll runway, and no sequence preload", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const frames = new Set<string>();
  page.on("request", (request) => {
    if (request.url().includes("/sequence/")) frames.add(request.url());
  });
  await page.goto("/");
  await rendered(page, 1);
  expect(
    await page
      .locator(".sequence")
      .evaluate((element) => element.clientHeight <= innerHeight + 1),
  ).toBe(true);
  expect(frames.size).toBe(1);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await scrollTo(page, 1);
  await rendered(page, 118);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await rendered(page, 1);
});

test("an unavailable first image falls back to a real neighboring frame", async ({
  page,
}) => {
  await page.route("**/sequence/ezgif-frame-001.jpg", (route) =>
    route.fulfill({ status: 404, body: "" }),
  );
  await page.goto("/");
  await expect(canvas(page)).toHaveAttribute("data-frame", /^[2-6]$/, {
    timeout: 15000,
  });
  await expect(canvas(page)).toHaveCSS("opacity", "1");
  await scrollTo(page, 1);
  await rendered(page, 118);
});
