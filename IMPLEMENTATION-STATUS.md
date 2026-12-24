# World of Eldoriah — Implementation Status

> Last updated: 2026-12-24  
> This file records repository and implementation facts. Design agreement does not mean a feature has been coded.

## 1. Repository baseline

- Repository: `Hasankhanniazi/World-of-Eldoriah`
- Default branch: `main`
- Hosting: GitHub Pages, deployed by the combined GitHub Actions workflow.
- Browser testing: Playwright with Chromium, run before deployment.
- The workflow runs automatically on pushes to `main` and can also be started manually.

## 2. Documentation status

| Document | Status |
|---|---|
| `README.md` | Project overview, links and prototype status |
| `GAME-DESIGN.md` | Agreed game design and open decisions |
| `MASTER-PROMPT.md` | Development instructions and project principles |
| `IMPLEMENTATION-STATUS.md` | Actual implementation, test and workflow audit |

## 3. Confirmed design areas

The following areas have design decisions recorded in `GAME-DESIGN.md`:

- Game identity as a peaceful open-world fantasy RPG, 16-bit pixel art and top-down camera.
- Inns/taverns, named NPC adventurers, independent NPC lives, the Adventurers Guild and seven ranks (Copper, Iron, Silver, Gold, Platinum, Mithril and Adamantite).
- Party registration at any time, with up to three NPC recruits plus the player.
- Written-only classic 2D RPG dialogue; no voice conversations.
- Fixed item stack limits; backpack upgrades add inventory slots rather than increasing stack sizes.
- Browser-first, GitHub Pages and free-first technology direction.
- Connected regions, walking-only travel, fog of war and gradual expansion.
- Desktop controls and mobile landscape-first design with portrait support.
- Character customisation, five initial classes and skill progression direction.
- Balanced magic, living NPC routines, simple relationships and dynamic world events.
- Optional combat, non-lethal approaches and no permanent death.
- Open-ended main storyline, handcrafted and dynamic quests, meaningful choices.
- Gold economy, caravans, gathering, crafting, optional houses and limited small shops.
- Optional food benefits with no compulsory hunger/thirst.
- Hybrid inventory, stackable resources, house storage and protected quest items.
- Five item quality levels and proposed equipment slots.
- No equipment durability or breakage.
- IndexedDB local saves, automatic and manual saving, three character slots, no accounts initially and possible future optional cloud sync.

## 4. Implementation status

| Feature | Current status |
|---|---|
| Playable game | Not yet a complete playable RPG; current build is an early movement prototype |
| HTML game page | Implemented and confirmed loading in Android browser |
| Responsive page styling | Implemented; page layout visually checked on Android |
| Canvas rendering / game loop | Implemented and confirmed rendering in Android browser |
| Pixel-art scene | Greenvale Village now has layered meadow tiles, textured paths, detailed trees and buildings, a more detailed well and fences, crop rows, and a subtle framed presentation; visual polish is ongoing and awaits the user's latest Android review |
| Player movement | Keyboard movement and tap-to-move implemented |
| Tap-to-move | Confirmed working by user on Android; tapping another patch changes destination |
| Collision | Buildings, trees, sign, well, market stalls, fenced garden borders and world boundaries have collision; user previously confirmed tree/house collision on Android; new village fixtures await physical Android testing |
| Camera tracking | Follow camera centres the player where world boundaries allow; edge clamping and corrected tree collision were confirmed by user on Android |
| World map / regions | First Greenvale Village map is implemented in the existing 960 × 540 scrolling world; connected wider regions and fog-of-war progression are not started |
| NPCs / world simulation | Not started |
| Adventurers Guild / party system | Not started |
| Written dialogue / conversation system | Not started |
| Quests | Not started |
| Combat / magic | Not started |
| Inventory / equipment | Not started |
| Economy / crafting / property | Not started |
| Mobile controls | Tap-to-move and virtual joystick implemented; joystick movement, diagonal input, release, centring and safe travel are covered by browser tests; user confirmed joystick behaviour on Android |
| IndexedDB save system | Not started |
| Save export/import | Not started |
| Automated browser tests | Ten Playwright checks pass: page/canvas load; keyboard movement and camera; pointer input; collision and world boundaries; joystick movement/release; responsive portrait/landscape layout; joystick centring and safe travel; optional fullscreen availability; Greenvale map landmarks and clear village-green movement; varied crisp pixel-art rendering |
| GitHub Pages deployment | Live deployment is enabled and the combined workflow has successfully deployed after passing browser tests |

## 5. Browser test and deployment audit

The following records describe the actual GitHub Actions runs. A passing workflow run means the automated checks passed; it does not mean every planned game feature is implemented.

| Browser workflow run | Result | What happened |
|---|---|---|
| #1 | Failed | Initial Playwright test could not access the test-only game snapshot at the expected time. The test interface had been placed inside the animation-frame callback, so it was not available before the first frame. The Pages deployment workflow for that commit separately succeeded, but the browser test failed. |
| #2 | Passed | Moved the test-only interface setup so it runs before the first animation-frame request. All three initial browser tests passed. This fixed the #1 failure. |
| #3 | Passed | Added a read-only movement/collision check to the test interface and a fourth Playwright test covering tree, house, world-boundary and open-ground movement. All four tests passed. |
| #4 | Passed | Re-ran the four-test suite after recording the passing baseline in this status document. All four tests passed. |
| #5 | Passed | First automatic run of the combined Browser Tests and Deploy workflow after the workflow consolidation. Browser tests passed, then the website deployment job passed. |
| #6 | Passed | Manual run of the combined workflow. Browser tests passed, then the website deployment job passed. |

### Run links

- [Run #1 — failed initial browser test](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51415206489)
- [Run #2 — test setup fix verified](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51415501320)
- [Run #3 — four browser checks passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51415791904)
- [Run #4 — four browser checks passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51416009730)
- [Run #5 — automatic test and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51417842025)
- [Run #6 — manual test and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51418422722)

### Artifacts and deployment package

- The workflow does not use the general `actions/upload-artifact` action to publish downloadable test reports, screenshots or build files.
- The Pages deployment job does use `actions/upload-pages-artifact` to create the internal `github-pages` package required by GitHub Pages. This is expected and must remain enabled for deployment.
- GitHub's artifact record for run #6 shows one `github-pages` package (6,485 bytes, not expired). This is the deployment package, not an accidental Playwright test artifact.
- No separate browser-test artifact upload is configured.

### What has been manually checked

- The user confirmed the live site loads and the prototype is visible in an Android browser.
- The user tested tap-to-move, changing destinations, collision against trees and houses, camera following/centering and camera boundary behaviour on Android.
- The user confirmed on Android that the joystick thumb rests in the centre, reaches its safe boundary and returns to centre on release; joystick movement works in all directions and diagonally, stops on release, and can be alternated with tap-to-move.
- The user confirmed the optional fullscreen control expands the game in portrait and landscape and exits normally.
- The new Greenvale Village map and its well, market-stall and fence collisions have passed automated browser tests, but the user has not yet reported a physical Android test of this latest village build.
- The Playwright checks in runs #1–#6 are automated GitHub Actions tests. The Android checks are separate manual tests of the live game; do not describe the user as having manually run each Playwright workflow.
- Keyboard movement is covered by automated browser tests; a separate physical-keyboard user test has not been recorded.
- No save/load behaviour has been implemented or tested.

### Run #7

- **Result:** Passed. The Playwright browser-check job completed successfully, followed by the GitHub Pages deployment job.
- **Change under test:** Documentation-only audit update for runs #1–#6; no game code changed in this run.
- **What it fixed:** No gameplay bug. It verified that the combined test-and-deploy workflow remained healthy after the documentation commit.
- **Deployment:** Successful. The website was deployed to GitHub Pages.
- [Run #7 — browser tests and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51419682205)

### Runs #8–#12 — Virtual joystick implementation

| Run | Commit change | Browser tests | Deployment | What it accomplished |
|---|---|---|---|---|
| #8 | Added joystick movement logic in `src/main.js`: directional input, diagonal support, dead zone, pointer tracking/capture, and automatic release. | Passed | Passed | Added the joystick movement engine. |
| #9 | Added the joystick control markup to `index.html`, wrapped the canvas so the control can sit over it, updated the controls hint and labelled the build Prototype 0.4. | Passed | Passed | Added the visible control to the game screen. |
| #10 | Added responsive joystick styling in `styles.css`, including its base, ring, knob and touch-device visibility. | Passed | **Failed** | The game tests passed. Deployment failed because GitHub's Pages deploy action reported that it could not find the `github-pages` artifact, even though the upload step had successfully created and uploaded it. This was an artifact-availability/API issue at deployment time, not a joystick code or Playwright test failure. |
| #11 | Added a fifth Playwright test for joystick visibility, movement while held, and returning to inactive after release. | Passed | Passed | Automated joystick movement and release checks were added and passed. |
| #12 | Updated this implementation audit to record Run #7 and the joystick work. No gameplay code changed in this commit. | Passed | Passed | Verified the full workflow after the audit update. |

- [Run #8 — joystick movement logic](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51420561008)
- [Run #9 — joystick markup and Prototype 0.4 label](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51420573372)
- [Run #10 — joystick styling; deployment artifact lookup failed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51420580827)
- [Run #11 — joystick automated test added](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51420588338)
- [Run #12 — implementation audit update](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51420597448)

**Run #10 investigation:** The browser-test job passed. The Pages package upload step also passed and reported artifact ID `17700700750`; the subsequent deploy step reported “Found 0 artifact(s)” and stopped. Runs #11 and #12 subsequently completed deployment successfully. This indicates a transient GitHub artifact lookup/availability failure. The later successful deployment superseded the failed deployment attempt, but it did not change or repair joystick code.

### Virtual joystick test coverage and manual verification

- The automated joystick tests use mobile-sized Chromium viewports and pointer simulation. They check movement/release, resting alignment, travel within the safe boundary and return to centre.
- Automated browser checks are not a substitute for physical touch testing. The user separately confirmed the joystick behaviour on an Android phone.
- The user confirmed that tap-to-move and joystick controls can be alternated, and that the joystick does not accidentally trigger a destination tap elsewhere.
- The user confirmed portrait/landscape rotation and the optional fullscreen control on Android. The fullscreen button expands the game in both orientations and exits normally.
- The latest automated suite contains ten Playwright tests. It checks fullscreen control availability and that fullscreen is not forced on page load; actual fullscreen interaction was manually verified on Android.
- No save/load behaviour has been implemented or tested.

### Runs #13–#20 — Workflow audit and mobile experience completion

| Run | Commit change | Browser tests | Deployment | What it accomplished |
|---|---|---|---|---|
| #13 | Added documentation-only path exclusions so docs-only commits do not trigger unnecessary deployments. | Passed | Passed | Verified the combined workflow after the path-filter change; no gameplay change. |
| #14 | Refined the portrait/landscape hint and compact landscape layout; added an orientation responsiveness test. | Passed (6 tests) | Failed | Browser tests passed and the Pages package uploaded, but deployment failed because the deploy action encountered artifact lookup/metadata problems; retrying created duplicate `github-pages` artifacts. This was a deployment-stage problem, not a layout/test failure. |
| #15 | Added `actions: read` to the deployment job permissions. | Passed | Passed | Fixed the deployment job's ability to read workflow artifacts; verified by successful deployment. |
| #16 | Added the optional fullscreen control and moved the scene heading into the game frame. | Passed | Passed | Added the fullscreen entry point and improved in-game overlay placement. |
| #17 | Corrected the joystick knob's resting alignment and added fullscreen layout styling. | Passed | Passed | Fixed the off-centre joystick thumb and established fullscreen game-shell styling. |
| #18 | Improved joystick travel calculation and implemented the optional Fullscreen toggle using the browser Fullscreen API. | Passed | Failed | Browser tests and Pages package upload passed. Deployment was rejected because the earlier #16 deployment was still in progress. This was a concurrent-deployment conflict, not a game-code or browser-test failure. |
| #19 | Added tests for joystick centring, full safe-boundary travel, return-to-centre and optional fullscreen availability. | Passed (8 tests) | Passed | Added regression coverage for joystick alignment/travel and verified deployment. |
| #20 | Changed fullscreen game-shell layout to use available height with a grid row that can expand. | Passed (8 tests) | Passed | Improved the fullscreen layout so the game frame can use the available screen height. |

- [Run #13 — workflow path-filter audit](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51421506557)
- [Run #14 — responsive orientation layout; deployment issue](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51421633544)
- [Run #15 — Pages artifact read permission fix](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51422494702)
- [Run #16 — fullscreen control and overlay](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51427707679)
- [Run #17 — joystick centring and fullscreen styling](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51427713543)
- [Run #18 — joystick travel/fullscreen implementation; concurrent deployment conflict](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51427720697)
- [Run #19 — joystick boundary and fullscreen regression tests](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51427727293)
- [Run #20 — fullscreen area expansion](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51427793012)

**Run #18 investigation:** The Playwright job passed and the Pages artifact upload succeeded. The deploy action reported that another deployment from #16 was still in progress. Runs #19 and #20 subsequently deployed successfully, so the transient conflict cleared. No gameplay fix was required for #18. A workflow-level deployment concurrency guard has not yet been added; avoid rapid overlapping deployments where practical.

### Run #21 — First Greenvale Village map

- **Result:** Passed. All existing Playwright browser checks passed, then the GitHub Pages deployment succeeded.
- **Commit:** `d3a085b478da3d8d75007d7a9304ca9bb2e5b115` — `Build the first Greenvale Village map`.
- **Files changed:** `src/main.js`.
- **What changed:** Replaced the disconnected meadow paths and scattered scene drawing with a connected village road network, central green, six data-defined buildings, a well, market awnings, fenced garden areas, a crop field, flowers and a wider tree layout. Building and tree collision rectangles are now generated from reusable scene data, while the established player, camera and mobile controls remain in place.
- **What it fixed/accomplished:** First implementation of Greenvale Village in place of the old test-meadow presentation. It did not add NPCs, dialogue, quests, inventory or saving.
- [Run #21 — Greenvale Village map; browser tests and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51629996859)

### Run #22 — Name the village and add a map regression test

- **Result:** Passed. All nine Playwright browser checks passed, then the GitHub Pages deployment succeeded.
- **Commit:** `3b6f9bcc0ae73c502f530167af3ddc2d05a5d6bd` — `Label Greenvale Village and test its map landmarks`.
- **Files changed:** `index.html`, `tests/game.spec.js`.
- **What changed:** Renamed the scene heading and canvas description from the placeholder meadow to Greenvale Village. Added a ninth Playwright test that checks the map name, six named buildings, at least twenty trees, and that the village green remains clear for movement.
- **What it fixed/accomplished:** Added regression coverage for the first village map and confirmed its named landmarks are present without blocking the central green. No NPC or dialogue functionality was added.
- [Run #22 — Greenvale map landmark test; browser checks and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51630194429)

### Run #23 — Add collision for village fixtures and fences

- **Result:** Passed. All nine Playwright browser checks passed, then the GitHub Pages deployment succeeded.
- **Commit:** `ff8c83fdfa2b88f9f5b63500ac3caf90f512054e` — `Add collision for village fixtures and fences`.
- **Files changed:** `src/main.js`, `tests/game.spec.js`.
- **What changed:** Added solid collision areas for the central well, both market stalls, the crop-field fence and the small garden fence, alongside existing building/tree collisions. Extended the Greenvale regression test to confirm the well and market stall block movement while an open part of the village green remains walkable.
- **What it fixed/accomplished:** Prevents the player from walking through key village fixtures and fence rails. All nine automated browser tests passed and the updated site deployed.
- [Run #23 — village fixture/fence collision; browser tests and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51630534549)

### Runs #24–#28 — Greenvale pixel-art visual polish

| Run | Commit change | Browser tests | Deployment | What it accomplished |
|---|---|---|---|---|
| #24 | Reworked the meadow, tree and building drawing in `src/main.js`: layered grass tiles, varied grass flecks, tree shadows and leaf clusters, roof tiles, chimneys, timber details, windows and doors. | Passed (9 tests) | Passed | First visual-polish pass replaced several flat placeholder shapes with more detailed pixel-art scenery. |
| #25 | Improved the village roads and fixtures in `src/main.js`: warmer packed-earth lanes with wheel ruts and cobbles, a more detailed stone well, and better fence posts/rails and crop rows. | Passed (9 tests) | Passed | Added visual detail to the paths, well, fences and field while retaining existing collision geometry. |
| #26 | Refined `styles.css` with a subtle carved-wood style frame, warmer trim, canvas edge and improved scene-heading depth. | Passed (9 tests) | Passed | Improved the presentation around the game canvas without changing game controls. |
| #27 | Added a tenth Playwright check to confirm the canvas renders a varied palette with pixel smoothing disabled. | Passed (10 tests) | **Failed** | The new visual regression test passed. Pages upload succeeded, but the deploy action reported zero `github-pages` artifacts despite a successful upload (artifact ID `17787945449`). This is the same GitHub artifact-metadata lookup issue seen in earlier runs, not a browser-test or game-code failure. |
| #28 | Updated the visible build label from Prototype 0.4 to Prototype 0.5. | Passed (10 tests) | Passed | A fresh workflow run successfully deployed the latest visual-polish code and the ten-test suite. This superseded the deployment-stage failure in #27. |

- [Run #24 — meadow, trees and buildings visual polish](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51632485967)
- [Run #25 — roads, well, fences and crop rows](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51632666019)
- [Run #26 — game-frame visual presentation](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51632921501)
- [Run #27 — pixel-art rendering regression test; Pages artifact lookup failed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51633107587)
- [Run #28 — Prototype 0.5 label; tests and deployment passed](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51633283551)

**Run #27 investigation:** The Playwright browser-check job passed, including the new tenth test. The Pages artifact upload step also passed and finalized `github-pages` artifact ID `17787945449`; the deploy action then reported “Found 0 artifact(s)” and failed to retrieve its metadata. A fresh push in #28 passed both browser tests and deployment. No code rollback or weakening of tests was needed.

### Current visual verification status

- The user physically confirmed the Greenvale map's central green, well, stalls, fences, trees, buildings, joystick, tap-to-move and fullscreen in the prior map build.
- Runs #24–#28 improve the artwork and presentation; these latest visual changes have passed automated browser tests and are deployed.
- The user has not yet physically reviewed the latest visual-polish build on Android. Ask for feedback on the grass, paths, trees, buildings, well and overall visual consistency before treating the art pass as accepted.

## 6. Proposed first playable milestone

A small connected starting region with a village and nearby countryside/forest, one player character, approximately 5–10 NPCs, around five side quests, one caravan, one small bandit camp, one friendly dragon appearance and local saving.

This is a target proposal, not completed work.

## 7. Open design decisions

See the **Open decisions** section in `GAME-DESIGN.md`. Do not silently treat unapproved suggestions as final decisions.

## 8. Next development sequence (proposed)

1. Manually review the new Greenvale pixel-art visual polish on Android; refine any visual or collision issues found.
2. Add the first static NPCs with distinct locations and simple interaction prompts.
3. Build written dialogue and the first conversation choices.
4. Add a small number of meaningful points of interest and starter side quests.
5. Add inventory foundations and item data structures.
6. Add local save/load with three character slots, then export/import.
7. Expand carefully with NPC routines, caravans, guild systems, crafting and other features.

The order may change when dependencies or testing show a better approach. Each stage must be tested and recorded before moving on.


### Runs #29–#30 — Cache Greenvale scenery for smoother mobile rendering

- **Result:** Both runs passed, including browser checks and website deployment, as confirmed by the user.
- **Run #29 commit:** `a88f3c308a48abb8dad9b2aab4de03bf434cf68b` — `Cache static Greenvale scenery to reduce mobile rendering load`.
- **What changed:** Static ground, paths, buildings, trees, fixtures and other scenery are drawn once into an offscreen canvas. Each animation frame draws the cached scene plus only the moving player and destination marker.
- **Run #30 commit:** `203712e519a218ee6f9bd3014feeea04ac44b101` — `Test cached static-scene rendering`.
- **What changed:** Added a Playwright regression test confirming the cached-scene renderer is active.
- **What it fixed:** The user tested the deployed game on Android and reported that it no longer lagged like before. This is a positive manual performance result; no FPS benchmark has been recorded.

### Greenvale art direction and first environment-art pass

- The approved visual reference is detailed, handcrafted top-down pixel art: irregular cobblestone paths, timber-and-stone cottages, layered tiled roofs, a masonry well, lush varied trees, flowers, gardens, fences, barrels and market props. Character artwork is not the current priority.
- The first implementation pass replaces flat road strips with individually shaded irregular cobbles and adds richer roof shingles, timber framing, divided windows, stone foundations, layered foliage and masonry detail on the well.
- **Commit:** `19f1d2a7e1857ddd7955d52d3926cbcb544ac7ce` — `Give Greenvale richer handcrafted pixel-art scenery`.
- **Workflow result:** Not yet confirmed at the time of this documentation update. Do not treat the new art pass as deployed until its browser tests and Pages deployment are verified.
- **Acceptance status:** This is an initial improvement, not the finished reference-quality art. The user must review the deployed result on Android before the art direction is accepted. Keep performance caching and existing collision/gameplay behaviour intact.

### Run #32 — Test the separate Claude Greenvale preview

- **Result:** Passed. The integration-branch Playwright workflow completed successfully; deployment was intentionally skipped because the preview was not yet part of the live Pages site.
- **What was verified:** The 1,800 × 1,400 map and all 1,366 scenery objects load; the atlas and cached scene are available; keyboard movement and mobile joystick release work; no browser page errors were reported.
- **Next step:** Publish the preview as a separate page while keeping the existing home-page game unchanged. The preview still requires the user's visual and hands-on Android review before any decision to replace the main village.

### Greenvale preview — depth sorting, well overlap and road-lantern corrections

- **What changed:** Static ground remains cached, while visible props, buildings and trees are drawn in world Y order with the player inserted at the correct depth. This allows the player to pass behind foreground scenery and in front of scenery farther up the scene.
- **Lanterns:** Collision is reduced from the full decorative sprite to a small post-base footprint. The lantern that sat in the middle of the central road has been moved to the road edge.
- **Well:** The rendering-order correction lets nearby props overlap the well according to their actual ground position. The well sprite and collision dimensions are unchanged pending visual retest.
- **Regression checks:** Added tests for player depth ordering and lantern/road passability.
- **Status:** Awaiting browser tests and Android visual confirmation.


### Run #34 — Depth sorting and lantern collision regression

- **Result:** Failed. The Playwright job ran 15 tests: 14 passed and one failed. The GitHub Pages deployment job was skipped because the browser-check job failed.
- **Commit tested:** `a4d49abe750c3642d473832c9fb8ff4ad80f13ae` — `Fix Greenvale depth sorting and road lantern collisions`.
- **What passed:** The new player-depth-ordering test passed, along with the existing movement, map-loading, rendering and mobile-control checks.
- **Failure cause:** The lantern collision implementation correctly reports that the player's proposed position overlaps the narrow lantern base as blocked (`canMoveTo` returns `false`). The new test mistakenly expected `true`, reversing the helper's meaning. This is a test assertion error, not evidence that the lantern collision itself is broken.
- **Correction:** Change the lantern-base expectation to `false`; keep the road-centre expectation at `true`. Re-run all browser tests before publishing. The depth-sorting change is not yet deployed or manually verified on Android.


### Run #35 — Correct lantern collision test and deploy depth sorting

- **Result:** Passed, as confirmed by the user. Browser tests and Pages deployment succeeded.
- **What it established:** The corrected lantern test now matches the collision helper's meaning; the depth-sorting and lantern changes are live. The user manually confirmed that character layering, lantern clearance and the previously reported movement issues are working.

### New Greenvale feedback — pond, windmill and well

- The user reports two trees visually inside the pond and no water collision, allowing the player to walk over the pond as if it were grass.
- The user reports that the windmill's decorative rotor area blocks approach to the building. The windmill sprite currently has a broad lower-half collision rectangle; the proposed correction is a smaller building-footprint collision, leaving the rotor area passable.
- The well still appears to have visually glitched or malformed bricks. Its atlas artwork has not yet been changed; request a close-up screenshot from the user before editing the sprite so the actual defect can be identified rather than guessed.
- New regression coverage is being added for pond collision, tree placement and windmill collision. Do not mark these issues resolved until the browser workflow passes and the user retests the deployed preview.


### Run #36 — Pond collision and windmill access checks

- **Result:** Failed. The Playwright job ran 17 tests: 16 passed and one failed. GitHub Pages deployment was skipped.
- **What passed:** Existing movement, rendering, depth sorting and lantern checks passed. The new windmill check also passed: the decorative rotor area is walkable while the building base remains blocked.
- **Failure cause:** The pond-centre check passed, but the test's selected dry-bank point was reported as blocked. The point was not a reliable clear-bank test position, so the failure does not show that pond water is walkable. The pond/windmill changes were not deployed by this run.
- **Correction in the next change:** Move the dry-bank check to a clearly separated location outside the pond and verify it again before deployment.

### Greenvale market layout and well-art correction — prepared after Run #36

- The well sprite in assets/greenvale/atlas.png is malformed in the source artwork. The preview now draws a replacement stone well with a masonry rim, visible water, timber supports and rope details rather than reusing that damaged atlas crop. The original atlas remains intact for the other scenery.
- Moved the two central planters away from the vertical road centreline and onto the sides of the road.
- Moved the birch tree that was planted in the southern road to nearby grass.
- Repositioned the five central market stalls along the north and south road edges. North-side stalls face south; south-side stalls are rotated to face north, toward the road.
- Added regression checks for the replacement well rendering, planter positions, stall positions/orientations, the relocated tree and the corrected dry-bank test point.
- **Status:** These changes are not considered complete or deployed until the browser workflow passes and the user verifies the updated preview on Android.


### Run #37 — First Greenvale well and market layout validation

- **Result:** Failed. The Playwright job ran 21 tests: 20 passed and one failed. Deployment was skipped.
- **What passed:** The replacement well artwork check, pond and windmill checks, planter placement checks, stall placement/orientation checks and tree relocation check all passed.
- **Failure cause:** The existing depth-order test expected one of the south-side stalls to be drawn after the player. With those stalls positioned at Y=800, they were still behind the player's starting depth. This was a layout/test interaction, not a rendering crash.
- **Correction:** Move the south-side stalls farther down to Y=820. This also gives the road edge more clearance.

### Run #38 — South stall clearance and full Greenvale regression

- **Result:** Passed. All 21 Playwright tests passed and GitHub Pages deployment succeeded.
- **What it established:** The pond test now confirms blocked water and a walkable dry bank; the windmill rotor remains passable while its base blocks entry; the custom well rendering, road-side planters, market stall positions/facing and relocated road tree all passed their regression checks. The deployment job completed successfully.
- **Deployment:** Greenvale preview is updated on GitHub Pages. Android visual confirmation is still required for the artwork and layout.

### Additional planter clearance review after Run #38

- A full coordinate check found one more planter at (1455, 379) too close to a diagonal road. It has been moved to (1490, 340), on the grass beside the road.
- Added a regression assertion so that planter cannot silently return to its old position.
- **Run #39:** Passed. All 21 Playwright tests passed, including the additional planter-position assertion, and GitHub Pages deployment succeeded.
- **What it established:** The remaining planter is now clear of the diagonal road in the map data; the complete preview build and deployment passed. The well and market artwork still require the user's visual confirmation on Android.


### Greenvale road-edge layout correction — prepared after Run #39

- User visual review found that one planter still slightly overlapped a road, the relocated birch tree sat in front of a house/on another road, and the market stalls were too far from the road. The two south-side stalls had also been rotated upside down because the source PNGs are directional artwork.
- Moved the four planters closest to roads farther onto grass, including the planter at (950,810), and added exact-position regression checks.
- Moved the birch tree from (800,1300) to (500,1350), away from the road network and nearby house frontage.
- Rebuilt the five-stall row along the north edge of the main east-west road at Y=690. All five retain their original upright PNG orientation and face south toward the road; no 180-degree rotation is used.
- Updated depth-order and layout tests to match the single-side market arrangement.
- **Well artwork:** The hand-drawn Canvas replacement was rejected by the user as inconsistent with the village. A new standalone pixel-art well asset has been prepared as a candidate, but it has not yet been integrated. Do not treat the well as fixed until the replacement asset is added and visually approved.
- **Status:** Changes await browser workflow validation and Android visual review.


## Runs #40–#46 — Greenvale layout, replacement well and mobile movement

### Run #40 — Reposition road-side scenery

- **Result:** Passed. Browser checks and GitHub Pages deployment succeeded.
- **Commit:** `cd2514aa56b941aa20a8c116dd1df88210a1a40d` — `Reposition Greenvale planters, tree and market stalls`.
- **What changed:** Moved four planters farther onto grass; moved the birch tree away from the southern road; placed the five upright market-stall sprites in one row along the north edge of the central road.
- **What it established:** The map-coordinate and depth-order regression checks passed. The user later reported that some stalls still overlapped house fronts and nearby props, so this layout was not yet accepted visually.

### Runs #41–#42 — Upload the replacement well artwork

- **Result:** Both runs passed, as reported by the user. These were asset-upload commits on the `greenvale-claude-art-integration` branch; deployment was not the purpose of these runs.
- **Run #41:** Added the first uploaded copy under the generated filename `assets/greenvale/file_000000000670921187b4afc1ce1d643d.png`.
- **Run #42:** Added the correctly named `assets/greenvale/well.png`.
- **What they accomplished:** Made the user's replacement well artwork available in the repository. The generated-name copy was a duplicate and was removed in Run #44.

### Run #43 — Integrate the replacement well and analogue joystick

- **Result:** Passed. Browser tests and GitHub Pages deployment succeeded.
- **Commit:** `a798402d0a167989dfbff3c01bf6b92081da8931` — `Integrate Greenvale well artwork and analogue joystick movement`.
- **What changed:** Added the exact uploaded `well.png` to the main branch, replaced the rejected Canvas-drawn well with the uploaded pixel-art image, and added image-loading checks. Changed joystick input so small deflections move slowly and stronger deflections move faster; keyboard movement retains its normal speed.
- **What it established:** Automated checks confirmed that the replacement image loads and that joystick pressure changes movement speed. The user still needed to confirm the new well's visual fit and analogue movement on Android.

### Run #44 — Remove the duplicate well upload

- **Result:** Passed, as reported by the user. The integration-branch browser workflow passed; deployment was intentionally skipped on that branch.
- **Commit:** `5e49767569be1c27873f010b0165f29c101d61ec` — `Remove duplicate Greenvale well artwork upload`.
- **What changed:** Deleted the incorrectly named duplicate PNG from `assets/greenvale/`. Kept the correctly named `well.png` used by the main branch and preview.

### Run #45 — Include the well image in the Pages package

- **Result:** Passed. Browser tests and GitHub Pages deployment succeeded.
- **Commit:** `4f8fafa622f8eb723c1a1f3a87ca74dcc44184a0` — `Include replacement well artwork in Pages deployment`.
- **What changed:** Added `assets/greenvale/well.png` to the workflow's website-file copy command. Before this correction, the preview code requested the image but the Pages package omitted it, causing the published preview to show `Could not load Greenvale: undefined`.
- **What it fixed:** The deployed preview package now includes the replacement well asset. This resolved the missing-file cause; the user should continue using the same Greenvale preview URL.

### Run #46 — Clear paths around trees, stalls and the well

- **Result:** Passed. All 24 Playwright tests passed and GitHub Pages deployment succeeded.
- **Commit:** `8786d70f59d0b2cec2fca0c4adf6c511015676bb` — `Clear Greenvale paths around trees, market and well`.
- **Files changed:** `assets/greenvale/map.json`, `src/greenvale-preview.js`, `tests/game.spec.js`.
- **What changed:**
  - Moved two closely spaced birch trees to more separated map positions: (220,1195) to (350,1180), and (500,1350) to (600,1300).
  - Repositioned the five stalls: fruit (530,690), vegetables (760,690), bread (1020,690), flowers (1120,690), and cloth (1400,650). All retain their upright source-art orientation.
  - Moved the table and two barrels away from the vegetable stall's footprint.
  - Reduced the well's collision rectangle from 72 × 36 to 48 × 14 map pixels, preserving a blocked stone base while opening more space to approach it.
  - Updated the stall/tree coordinate checks and added a test confirming that the player can approach the well from the front and both sides without walking through its base.
- **What it established:** All 24 browser tests passed, including the new well-approach test, and the updated preview deployed successfully.
- **Manual verification still needed:** The automated tests confirm coordinates and collision rules, not the visual composition on a phone. The user should review the tree spacing, stall positions, well approach and nearby prop spacing in the live preview before this layout is accepted.
- [Run #40 — road-side scenery repositioning](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51662554215)
- [Run #43 — replacement well and analogue joystick](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51663996130)
- [Run #44 — duplicate well asset cleanup](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51664557872)
- [Run #45 — include well artwork in Pages deployment](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51665036985)
- [Run #46 — tree, stall and well clearance](https://github.com/Hasankhanniazi/World-of-Eldoriah/actions/runs/51666452103)

