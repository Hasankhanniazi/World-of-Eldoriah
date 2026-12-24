"use strict";

(() => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d", { alpha: false });
  if (!context) {
    canvas.insertAdjacentHTML("afterend", "<p role=\"alert\">Your browser could not start the game canvas.</p>");
    return;
  }

  const WIDTH = 480;
  const HEIGHT = 270;
  const WORLD_WIDTH = 960;
  const WORLD_HEIGHT = 540;
  const TILE = 16;
  const PLAYER_WIDTH = 20;
  const PLAYER_HEIGHT = 21;
  const PLAYER_SPEED = 105;

  const palette = {
    grass: "#78a85a",
    grassLight: "#83b765",
    grassDark: "#68964f",
    path: "#c8a875",
    pathLight: "#d7ba89",
    pathDark: "#b18e60",
    tree: "#315f3e",
    treeLight: "#477b49",
    treeDark: "#264d36",
    roof: "#8b5545",
    roofLight: "#a96850",
    wall: "#e3c98e",
    wallDark: "#b99a68",
    outline: "#344b38"
  };

  function rect(x, y, width, height, color) {
    context.fillStyle = color;
    context.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  function drawGround() {
    rect(0, 0, WORLD_WIDTH, WORLD_HEIGHT, palette.grass);
    for (let y = 0; y < WORLD_HEIGHT; y += TILE) {
      for (let x = 0; x < WORLD_WIDTH; x += TILE) {
        const variation = ((x / TILE) * 7 + (y / TILE) * 11) % 5;
        if (variation === 0) rect(x + 3, y + 5, 2, 2, palette.grassLight);
        if (variation === 2) rect(x + 11, y + 10, 2, 2, palette.grassDark);
        if (variation === 4) rect(x + 6, y + 13, 1, 2, "#91bd68");
      }
    }
  }

  function drawPath() {
    // A connected village road network: the north-south lane meets the
    // broad village green, with short branches leading to homes and shops.
    rect(0, 264, WORLD_WIDTH, 44, palette.pathDark);
    rect(0, 267, WORLD_WIDTH, 38, palette.path);
    rect(436, 0, 48, WORLD_HEIGHT, palette.pathDark);
    rect(440, 0, 40, WORLD_HEIGHT, palette.path);
    rect(340, 176, 210, 34, palette.pathDark);
    rect(344, 179, 202, 28, palette.path);
    rect(548, 286, 112, 34, palette.pathDark);
    rect(552, 289, 104, 28, palette.path);
    rect(250, 306, 34, 92, palette.pathDark);
    rect(253, 306, 28, 88, palette.path);
    rect(480, 90, 90, 30, palette.pathDark);
    rect(480, 93, 86, 24, palette.path);
    rect(480, 388, 120, 30, palette.pathDark);
    rect(480, 391, 116, 24, palette.path);
    // Pale stones make the main lane feel walked-in rather than tiled.
    for (let x = 18; x < WORLD_WIDTH; x += 74) {
      rect(x, 282 + ((x / 74) % 2) * 7, 9, 3, palette.pathLight);
    }
    for (let y = 18; y < WORLD_HEIGHT; y += 76) {
      rect(458 + ((y / 76) % 2) * 8, y, 3, 8, palette.pathLight);
    }
  }

  function drawTree(x, y, size = 1) {
    const s = size;
    rect(x + 7 * s, y + 19 * s, 7 * s, 13 * s, "#755239");
    rect(x + 2 * s, y + 8 * s, 18 * s, 15 * s, palette.treeDark);
    rect(x + 5 * s, y + 2 * s, 17 * s, 16 * s, palette.tree);
    rect(x + 9 * s, y, 11 * s, 12 * s, palette.treeLight);
    rect(x + 7 * s, y + 7 * s, 4 * s, 4 * s, "#6d9850");
  }

  function drawHouse(x, y, scale = 1) {
    const s = scale;
    rect(x + 3 * s, y + 27 * s, 57 * s, 7 * s, "rgba(42, 65, 39, 0.22)");
    rect(x + 8 * s, y + 12 * s, 48 * s, 24 * s, palette.wallDark);
    rect(x + 11 * s, y + 14 * s, 42 * s, 20 * s, palette.wall);
    rect(x + 3 * s, y + 9 * s, 58 * s, 7 * s, palette.roof);
    rect(x + 9 * s, y + 3 * s, 46 * s, 8 * s, palette.roofLight);
    rect(x + 16 * s, y, 31 * s, 5 * s, palette.roof);
    rect(x + 29 * s, y + 22 * s, 10 * s, 12 * s, "#684936");
    rect(x + 14 * s, y + 19 * s, 8 * s, 7 * s, "#7ca6a0");
    rect(x + 45 * s, y + 19 * s, 6 * s, 7 * s, "#7ca6a0");
    rect(x + 17 * s, y + 19 * s, 2 * s, 7 * s, "#d7e0ae");
    rect(x + 14 * s, y + 22 * s, 8 * s, 2 * s, "#d7e0ae");
  }

  function drawSign(x, y) {
    rect(x + 7, y + 13, 4, 18, "#735037");
    rect(x, y, 22, 15, "#a77a4c");
    rect(x + 2, y + 2, 18, 11, "#d5b779");
    rect(x + 5, y + 5, 12, 2, "#6b6541");
    rect(x + 5, y + 9, 8, 1, "#6b6541");
  }

  const player = { x: 232, y: 207 };
  const camera = { x: 0, y: 0 };
  const keys = Object.create(null);
  let destination = null;
  let lastFrame = 0;
  const joystick = { active: false, pointerId: null, x: 0, y: 0 };
  const joystickBase = document.getElementById("virtual-joystick");
  const joystickKnob = document.getElementById("joystick-knob");
  const JOYSTICK_DEAD_ZONE = 0.14;

  // Village scenery is data-driven so new locations can reuse the same
  // drawing and collision rules instead of adding unrelated coordinates.
  const buildings = [
    { id: "greenvale-inn", name: "Greenvale Inn", type: "inn", x: 520, y: 112, scale: 1.05 },
    { id: "north-cottage", name: "Miller's Cottage", type: "home", x: 322, y: 112, scale: 0.92 },
    { id: "east-home", name: "Village Home", type: "home", x: 690, y: 165, scale: 1 },
    { id: "market-shop", name: "Greenvale Market", type: "shop", x: 610, y: 350, scale: 0.82 },
    { id: "south-cottage", name: "Field Cottage", type: "home", x: 270, y: 360, scale: 0.86 },
    { id: "farmhouse", name: "Greenvale Farm", type: "farm", x: 805, y: 72, scale: 1 }
  ];

  const trees = [
    { x: 18, y: 24, scale: 1.15 }, { x: 55, y: 20, scale: 0.9 },
    { x: 115, y: 28, scale: 1.1 }, { x: 425, y: 22, scale: 1.2 },
    { x: 454, y: 76, scale: 0.9 }, { x: 28, y: 178, scale: 1.1 },
    { x: 88, y: 220, scale: 0.8 }, { x: 420, y: 213, scale: 1.1 },
    { x: 458, y: 177, scale: 0.9 }, { x: 342, y: 220, scale: 0.8 },
    { x: 445, y: 275, scale: 1.15 }, { x: 495, y: 230, scale: 1 },
    { x: 750, y: 255, scale: 1.2 }, { x: 870, y: 195, scale: 1.1 },
    { x: 845, y: 415, scale: 1.2 }, { x: 375, y: 425, scale: 1.1 },
    { x: 555, y: 470, scale: 1.2 }, { x: 710, y: 475, scale: 1.1 },
    { x: 915, y: 330, scale: 1.15 }, { x: 155, y: 390, scale: 1.1 },
    { x: 205, y: 65, scale: 1.0 }, { x: 760, y: 25, scale: 1.0 }
  ];

  const obstacles = [
    ...buildings.map(building => ({
      x: building.x + 3 * building.scale,
      y: building.y + 12 * building.scale,
      w: 57 * building.scale,
      h: 24 * building.scale
    })),
    ...trees.map(tree => ({
      x: tree.x + 2 * tree.scale,
      y: tree.y + 8 * tree.scale,
      w: 20 * tree.scale,
      h: 15 * tree.scale
    })),
    // The well, market counters and fence rails are solid scenery too.
    { x: 463, y: 263, w: 30, h: 22 },
    { x: 584, y: 315, w: 34, h: 18 },
    { x: 630, y: 315, w: 34, h: 18 },
    { x: 755, y: 360, w: 114, h: 4 },
    { x: 755, y: 360, w: 4, h: 76 },
    { x: 860, y: 360, w: 4, h: 76 },
    { x: 755, y: 432, w: 114, h: 4 },
    { x: 283, y: 85, w: 82, h: 4 },
    { x: 283, y: 85, w: 4, h: 62 },
    { x: 365, y: 85, w: 4, h: 62 },
    // Slightly generous trunk/canopy collision for large southern trees.
    { x: 557, y: 494, w: 24, h: 24 },
    { x: 712, y: 497, w: 22, h: 22 },
    { x: 917, y: 351, w: 24, h: 23 },
    // A few natural barriers frame the village outskirts.
    { x: 8, y: 470, w: 130, h: 18 },
    { x: 820, y: 505, w: 120, h: 18 }
  ];

  function playerBox(x = player.x, y = player.y) {
    return { x: x + 3, y: y + 7, w: 14, h: 12 };
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x &&
      a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function canMoveTo(x, y) {
    const box = playerBox(x, y);
    if (box.x < 0 || box.y < 0 || box.x + box.w > WORLD_WIDTH || box.y + box.h > WORLD_HEIGHT) {
      return false;
    }
    return !obstacles.some(obstacle => overlaps(box, obstacle));
  }

  function movePlayer(dx, dy) {
    // Resolve each axis separately so the player can slide along obstacles.
    if (dx && canMoveTo(player.x + dx, player.y)) player.x += dx;
    if (dy && canMoveTo(player.x, player.y + dy)) player.y += dy;
  }

  function updatePlayer(deltaSeconds) {
    let dx = 0;
    let dy = 0;
    if (keys.ArrowLeft || keys.a) dx -= 1;
    if (keys.ArrowRight || keys.d) dx += 1;
    if (keys.ArrowUp || keys.w) dy -= 1;
    if (keys.ArrowDown || keys.s) dy += 1;
    if (joystick.active) {
      dx = joystick.x;
      dy = joystick.y;
    }

    if (dx || dy) {
      destination = null;
      const length = Math.hypot(dx, dy);
      const distance = PLAYER_SPEED * deltaSeconds / length;
      movePlayer(dx * distance, dy * distance);
      return;
    }

    if (destination) {
      const targetX = destination.x - PLAYER_WIDTH / 2;
      const targetY = destination.y - PLAYER_HEIGHT / 2;
      const differenceX = targetX - player.x;
      const differenceY = targetY - player.y;
      const distance = Math.hypot(differenceX, differenceY);
      if (distance < 2) {
        destination = null;
        return;
      }
      const step = Math.min(PLAYER_SPEED * deltaSeconds, distance);
      const oldX = player.x;
      const oldY = player.y;
      movePlayer(differenceX / distance * step, differenceY / distance * step);
      // Stop if the destination is reached or a solid object blocks the route.
      if ((Math.abs(player.x - targetX) < 2 && Math.abs(player.y - targetY) < 2) ||
          (player.x === oldX && player.y === oldY)) {
        destination = null;
      }
    }
  }

  function drawPlayer() {
    const x = player.x;
    const y = player.y;
    rect(x - 1, y + 17, 22, 4, "rgba(35, 55, 36, 0.25)");
    rect(x + 2, y + 13, 5, 5, "#574334");
    rect(x + 12, y + 13, 5, 5, "#574334");
    rect(x + 1, y + 5, 16, 10, "#315b73");
    rect(x + 3, y + 7, 12, 7, "#477f91");
    rect(x - 1, y + 7, 4, 8, "#315b73");
    rect(x + 4, y, 10, 8, "#e5b887");
    rect(x + 3, y - 1, 12, 4, "#674633");
    rect(x + 5, y + 3, 2, 2, "#463d32");
    rect(x + 15, y + 8, 5, 6, "#a87943");
    rect(x + 16, y + 9, 3, 3, "#d2ad68");
  }

  function drawDestination() {
    if (!destination) return;
    context.strokeStyle = "#f5edb5";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(destination.x, destination.y, 6, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = "#f5edb5";
    context.fillRect(destination.x - 1, destination.y - 1, 2, 2);
  }

  function updateCamera() {
    // Keep the player centred whenever the world boundaries allow it.
    // Near an edge, clamp the camera so it never shows space outside the world.
    const targetX = player.x + PLAYER_WIDTH / 2 - WIDTH / 2;
    const targetY = player.y + PLAYER_HEIGHT / 2 - HEIGHT / 2;
    camera.x = Math.max(0, Math.min(WORLD_WIDTH - WIDTH, targetX));
    camera.y = Math.max(0, Math.min(WORLD_HEIGHT - HEIGHT, targetY));
  }

  function drawWell(x, y) {
    rect(x - 13, y + 8, 28, 7, "#6d6c58");
    rect(x - 10, y, 22, 14, "#a9a18a");
    rect(x - 7, y + 3, 16, 8, "#6b9b9a");
    rect(x - 15, y - 3, 32, 4, "#806044");
    rect(x - 12, y - 7, 3, 16, "#806044");
    rect(x + 11, y - 7, 3, 16, "#806044");
    rect(x - 13, y - 8, 28, 3, "#a77b4d");
  }

  function drawFence(x, y, length, vertical = false) {
    if (vertical) {
      rect(x, y, 4, length, "#8c6843");
      for (let offset = 0; offset < length; offset += 22) {
        rect(x - 2, y + offset, 8, 4, "#bd9660");
      }
    } else {
      rect(x, y, length, 4, "#8c6843");
      for (let offset = 0; offset < length; offset += 22) {
        rect(x + offset, y - 2, 4, 8, "#bd9660");
      }
    }
  }

  function drawField(x, y) {
    rect(x, y, 104, 66, "#9b9a55");
    rect(x + 3, y + 3, 98, 60, "#b3a85e");
    for (let row = 0; row < 5; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        const px = x + 10 + col * 13;
        const py = y + 9 + row * 11;
        rect(px, py, 3, 6, "#557c43");
        rect(px + 1, py - 2, 2, 3, "#d2c66f");
      }
    }
    drawFence(x - 5, y - 5, 114);
    drawFence(x - 5, y - 5, 76, true);
    drawFence(x + 105, y - 5, 76, true);
  }

  function drawBuilding(building) {
    drawHouse(building.x, building.y, building.scale);
    if (building.type === "inn") {
      rect(building.x + 20, building.y + 17, 24, 7, "#4f4935");
      rect(building.x + 22, building.y + 18, 20, 4, "#e6d39a");
      rect(building.x + 29, building.y + 19, 6, 2, "#76513a");
      rect(building.x + 25, building.y - 7, 14, 7, "#7d4c3d");
      rect(building.x + 27, building.y - 5, 10, 3, "#e5d59c");
    } else if (building.type === "shop") {
      rect(building.x + 16, building.y + 7, 31, 5, "#d6b86f");
      rect(building.x + 19, building.y + 8, 25, 3, "#f0dca0");
    } else if (building.type === "farm") {
      rect(building.x + 45, building.y + 14, 7, 9, "#a7c3a0");
      rect(building.x + 47, building.y + 15, 3, 7, "#e8e1b4");
    }
  }

  function drawScene() {
    context.imageSmoothingEnabled = false;
    context.save();
    context.translate(-Math.round(camera.x), -Math.round(camera.y));
    drawGround();
    drawPath();

    // A village green softens the road crossing and gives the settlement a heart.
    rect(372, 218, 190, 116, "#79a85a");
    rect(378, 224, 178, 104, "#82b565");
    for (let i = 0; i < 16; i += 1) {
      const x = 386 + (i * 37) % 165;
      const y = 231 + (i * 19) % 88;
      rect(x, y, 3, 3, i % 2 ? "#e8c6d2" : "#f2e4b4");
      rect(x + 1, y + 3, 1, 3, "#477b49");
    }

    // Small garden patches and farm plots add life beyond the main square.
    drawField(760, 365);
    drawFence(288, 90, 82);
    drawFence(288, 90, 62, true);
    drawFence(370, 90, 62, true);

    drawWell(476, 270);
    drawBuilding(buildings[0]);
    drawBuilding(buildings[1]);
    drawBuilding(buildings[2]);
    drawBuilding(buildings[3]);
    drawBuilding(buildings[4]);
    drawBuilding(buildings[5]);

    // Market awnings beside the shop.
    rect(584, 315, 34, 18, "#8c5547");
    rect(587, 318, 28, 7, "#d8b76e");
    rect(590, 325, 4, 8, "#755239");
    rect(607, 325, 4, 8, "#755239");
    rect(630, 315, 34, 18, "#477b70");
    rect(633, 318, 28, 7, "#d8d19a");
    rect(636, 325, 4, 8, "#755239");
    rect(653, 325, 4, 8, "#755239");

    for (const tree of trees) drawTree(tree.x, tree.y, tree.scale);

    // A sign marks the road into the settlement.
    drawSign(293, 245);
    drawDestination();
    drawPlayer();
    context.restore();
  }

  function canvasPoint(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * WIDTH / bounds.width + camera.x,
      y: (event.clientY - bounds.top) * HEIGHT / bounds.height + camera.y
    };
  }

  canvas.addEventListener("pointerdown", event => {
    const point = canvasPoint(event);
    destination = {
      x: Math.max(PLAYER_WIDTH / 2, Math.min(WORLD_WIDTH - PLAYER_WIDTH / 2, point.x)),
      y: Math.max(PLAYER_HEIGHT / 2, Math.min(WORLD_HEIGHT - PLAYER_HEIGHT / 2, point.y))
    };
  });


  // The on-screen joystick is only rendered on touch-sized layouts.
  // Pointer capture keeps movement stable even when a finger leaves the base.
  function updateJoystick(event) {
    const bounds = joystickBase.getBoundingClientRect();
    const knobSize = joystickKnob.getBoundingClientRect().width;
    const travel = Math.max(1, Math.min(bounds.width, bounds.height) / 2 - knobSize / 2 - 2);
    const radius = travel;
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    let x = (event.clientX - centerX) / radius;
    let y = (event.clientY - centerY) / radius;
    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    const strength = Math.hypot(x, y);
    if (strength < JOYSTICK_DEAD_ZONE) {
      x = 0;
      y = 0;
    }
    joystick.x = x;
    joystick.y = y;
    joystickKnob.style.transform = `translate(calc(-50% + ${x * travel}px), calc(-50% + ${y * travel}px))`;
  }

  function releaseJoystick(event) {
    if (event.pointerId !== joystick.pointerId) return;
    joystick.active = false;
    joystick.pointerId = null;
    joystick.x = 0;
    joystick.y = 0;
    joystickKnob.style.transform = "translate(-50%, -50%)";
  }

  if (joystickBase && joystickKnob) {
    joystickBase.addEventListener("pointerdown", event => {
      if (joystick.active) return;
      event.preventDefault();
      joystick.active = true;
      joystick.pointerId = event.pointerId;
      destination = null;
      joystickBase.setPointerCapture(event.pointerId);
      updateJoystick(event);
    });
    joystickBase.addEventListener("pointermove", event => {
      if (joystick.active && event.pointerId === joystick.pointerId) {
        event.preventDefault();
        updateJoystick(event);
      }
    });
    joystickBase.addEventListener("pointerup", releaseJoystick);
    joystickBase.addEventListener("pointercancel", releaseJoystick);
    joystickBase.addEventListener("lostpointercapture", releaseJoystick);
  }

  window.addEventListener("keydown", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
      event.preventDefault();
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(key)) {
      keys[key] = true;
    }
  });

  window.addEventListener("keyup", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys[key] = false;
  });

  window.addEventListener("blur", () => {
    for (const key of Object.keys(keys)) keys[key] = false;
  });

  function frame(timestamp) {
    const deltaSeconds = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;
    updatePlayer(deltaSeconds);
    updateCamera();
    drawScene();
  
  window.requestAnimationFrame(frame);
  }


  // Fullscreen is optional and only starts after the player taps the control.
  const fullscreenToggle = document.getElementById("fullscreen-toggle");
  const gameShell = document.querySelector(".game-shell");

  function updateFullscreenButton() {
    if (!fullscreenToggle) return;
    const isFullscreen = document.fullscreenElement === gameShell;
    fullscreenToggle.textContent = isFullscreen ? "⛶ Exit fullscreen" : "⛶ Fullscreen";
    fullscreenToggle.setAttribute("aria-label", isFullscreen ? "Exit fullscreen" : "Enter fullscreen");
    fullscreenToggle.title = isFullscreen ? "Exit fullscreen" : "Enter fullscreen";
  }

  if (fullscreenToggle && gameShell) {
    fullscreenToggle.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement === gameShell) {
          await document.exitFullscreen();
        } else if (!document.fullscreenElement && gameShell.requestFullscreen) {
          await gameShell.requestFullscreen();
        }
      } catch (error) {
        // Some mobile browsers restrict fullscreen; the game remains playable.
        fullscreenToggle.title = "Fullscreen is not available in this browser";
      }
    });
    document.addEventListener("fullscreenchange", updateFullscreenButton);
    updateFullscreenButton();
  }

  // A read-only test snapshot is available only when the explicit test query is used.
  // Normal game visitors do not receive this testing interface.
  if (new URLSearchParams(window.location.search).has("test")) {
    Object.defineProperty(window, "__ELDORIAH_TEST__", {
      configurable: false,
      value: Object.freeze({
        canMoveTo: (x, y) => canMoveTo(x, y),
        snapshot: () => ({
          player: { x: player.x, y: player.y },
          camera: { x: camera.x, y: camera.y },
          world: { width: WORLD_WIDTH, height: WORLD_HEIGHT },
          viewport: { width: WIDTH, height: HEIGHT },
          map: { name: "Greenvale Village", buildings: buildings.map(item => item.name), treeCount: trees.length },
          joystick: { active: joystick.active, x: joystick.x, y: joystick.y }
        })
      })
    });
  }

  window.requestAnimationFrame(frame);
})();
