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
    const sections = [
      [184, 270, 112, 0],
      [176, 226, 122, 28],
      [194, 190, 102, 32],
      [224, 158, 90, 28],
      [250, 132, 86, 24],
      [282, 104, 82, 26],
      [310, 78, 78, 26],
      [350, 65, 90, 26],
      [420, 55, 90, 26],
      [500, 48, 100, 26],
      [580, 42, 100, 26],
      [660, 35, 110, 26],
      [730, 30, 100, 26],
      [220, 270, 82, 28],
      [205, 298, 28, 82],
      [190, 370, 28, 90]
    ];
    for (const [x, y, w, h] of sections) {
      rect(x, y, w, h, palette.pathDark);
      rect(x + 3, y, w - 6, h, palette.path);
    }
    rect(202, 235, 10, 5, palette.pathLight);
    rect(250, 194, 12, 4, palette.pathLight);
    rect(278, 146, 9, 4, palette.pathLight);
    rect(325, 91, 10, 4, palette.pathLight);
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

  // These simple rectangles are the solid parts of houses, trees and the sign.
  // They will be replaced by map-based collision data as the world grows.
  const obstacles = [
    { x: 325, y: 43, w: 58, h: 36 },
    { x: 395, y: 105, w: 46, h: 28 },
    { x: 76, y: 119, w: 52, h: 31 },
    { x: 20, y: 45, w: 21, h: 20 },
    { x: 56, y: 38, w: 19, h: 18 },
    { x: 117, y: 46, w: 22, h: 20 },
    { x: 427, y: 48, w: 23, h: 22 },
    { x: 455, y: 96, w: 18, h: 17 },
    { x: 30, y: 198, w: 22, h: 20 },
    { x: 90, y: 238, w: 17, h: 15 },
    { x: 422, y: 233, w: 22, h: 20 },
    { x: 459, y: 197, w: 18, h: 17 },
    { x: 344, y: 238, w: 17, h: 15 },
    { x: 293, y: 190, w: 22, h: 18 },
    { x: 535, y: 112, w: 58, h: 36 },
    { x: 690, y: 165, w: 58, h: 36 },
    { x: 805, y: 72, w: 58, h: 36 },
    { x: 610, y: 365, w: 46, h: 28 },
    { x: 450, y: 300, w: 22, h: 20 },
    { x: 500, y: 255, w: 22, h: 20 },
    { x: 755, y: 280, w: 22, h: 20 },
    { x: 875, y: 220, w: 22, h: 20 },
    { x: 850, y: 440, w: 22, h: 20 },
    { x: 380, y: 450, w: 22, h: 20 },
    // Collision areas for the three newest trees added to the larger meadow.
    { x: 557, y: 494, w: 24, h: 24 },
    { x: 712, y: 497, w: 22, h: 22 },
    { x: 917, y: 351, w: 24, h: 23 }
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

  function drawScene() {
    context.imageSmoothingEnabled = false;
    context.save();
    context.translate(-Math.round(camera.x), -Math.round(camera.y));
    drawGround();
    drawPath();

    const flowers = [
      [42, 58, "#f2e4b4"], [88, 198, "#e8c6d2"], [135, 90, "#f2e4b4"],
      [385, 190, "#e8c6d2"], [427, 65, "#f2e4b4"], [365, 235, "#e8c6d2"],
      [72, 245, "#f2e4b4"], [154, 151, "#e8c6d2"]
    ];
    for (const [x, y, color] of flowers) {
      rect(x, y, 3, 3, color);
      rect(x + 1, y + 3, 1, 3, "#477b49");
    }

    drawHouse(322, 43, 1);
    drawHouse(393, 105, 0.78);
    drawHouse(73, 119, 0.9);

    drawTree(18, 24, 1.15);
    drawTree(55, 20, 0.9);
    drawTree(115, 28, 1.1);
    drawTree(425, 22, 1.2);
    drawTree(454, 76, 0.9);
    drawTree(28, 178, 1.1);
    drawTree(88, 220, 0.8);
    drawTree(420, 213, 1.1);
    drawTree(458, 177, 0.9);
    drawTree(342, 220, 0.8);

    // Additional landmarks make the test meadow large enough to explore.
    drawHouse(532, 112, 1);
    drawHouse(687, 165, 1);
    drawHouse(802, 72, 1);
    drawHouse(608, 365, 0.78);
    drawTree(445, 275, 1.15);
    drawTree(495, 230, 1);
    drawTree(750, 255, 1.2);
    drawTree(870, 195, 1.1);
    drawTree(845, 415, 1.2);
    drawTree(375, 425, 1.1);
    drawTree(555, 470, 1.2);
    drawTree(710, 475, 1.1);
    drawTree(915, 330, 1.15);

    drawSign(293, 177);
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
          joystick: { active: joystick.active, x: joystick.x, y: joystick.y }
        })
      })
    });
  }

  window.requestAnimationFrame(frame);
})();
