const { test, expect } = require("@playwright/test");

test("game page and canvas load without browser errors", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto("/?test=1");
  await expect(page).toHaveTitle("World of Eldoriah");
  await expect(page.locator("#game-canvas")).toBeVisible();
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_TEST__))).toBe(true);
  expect(pageErrors).toEqual([]);
});

test("keyboard movement updates the player and follow camera", async ({ page }) => {
  await page.goto("/?test=1");
  const before = await page.evaluate(() => window.__ELDORIAH_TEST__.snapshot());

  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(500);
  await page.keyboard.up("ArrowRight");

  await expect.poll(async () =>
    page.evaluate(() => window.__ELDORIAH_TEST__.snapshot().player.x)
  ).toBeGreaterThan(before.player.x + 10);

  const after = await page.evaluate(() => window.__ELDORIAH_TEST__.snapshot());
  expect(after.camera.x).toBeGreaterThan(before.camera.x);
  expect(after.camera.x).toBeLessThanOrEqual(after.world.width - after.viewport.width);
});

test("pointer input sets a movement destination without crashing", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto("/?test=1");
  await page.locator("#game-canvas").click({ position: { x: 350, y: 150 } });
  await page.waitForTimeout(100);
  expect(pageErrors).toEqual([]);
});

test("solid tree, house and world boundaries block movement", async ({ page }) => {
  await page.goto("/?test=1");

  const checks = await page.evaluate(() => ({
    tree: window.__ELDORIAH_TEST__.canMoveTo(554, 487),
    house: window.__ELDORIAH_TEST__.canMoveTo(532, 112),
    outsideWorld: window.__ELDORIAH_TEST__.canMoveTo(-20, -20),
    openGrass: window.__ELDORIAH_TEST__.canMoveTo(600, 220)
  }));

  expect(checks.tree).toBe(false);
  expect(checks.house).toBe(false);
  expect(checks.outsideWorld).toBe(false);
  expect(checks.openGrass).toBe(true);
});
