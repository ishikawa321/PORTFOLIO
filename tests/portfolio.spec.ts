import { expect, test } from "@playwright/test";

test("all skill logos load locally and reveal names through keyboard and phone taps", async ({
  browser,
}) => {
  for (const mobile of [false, true]) {
    const context = await browser.newContext({
      viewport: { width: mobile ? 390 : 1440, height: 844 },
      isMobile: mobile,
      hasTouch: mobile,
    });
    const page = await context.newPage();
    await page.goto("/");
    const skills = page.locator("#skills");
    await skills.scrollIntoViewIfNeeded();
    await expect(skills.locator(".skill-logo")).toHaveCount(18);
    const broken = await skills
      .locator(".skill-logo img")
      .evaluateAll(async (images) => {
        const results = await Promise.all(
          images.map(async (element) => {
            const image = element as HTMLImageElement;
            try {
              await image.decode();
              return image.naturalWidth > 0 ? null : image.src;
            } catch {
              return image.src;
            }
          }),
        );
        return results.filter(Boolean);
      });
    expect(broken).toEqual([]);
    for (const name of ["HTML", "React", "Kotlin", "C#", "Avalonia", "GitHub"]) {
      const logo = skills.getByRole("button", { name, exact: true });
      if (mobile) await logo.tap();
      else await logo.focus();
      await expect(logo.getByRole("tooltip")).toBeVisible();
      await expect(logo.getByRole("tooltip")).toHaveText(name);
      await expect(logo.locator(".skill-name")).toBeVisible();
      const bounds = await logo.boundingBox();
      expect(bounds!.width).toBeGreaterThanOrEqual(44);
      expect(bounds!.height).toBeGreaterThanOrEqual(44);
    }
    await page.screenshot({
      path: `test-results/skill-logos-${mobile ? "mobile" : "desktop"}.png`,
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await context.close();
  }
});

test("mobile navigation has accessible targets and follows the current section", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  const nav = page.getByRole("navigation");
  const bounds = await nav.boundingBox();
  expect(bounds!.y).toBeGreaterThan(550);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(667);
  for (const name of ["Work", "About", "Contact"]) {
    const link = nav.getByRole("link", { name, exact: true });
    const box = await link.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect(nav.locator('[aria-current="location"]')).toHaveCount(1);
  }
  await page
    .getByRole("link", { name: "Back to top", exact: true })
    .last()
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("desktop and compact phone layouts keep headings and actions within the viewport", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 375, height: 667 },
    { width: 414, height: 896 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(
      page.getByRole("link", { name: "View my work", exact: true }),
    ).toBeInViewport();
    const header = await page.locator(".site-header").boundingBox();
    const title = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(title!.y).toBeGreaterThan(header!.y + header!.height);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `test-results/refined-home-${viewport.width}.png`,
    });
  }
});

test("tapping the address on mobile opens Gmail with Steven as recipient", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  // Verify real touch activation and the popup destination without opening an account.
  await context.route("https://mail.google.com/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<title>Email compose destination</title>",
    }),
  );
  const page = await context.newPage();
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .tap();
  for (const name of [
    "malnegrosteven01@gmail.com",
    "Let's talk about your project",
  ]) {
    const popupPromise = page.waitForEvent("popup");
    await page.getByRole("link", { name, exact: true }).tap();
    const popup = await popupPromise;
    await popup.waitForLoadState("domcontentloaded");
    const destination = new URL(popup.url());
    expect(destination.hostname).toBe("mail.google.com");
    expect(destination.searchParams.get("to")).toBe(
      "malnegrosteven01@gmail.com",
    );
    await popup.close();
  }
  await context.close();
});

test("transparent sections preserve the portrait and email clicks address Steven", async ({
  page,
}) => {
  await page.goto("/");
  for (const selector of [
    "#about",
    "#work",
    "#skills",
    ".services-section",
    ".experience-section",
    "#contact",
    ".site-footer",
  ]) {
    const style = await page.locator(selector).evaluate((element) => {
      const computed = getComputedStyle(element);
      return {
        background: computed.backgroundColor,
        image: computed.backgroundImage,
        blur: computed.backdropFilter,
      };
    });
    expect(style).toEqual({
      background: "rgba(0, 0, 0, 0)",
      image: "none",
      blur: "none",
    });
  }
  expect(await page.locator("main section[id]").evaluateAll(sections => sections.slice(0, 3).map(section => section.id))).toEqual(["home", "work", "about"]);
  await page.getByRole("navigation").getByRole("link", { name: "Work", exact: true }).click();
  await expect(page.locator(".site-background-shade")).toHaveAttribute("data-content", "true");
  await expect.poll(() => page.locator(".site-background-shade").evaluate(element => Number(getComputedStyle(element, "::after").opacity))).toBeCloseTo(0.76, 2);
  const emailLinks = page.locator('a[href^="https://mail.google.com/"]');
  expect(await emailLinks.count()).toBeGreaterThanOrEqual(3);
  for (const link of await emailLinks.all())
    await expect(link).toHaveAttribute(
      "href",
      "https://mail.google.com/mail/?view=cm&fs=1&to=malnegrosteven01%40gmail.com",
    );
  // Record the clicked destination instead of launching an external mail client.
  await page.evaluate(() =>
    document.addEventListener(
      "click",
      (event) => {
        const link = (event.target as Element).closest(
          'a[href^="mailto:"]',
        ) as HTMLAnchorElement | null;
        if (link) {
          document.body.dataset.emailIntent = link.href;
          event.preventDefault();
        }
      },
      { capture: true },
    ),
  );
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Use your email app instead.", exact: true })
    .click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-email-intent",
    "mailto:malnegrosteven01@gmail.com",
  );
  const gmail = new URL(
    (await page
      .getByRole("link", { name: "malnegrosteven01@gmail.com", exact: true })
      .getAttribute("href"))!,
  );
  expect(gmail.hostname).toBe("mail.google.com");
  expect(gmail.searchParams.get("to")).toBe("malnegrosteven01@gmail.com");
});

test("the background stays full-screen and advances throughout desktop and mobile sections", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    let previousFrame = 0;
    for (const section of ["Work", "About", "Contact"]) {
      await page
        .getByRole("navigation")
        .getByRole("link", { name: section, exact: true })
        .click();
      const expectedFrame = await page.evaluate(() => {
        const scroller = document.scrollingElement!;
        return (
          Math.round(
            (scroller.scrollTop /
              (scroller.scrollHeight - scroller.clientHeight)) *
              117,
          ) + 1
        );
      });
      await expect(page.locator("canvas")).toHaveAttribute(
        "data-frame",
        String(expectedFrame),
      );
      expect(expectedFrame).toBeGreaterThan(previousFrame);
      if (section !== "Contact") expect(expectedFrame).toBeLessThan(118);
      else expect(expectedFrame).toBeLessThanOrEqual(118);
      previousFrame = expectedFrame;
      const box = await page.locator("canvas").boundingBox();
      expect(box?.x).toBe(0);
      expect(box?.y).toBe(0);
      expect(box?.width).toBe(width);
      expect(box?.height).toBe(844);
      await page.screenshot({
        path: `test-results/background-${width}-${section.toLowerCase()}.png`,
      });
    }
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "About", exact: true })
      .click();
    await expect
      .poll(async () =>
        Number(await page.locator("canvas").getAttribute("data-frame")),
      )
      .toBeLessThan(previousFrame);
  }
});

test("navigation, contact destinations, project dialogs and keyboard closing", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(page).toHaveURL(/#work$/);
  await expect(
    page.getByRole("heading", { name: "Selected work." }),
  ).toBeInViewport();
  await page
    .locator("#work")
    .screenshot({ path: "test-results/desktop-work.png" });
  for (const name of ["Bukidnon Explore", "ATELIER.", "Water District Connect", "Audivelle", "CheckMate"]) {
    const trigger = page.getByRole("button", {
      name: `Explore ${name}`,
      exact: true,
    });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
    if (name === "Audivelle" || name === "CheckMate") {
      await expect(dialog.getByRole("link", { name: "View live project" })).toHaveCount(0);
      await expect(dialog.locator(".project-features li")).toHaveCount(4);
      await expect(dialog.locator("img").first()).toBeVisible();
    } else {
      await expect(dialog.getByRole("link", { name: "View live project" })).toBeVisible();
    }
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
  }
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(page).toHaveURL(/#about$/);
  await page
    .locator("#about")
    .screenshot({ path: "test-results/desktop-about.png" });
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(
    page.getByRole("link", {
      name: "Let's talk about your project",
      exact: true,
    }),
  ).toHaveAttribute(
    "href",
    "https://mail.google.com/mail/?view=cm&fs=1&to=malnegrosteven01%40gmail.com",
  );
  await expect(
    page.getByRole("link", { name: "Message on WhatsApp" }),
  ).toHaveAttribute("href", "https://wa.me/639273465701");
  await page
    .locator("#contact")
    .screenshot({ path: "test-results/desktop-contact.png" });
  expect(errors).toEqual([]);
});

test("mobile content, navigation, project details, and narrow-screen overflow", async ({
  page,
}) => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (width === 390) {
      await page.screenshot({ path: "test-results/mobile-portfolio-home.png" });
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Work", exact: true })
        .click();
      await page
        .locator("#work")
        .screenshot({ path: "test-results/mobile-work.png" });
      await page
        .getByRole("button", { name: "Explore ATELIER." })
        .click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Close project details" }),
      ).toBeInViewport();
      await page.getByRole("button", { name: "Close project details" }).click();
      await expect(page.getByRole("dialog")).not.toBeVisible();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Contact", exact: true })
        .click();
      await expect(
        page.getByRole("link", { name: "Message on WhatsApp" }),
      ).toBeInViewport();
      await page
        .locator("#contact")
        .screenshot({ path: "test-results/mobile-contact.png" });
    }
  }
});


test("header hides downwards, returns upwards and keeps mobile navigation available", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const header = page.locator(".site-header");
    await expect(header).toHaveAttribute("data-hidden", "false");
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(header).toHaveAttribute("data-hidden", "true");
    await expect.poll(() => header.evaluate(e => e.getBoundingClientRect().bottom)).toBeLessThanOrEqual(0);
    if (width === 390) await expect(page.getByRole("navigation")).toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 450));
    await expect(header).toHaveAttribute("data-hidden", "false");
    await expect.poll(() => header.evaluate(e => e.getBoundingClientRect().top)).toBe(0);
    await page.evaluate(() => window.scrollTo(0, 700));
    await expect(header).toHaveAttribute("data-hidden", "true");
    await header.getByRole("link", { name: "Steven Malnegro, home" }).focus();
    await expect(header).toHaveAttribute("data-hidden", "false");
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).toHaveAttribute("data-hidden", "false");
  }
});
