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


test("virtual joystick moves the player and releases cleanly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?test=1");
  const joystick = page.locator("#virtual-joystick");
  await expect(joystick).toBeVisible();
  const before = await page.evaluate(() => window.__ELDORIAH_TEST__.snapshot().player);
  const bounds = await joystick.boundingBox();
  const startX = bounds.x + bounds.width / 2;
  const startY = bounds.y + bounds.height / 2;

  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX + bounds.width * 0.28, startY, { steps: 5 });
  await page.waitForTimeout(300);

  const moving = await page.evaluate(() => window.__ELDORIAH_TEST__.snapshot());
  expect(moving.joystick.active).toBe(true);
  expect(moving.player.x).toBeGreaterThan(before.x + 10);

  await page.mouse.up();
  await expect.poll(() => page.evaluate(() => window.__ELDORIAH_TEST__.snapshot().joystick.active)).toBe(false);
});


test("portrait suggests landscape while keeping the game responsive", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".orientation-hint")).toBeVisible();
  await expect(page.locator("#game-canvas")).toBeVisible();

  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator(".orientation-hint")).toBeHidden();
  await expect(page.locator("#game-canvas")).toBeVisible();

  const dimensions = await page.locator("#game-canvas").evaluate(canvas => {
    const rect = canvas.getBoundingClientRect();
    return { width: rect.width, height: rect.height, ratio: rect.width / rect.height };
  });
  expect(dimensions.ratio).toBeCloseTo(16 / 9, 1);
});


test("joystick knob is centred at rest and can travel to its full safe boundary", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?test=1");
  const base = page.locator("#virtual-joystick");
  const knob = page.locator("#joystick-knob");
  await expect(base).toBeVisible();
  const initial = await knob.evaluate(element => {
    const knobRect = element.getBoundingClientRect();
    const baseRect = element.parentElement.getBoundingClientRect();
    return {
      knobCenterX: knobRect.left + knobRect.width / 2,
      knobCenterY: knobRect.top + knobRect.height / 2,
      baseCenterX: baseRect.left + baseRect.width / 2,
      baseCenterY: baseRect.top + baseRect.height / 2
    };
  });
  expect(Math.abs(initial.knobCenterX - initial.baseCenterX)).toBeLessThan(1);
  expect(Math.abs(initial.knobCenterY - initial.baseCenterY)).toBeLessThan(1);

  const bounds = await base.boundingBox();
  const centerX = bounds.x + bounds.width / 2;
  const centerY = bounds.y + bounds.height / 2;
  await page.mouse.move(centerX, centerY);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 1, centerY);
  const left = await knob.boundingBox();
  expect(left.x).toBeGreaterThanOrEqual(bounds.x - 1);
  expect(left.x + left.width).toBeLessThan(bounds.x + bounds.width + 1);
  await page.mouse.up();
  const reset = await knob.boundingBox();
  expect(Math.abs((reset.x + reset.width / 2) - centerX)).toBeLessThan(1);
  expect(Math.abs((reset.y + reset.height / 2) - centerY)).toBeLessThan(1);
});

test("fullscreen control is available and does not force fullscreen on page load", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator("#fullscreen-toggle");
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveText(/Fullscreen/);
  expect(await page.evaluate(() => document.fullscreenElement === null)).toBe(true);
});


test("Greenvale Village map exposes its named landmarks and reusable scenery data", async ({ page }) => {
  await page.goto("/?test=1");
  const map = await page.evaluate(() => window.__ELDORIAH_TEST__.snapshot().map);
  expect(map.name).toBe("Greenvale Village");
  expect(map.buildings).toHaveLength(6);
  expect(map.buildings).toContain("Greenvale Inn");
  expect(map.buildings).toContain("Greenvale Market");
  expect(map.treeCount).toBeGreaterThanOrEqual(20);

  const clearVillageGreen = await page.evaluate(() =>
    window.__ELDORIAH_TEST__.canMoveTo(400, 250)
  );
  const solidWell = await page.evaluate(() =>
    window.__ELDORIAH_TEST__.canMoveTo(470, 250)
  );
  const solidMarketStall = await page.evaluate(() =>
    window.__ELDORIAH_TEST__.canMoveTo(581, 310)
  );
  expect(clearVillageGreen).toBe(true);
  expect(solidWell).toBe(false);
  expect(solidMarketStall).toBe(false);
});


test("Greenvale renders a varied crisp pixel-art scene", async ({ page }) => {
  await page.goto("/");
  const visual = await page.locator("#game-canvas").evaluate(canvas => {
    const context = canvas.getContext("2d");
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const colours = new Set();
    for (let i = 0; i < pixels.length; i += 4 * 29) {
      colours.add((pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2]);
    }
    return { colours: colours.size, smoothing: context.imageSmoothingEnabled };
  });
  expect(visual.colours).toBeGreaterThan(18);
  expect(visual.smoothing).toBe(false);
});


test("static village scenery is cached instead of redrawn every frame", async ({ page }) => {
  await page.goto("/?test=1");
  const rendering = await page.evaluate(() =>
    window.__ELDORIAH_TEST__.snapshot().rendering
  );
  expect(rendering.staticSceneCached).toBe(true);
  expect(rendering.mode).toBe("cached-static-scene");
});

test("Claude Greenvale preview loads the full village map and cached artwork", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("/greenvale-preview.html?test=1");
  await expect(page.locator("#game-canvas")).toBeVisible();
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const snapshot = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot());
  expect(snapshot.world).toEqual({ width: 1800, height: 1400 });
  expect(snapshot.objectCount).toBe(1366);
  expect(snapshot.solidCount).toBeGreaterThan(100);
  expect(snapshot.cached).toBe(true);
  expect(pageErrors).toEqual([]);
});

test("Claude Greenvale preview supports keyboard movement and mobile joystick release", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const before = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().player.x);
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(350);
  await page.keyboard.up("ArrowRight");
  await expect.poll(() => page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().player.x)).toBeGreaterThan(before + 5);

  await page.setViewportSize({ width: 390, height: 844 });
  const joystick = page.locator("#virtual-joystick");
  await expect(joystick).toBeVisible();
  const bounds = await joystick.boundingBox();
  const x = bounds.x + bounds.width / 2, y = bounds.y + bounds.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + bounds.width * 0.25, y, { steps: 4 });
  await expect.poll(() => page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().joystick.active)).toBe(true);
  await page.mouse.up();
  await expect.poll(() => page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().joystick.active)).toBe(false);
});


test("Greenvale preview draws the player between foreground and background scenery", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const order = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.depthOrder());
  const playerIndex = order.indexOf("player");
  expect(playerIndex).toBeGreaterThan(0);
  expect(order.slice(0, playerIndex).some(name => name === "well" || name === "bench")).toBe(true);
  expect(order.slice(0, playerIndex).filter(name => name.startsWith("stall_")).length).toBe(5);
});

test("Greenvale street lanterns have narrow post collisions and do not block the road centre", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const checks = await page.evaluate(() => ({
    lanternBase: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(747, 637),
    roadCentre: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(750, 720)
  }));
  expect(checks.lanternBase).toBe(false);
  expect(checks.roadCentre).toBe(true);
});


test("Greenvale pond blocks walking through water and has no trees planted inside it", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const checks = await page.evaluate(() => ({
    pondCentre: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(110, 1310),
    dryBank: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(260, 1310),
    treesInsidePond: window.__ELDORIAH_PREVIEW_TEST__.pondTreeCount()
  }));
  expect(checks.pondCentre).toBe(false);
  expect(checks.dryBank).toBe(true);
  expect(checks.treesInsidePond).toBe(0);
});

test("Greenvale windmill blades remain passable while the mill building blocks entry", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const checks = await page.evaluate(() => ({
    rotorArea: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(180, 350),
    buildingBase: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(180, 400)
  }));
  expect(checks.rotorArea).toBe(true);
  expect(checks.buildingBase).toBe(false);
});


test("Greenvale well uses repaired custom stone-and-water artwork", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const snapshot = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot());
  expect(snapshot.objectCount).toBe(1366);
  expect(await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.customWellArtwork)).toBe(true);
});

test("Greenvale planters sit beside the central road, not on its centre line", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const planters = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.planterLayout());
  expect(planters).toContainEqual([850, 620]);
  expect(planters).toContainEqual([1000, 880]);
  expect(planters).toContainEqual([1560, 340]);
  expect(planters).toContainEqual([1180, 1100]);
  expect(planters).not.toContainEqual([1455, 379]);
  expect(planters).not.toContainEqual([900, 670]);
  expect(planters).not.toContainEqual([900, 790]);
});

test("Greenvale central market stalls line the road edges and face the road", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const stalls = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.marketLayout());
  expect(stalls).toEqual([
    ["stall_fruit", 560, 660, 0],
    ["stall_veg", 760, 690, 0],
    ["stall_bread", 1020, 690, 0],
    ["stall_flower", 1120, 690, 0],
    ["stall_cloth", 1700, 650, 0]
  ]);
});

test("Greenvale removes the tree that stood in the southern road", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const map = await page.evaluate(async () => await (await fetch("./assets/greenvale/map.json")).json());
  expect(map.objects).toContainEqual(["birch2", 600, 1300]);
  expect(map.objects).toContainEqual(["birch2", 800, 850]);
  expect(map.objects).not.toContainEqual(["birch2", 350, 1180]);
  expect(map.objects).not.toContainEqual(["birch2", 500, 1350]);
  expect(map.objects).not.toContainEqual(["birch2", 220, 1195]);
  expect(map.objects).not.toContainEqual(["birch2", 800, 1300]);
});

test("Greenvale replacement well loads the uploaded transparent PNG artwork", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const well = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().well);
  expect(well.loaded).toBe(true);
  expect(well.width).toBeGreaterThan(500);
  expect(well.height).toBeGreaterThan(500);
  expect(await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.customWellArtwork)).toBe(true);
});

test("Greenvale joystick pressure controls walking speed instead of jumping to full speed", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const base = page.locator("#virtual-joystick");
  const bounds = await base.boundingBox();
  const x = bounds.x + bounds.width / 2, y = bounds.y + bounds.height / 2;
  const start = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().player.x);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + bounds.width * 0.12, y, { steps: 4 });
  await page.waitForTimeout(400);
  const slowX = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().player.x);
  await page.mouse.up();
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const fullBounds = await base.boundingBox();
  const fx = fullBounds.x + fullBounds.width / 2, fy = fullBounds.y + fullBounds.height / 2;
  const fullStart = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().player.x);
  await page.mouse.move(fx, fy);
  await page.mouse.down();
  await page.mouse.move(fx + fullBounds.width * 0.28, fy, { steps: 4 });
  await page.waitForTimeout(400);
  const fullX = await page.evaluate(() => window.__ELDORIAH_PREVIEW_TEST__.snapshot().player.x);
  await page.mouse.up();
  expect(slowX - start).toBeGreaterThan(0);
  expect(fullX - fullStart).toBeGreaterThan((slowX - start) * 1.8);
});


test("Greenvale well collision leaves room to approach from the front and sides", async ({ page }) => {
  await page.goto("/greenvale-preview.html?test=1");
  await expect.poll(() => page.evaluate(() => Boolean(window.__ELDORIAH_PREVIEW_TEST__))).toBe(true);
  const checks = await page.evaluate(() => ({
    stoneBase: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(900, 710),
    frontTooClose: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(900, 725),
    frontApproach: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(900, 730),
    leftSide: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(850, 730),
    rightSide: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(950, 730),
    leftApproach: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(830, 730),
    rightApproach: window.__ELDORIAH_PREVIEW_TEST__.canMoveTo(970, 730)
  }));
  expect(checks.stoneBase).toBe(false);
  expect(checks.frontTooClose).toBe(false);
  expect(checks.frontApproach).toBe(true);
  expect(checks.leftSide).toBe(false);
  expect(checks.rightSide).toBe(false);
  expect(checks.leftApproach).toBe(true);
  expect(checks.rightApproach).toBe(true);
});
