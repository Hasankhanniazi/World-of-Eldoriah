# World of Eldoriah

A peaceful 16-bit open-world fantasy RPG featuring villages, exploration, caravans and friendly dragons.

## Project documents

- [Game Design](GAME-DESIGN.md) — the agreed game vision, systems, decisions and open questions.
- [Master Prompt](MASTER-PROMPT.md) — the development instructions and project guardrails.
- [Implementation Status](IMPLEMENTATION-STATUS.md) — what is documented, implemented, pending and tested.

## Project status

The project has moved from design into its first implementation stage. The prototype includes tap-to-move, keyboard movement, obstacle collision and a larger scrolling meadow with a follow camera. The user has confirmed the camera centring and previously faulty tree collision are now working on Android. Automated Playwright browser checks have been added and run through GitHub Actions on pushes and pull requests. This is still a foundation rather than a complete playable RPG.

## Greenvale art preview

A separate playable preview of the detailed Greenvale environment is available at [Greenvale Village Preview](./greenvale-preview.html). It uses the supplied map and sprite atlas. The original prototype remains available on the home page; the preview is not yet a replacement for the main game.

## First prototype files

- `index.html` — game page and scene layout.
- `styles.css` — responsive presentation.
- `src/main.js` — pixel-art test scene, player movement, collision and scrolling camera.

## Initial direction

- Browser-based game using HTML, CSS, JavaScript and Canvas.
- GitHub Pages hosting.
- Desktop and mobile support, with landscape preferred on mobile.
- Free-first, privacy-conscious and local-first.
- Top-down 16-bit fantasy RPG with peaceful exploration, villages, caravans and friendly dragons.
