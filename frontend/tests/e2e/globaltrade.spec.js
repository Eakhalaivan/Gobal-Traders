import { expect, test } from "@playwright/test";

const NAVBAR_SECTIONS = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Import", id: "import" },
  { name: "Export", id: "export" },
  { name: "Products", id: "products" },
  { name: "Services", id: "services" },
  { name: "Contact", id: "contact" },
];

test.describe("GlobalTrade Website E2E", () => {
  test("renders home page without runtime errors or horizontal overflow", async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");
    await expect(page.locator("#home")).toBeVisible();
    await expect(page.locator("#home h1")).toContainText("CONNECTING");

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
    expect(pageErrors).toEqual([]);
  });

  test("3D Globe canvas in Hero fits cleanly inside viewport", async ({ page }) => {
    await page.goto("/");
    const globeCanvas = page.locator("#home canvas").first();
    await expect(globeCanvas).toBeVisible();
    await page.waitForTimeout(1100);

    const box = await globeCanvas.boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    expect(box.width).toBeGreaterThan(150);
    expect(box.height).toBeGreaterThan(120);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 2);
  });

  test("navbar links resolve to matching page sections", async ({ page }) => {
    await page.goto("/");
    for (const item of NAVBAR_SECTIONS) {
      await expect(page.locator(`#${item.id}`)).toBeAttached();
    }

    const viewport = page.viewportSize();
    if (viewport.width >= 1024) {
      await page.locator('header nav a[href="#products"]').click();
      await page.waitForTimeout(450);
      const productsBox = await page.locator("#products").boundingBox();
      expect(productsBox).not.toBeNull();
    } else {
      const menuButton = page.locator('header button[aria-expanded]').first();
      await menuButton.click();
      await expect(menuButton).toHaveAttribute("aria-expanded", "true");
      const contactLink = page.locator('a[href="#contact"]:visible').first();
      await expect(contactLink).toBeVisible();
      const drawerBox = await contactLink.boundingBox();
      expect(drawerBox).not.toBeNull();
      expect(drawerBox.height).toBeGreaterThanOrEqual(40);
      await page.locator('a[href="#products"]:visible').first().click();
      await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    }
  });

  test("3D FCL Ocean Freight section supports 5-stage forward and reverse progression", async ({
    page,
  }) => {
    await page.goto("/");
    const voyageSection = page.locator("#maritime-voyage");
    await voyageSection.scrollIntoViewIfNeeded();

    await expect(voyageSection.locator("canvas")).toBeVisible();
    await expect(voyageSection).toContainText("Chennai");
    await expect(voyageSection).toContainText("Singapore");

    const tabs = voyageSection.locator('[role="tab"]');
    await expect(tabs).toHaveCount(5);

    // Progress forward to Stage 03 (Ocean Journey)
    await tabs.nth(2).click();
    await expect(voyageSection.locator("h2")).toContainText("International Ocean Journey");
    await expect(voyageSection).toContainText("In Transit");

    // Progress forward to Stage 05 (Unloading & Delivery)
    await tabs.nth(4).click();
    await expect(voyageSection.locator("h2")).toContainText("Unloading & Delivery");
    await expect(voyageSection).toContainText("Delivered to Warehouse");

    // Reverse back to Stage 01 (FCL Container Loading)
    await tabs.nth(0).click();
    await expect(voyageSection.locator("h2")).toContainText("FCL Container Loading");
    await expect(voyageSection).toContainText("Loading at Origin");
  });

  test("Truck container-loading animation section scrolls cleanly without errors", async ({
    page,
  }) => {
    const pageErrors = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");
    const freightSection = page.locator(".kv-freight-section");
    await freightSection.scrollIntoViewIfNeeded();
    await expect(freightSection).toBeVisible();
    await expect(freightSection.locator(".kv-freight-video")).toBeVisible();

    const box = await freightSection.boundingBox();
    expect(box).not.toBeNull();
    expect(box.height).toBeGreaterThan(1000);

    // Scroll into the middle/end of the freight section and verify strip moves
    await page.evaluate((scrollTarget) => {
      window.scrollTo({ top: scrollTarget, behavior: "instant" });
    }, Math.round(box.y + box.height * 0.65));
    await page.waitForTimeout(350);

    const transformVal = await freightSection
      .locator(".kv-strip")
      .evaluate((el) => getComputedStyle(el).transform);
    expect(transformVal).not.toBe("none");
    expect(pageErrors).toEqual([]);
  });

  test("Logistics route renders 3D Ocean Freight section cleanly", async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/logistics");
    await expect(page.locator("#logistics-voyage")).toBeVisible();
    await expect(page.locator("#logistics-voyage canvas")).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
});
