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
  const TILE = 16;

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
    rect(0, 0, WIDTH, HEIGHT, palette.grass);
    for (let y = 0; y < HEIGHT; y += TILE) {
      for (let x = 0; x < WIDTH; x += TILE) {
        const variation = ((x / TILE) * 7 + (y / TILE) * 11) % 5;
        if (variation === 0) rect(x + 3, y + 5, 2, 2, palette.grassLight);
        if (variation === 2) rect(x + 11, y + 10, 2, 2, palette.grassDark);
        if (variation === 4) rect(x + 6, y + 13, 1, 2, "#91bd68");
      }
    }
  }

  function drawPath() {
    // A simple winding village path, built from chunky pixel-art blocks.
    const sections = [
      [184, 270, 112, 0],
      [176, 226, 122, 28],
      [194, 190, 102, 32],
      [224, 158, 90, 28],
      [250, 132, 86, 24],
      [282, 104, 82, 26],
      [310, 78, 78, 26]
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
    // Shadow and walls.
    rect(x + 3 * s, y + 27 * s, 57 * s, 7 * s, "rgba(42, 65, 39, 0.22)");
    rect(x + 8 * s, y + 12 * s, 48 * s, 24 * s, palette.wallDark);
    rect(x + 11 * s, y + 14 * s, 42 * s, 20 * s, palette.wall);
    // Roof.
    rect(x + 3 * s, y + 9 * s, 58 * s, 7 * s, palette.roof);
    rect(x + 9 * s, y + 3 * s, 46 * s, 8 * s, palette.roofLight);
    rect(x + 16 * s, y, 31 * s, 5 * s, palette.roof);
    // Door and windows.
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

  function drawPlayer() {
    // Temporary adventurer marker. A real customisable sprite comes later.
    const x = 232;
    const y = 207;
    rect(x - 3, y + 17, 22, 4, "rgba(35, 55, 36, 0.25)");
    // Boots.
    rect(x + 2, y + 13, 5, 5, "#574334");
    rect(x + 12, y + 13, 5, 5, "#574334");
    // Body and cloak.
    rect(x + 1, y + 5, 16, 10, "#315b73");
    rect(x + 3, y + 7, 12, 7, "#477f91");
    rect(x - 1, y + 7, 4, 8, "#315b73");
    // Head and hair.
    rect(x + 4, y, 10, 8, "#e5b887");
    rect(x + 3, y - 1, 12, 4, "#674633");
    rect(x + 5, y + 3, 2, 2, "#463d32");
    // Small adventurer satchel.
    rect(x + 15, y + 8, 5, 6, "#a87943");
    rect(x + 16, y + 9, 3, 3, "#d2ad68");
  }

  function drawScene() {
    context.imageSmoothingEnabled = false;
    drawGround();
    drawPath();

    // A few flowers and tufts make the meadow feel less repetitive.
    const flowers = [
      [42, 58, "#f2e4b4"], [88, 198, "#e8c6d2"], [135, 90, "#f2e4b4"],
      [385, 190, "#e8c6d2"], [427, 65, "#f2e4b4"], [365, 235, "#e8c6d2"],
      [72, 245, "#f2e4b4"], [154, 151, "#e8c6d2"]
    ];
    for (const [x, y, color] of flowers) {
      rect(x, y, 3, 3, color);
      rect(x + 1, y + 3, 1, 3, "#477b49");
    }

    // Village buildings in the upper part of the meadow.
    drawHouse(322, 43, 1);
    drawHouse(393, 105, 0.78);
    drawHouse(73, 119, 0.9);

    // Trees frame the clearing and the village.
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

    drawSign(293, 177);
    drawPlayer();
  }

  function frame() {
    drawScene();
    window.requestAnimationFrame(frame);
  }

  frame();
})();
