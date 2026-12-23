# World of Eldoriah — Game Design Document

> Status: Living design document. Confirmed decisions are recorded here; unresolved details are labelled as open decisions. This document describes the intended game, not features already implemented.

## 1. Vision and identity

- **Title:** World of Eldoriah. The world is named Eldoriah.
- **Genre:** Peaceful open-world fantasy RPG. The player character is an **Adventurer** in Eldoriah. The term “isekai” was used casually to describe the fantasy-adventure atmosphere, not to establish an anime-style reincarnation, summoning or transportation premise.
- **Visual style:** 16-bit pixel art.
- **Camera:** Top-down for version 1. A possible future sequel, *Eldoriah 2*, may explore another camera style.
- **Core feeling:** A welcoming fantasy world of roads, kingdoms, friendships, exploration, caravans and friendly dragons.
- The game should reward curiosity and kindness while allowing optional danger, meaningful choices and adventure.
- Avoid unnecessary pressure, repetitive chores, predatory monetisation and mechanics that punish players for exploring at their own pace.

## 2. Platform, technology and project constraints

- Initial release is a browser game hosted on GitHub Pages.
- Build with HTML, CSS, JavaScript and the Canvas API; use free/open tools and services wherever possible.
- No paid game engine, paid API, paid database or mandatory account should be required for the initial game.
- Design for desktop and Android/mobile browsers from the beginning.
- Keep performance suitable for mobile devices. Use efficient world/NPC simulation and avoid updating every distant entity every frame.
- GitHub Pages serves static game files; it does not provide a private save database for each player.
- Use browser IndexedDB for local structured saves. IndexedDB is a built-in browser API and has no usage fee, but browser/device storage quotas and data-clearing policies apply.
- Local saves are device/browser/origin-specific. Export/import backups are important. Cloud sync may be considered later with explicit consent and a suitable privacy-respecting backend; GitHub Pages alone does not provide this.
- Never upload player saves or personal information without clear player knowledge and consent.

## 3. World and atmosphere

The world contains villages, roads, forests, meadows, mountains, rivers, bridges, caves, ruins, kingdoms, markets, inns, taverns, farms, fishing spots, gathering locations and hidden discoveries. Inns are welcoming places where the player and travelling adventurers can rent rooms, rest, eat, socialise and hear rumours. Their tavern areas may serve ordinary fictional fantasy drinks, including beer, as part of the setting. All character conversations and stories are presented through written, classic 2D RPG-style dialogue; voice conversations are not part of the game.

Initial region concepts:
- Greenvale Village
- Merchant's Road
- Whispering Woods
- Sunmeadow
- Dragon's Rest

Later expansion concepts:
- Frostfang Mountains
- Forgotten Kingdom

These are design concepts; exact geography, map dimensions and release order remain to be planned.

### Safety and danger
- Villages are completely safe zones.
- Outside villages, the default experience is peaceful with easy difficulty.
- Bandits and occasional dangerous fantasy creatures may appear in the wider world.
- Encounters should offer alternatives: fight, sneak, negotiate, escape or take another route.
- Wildlife can be peaceful.
- Dragons are friendly inhabitants, not bosses or routine enemies. No compulsory dragon battles or random dragon attacks.
- Dragon moments may include a dragon sleeping on a mountain, flying over a village, being fed by a villager, resting beside a lake, or appearing in merchant stories and souvenirs.

### Caravans and travel
- Caravans move between settlements, carry changing goods, trade and create world activity.
- They can offer escort, delivery and recovery quests.
- Occasional bandit incidents can create rescue or protection opportunities.
- Roads and travel should matter; caravans and travellers make the world feel inhabited.

## 4. World structure and exploration

- **World structure:** Connected regions, not one enormous seamless map.
- **Travel:** Walking only in the initial design; no fast travel. Roads, paths, bridges, caves and mountain passes physically connect regions.
- **Discovery:** Fog of war. Unexplored areas remain hidden; discovered areas remain visible. Landmarks can be marked. NPCs and signposts can provide clues.
- **Dungeons:** Both peaceful ancient ruins and dangerous dungeons. Not every ruin contains monsters.
- **World size:** Expand gradually, beginning with a small, polished region.
- Exploration may reveal hidden caves, ruins, shortcuts, abandoned roads, mysteries and special items.
- Possible exploration tools include lanterns, pickaxes, fishing rods, gathering tools, maps/journals, keys and climbing gear. Their exact mechanics are not yet finalised.

## 5. Player controls and mobile experience

### Desktop
- Keyboard movement with WASD or arrow keys.
- Mouse cursor remains independent of character movement.
- Click NPCs, shops, inventory, quest boards, menus and map elements.
- Hover can show names or tooltips.
- Clicking a distant shop or map destination may inspect it, but the player must travel there to trade.
- Click-to-move may be offered as an optional control.

### Mobile
- Landscape is the preferred orientation.
- Portrait remains supported, with a friendly suggestion to rotate rather than blocking play.
- Offer both a virtual joystick and tap-to-move.
- Smart fullscreen: offer/request fullscreen where supported and user-initiated; never force it.
- Detect orientation changes and resize/re-layout the game without distorting pixel art.
- Preserve player position and progress when rotating.
- Adapt touch controls and interface layout to orientation.
- Screen Orientation API locking is optional and only used where supported and permitted; the game must not depend on forced rotation.
- Mobile UI must be designed for touch, not merely scaled down from desktop.
- Future accessibility options may include adjustable control positions and button sizes.

## 6. Character creation, classes and progression

### Character customisation
- Full appearance customisation: male/female appearance options, hairstyles, hair colours, skin tones, clothing/outfits and player-chosen name.
- Cosmetic choices should not create unfair gameplay advantages.

### Classes
Initial class choices:
- **Warrior:** Close combat, defence, sword/axe/shield and higher starting health.
- **Archer:** Bows, ranged combat, accuracy and tracking.
- **Mage:** Magic, elemental spells, healing and protection.
- **Ranger:** Wilderness, survival, gathering, tracking and stealth.
- **Merchant:** Trading, negotiation, caravan and business advantages.

Possible future classes: Paladin, Assassin, Druid and Bard.

Classes provide identity, starting bonuses and special abilities, not hard restrictions. A Merchant can learn swordsmanship; a Warrior can fish, and so on.

### Progression
- Activities contribute character XP: quests, discoveries, helping NPCs, exploration, crafting, trading and combat.
- Separate skills improve through use: Combat, Exploration, Social, Crafting and Nature.
- Specific actions improve related skills: fishing improves fishing-related ability; crafting improves crafting; negotiation improves social ability; exploration improves exploration; combat improves relevant weapon skills.
- Players can specialise or become generalists.
- Level cap, XP curve and exact skill progression remain open decisions.

## 7. Magic

- Magic is balanced fantasy magic: special and meaningful, but not so rare that it feels absent from the world.
- Proposed schools:
  - Fire: offensive spells and practical uses such as lighting campfires.
  - Water/Ice: water manipulation, freezing and puzzles.
  - Nature: plant growth, animal interaction and healing.
  - Wind: movement, gusts and exploration.
  - Healing: restore health and support.
  - Enchantment: enchanted equipment, ancient objects and protection.
- Magic has limits such as mana and cooldowns.
- Not every class needs access to every spell.
- Ancient mysteries and special locations may reveal magical knowledge.
- Most villagers should not be powerful wizards.

## 8. NPCs, relationships and world simulation

- **NPC behaviour:** Living routines. NPCs have jobs, homes, destinations and reactions to events.
- **Relationships:** Simple friendship and reputation, not a complex family/rivalry simulation.
- **World events:** Dynamic. Caravans, travelling merchants, rescues, discoveries and occasional bandit incidents can occur.
- Example daily routines: morning work/shops/farming; afternoon market and socialising; evening home/tavern; night sleep or guard patrols.
- NPC types may include farmers, merchants, blacksmiths, fishermen, guards, travellers, caravan drivers, children, adventurers, storytellers, animals and dragons.
- NPC adventurers are named, recurring characters whose profession is adventuring. They live independent lives like other NPCs: travelling, exploring, accepting quests, gathering resources, trading, resting at inns and sometimes adventuring with other groups. They are not static followers waiting for the player.
- Important NPCs, including adventurers, should have individual names, appearances, classes, personalities, backgrounds and written dialogue. Background characters may also be named where practical.
- Inns can act as social hubs and practical resting places, with rooms for rent, food and drink, rumours, adventurer encounters and possibly quest notices.

### Adventurers Guild and player party
- The Adventurers Guild is one organisation with branches in settlements. Small villages may have modest guild branches, while larger cities may have larger guild halls. Branches are connected to the same wider organisation.
- The player can register as an Adventurer with a guild receptionist. Registration is free; avoid unnecessary fees.
- Registration provides a Guild Membership Card and access to guild services such as quest boards, adventurer records and recruitment.
- The player may register/create a party at any time, including immediately after joining the guild. A party does not need to be full before registration.
- The player character is always the party leader. The party can consist of the player alone or include up to three recruited NPC adventurers: four members total maximum.
- The player can name the party, recruit available NPC adventurers, remove members and recruit replacements whenever slots are available.
- NPC adventurers may request to leave. Former members retain their history and relationship with the player and may be encountered or recruited again later.
- NPC adventurers continue their independent routines when they are not in the player's party; some may be away on their own quests or travelling with another group.
- Party members can help with optional light combat, exploration and suitable quests. They can have written conversations with the player and one another.
- The guild's seven proposed/confirmed rank names, in ascending order, are Copper, Iron, Silver, Gold, Platinum, Mithril and Adamantite. Rank advancement is earned through guild quests, helping travellers and settlements, exploration and other positive contributions. Higher ranks can unlock more challenging quests, special requests and recognition without restricting free exploration.
- Guild quest-board categories include Exploration, Delivery, Escort, Gathering, Rescue, Combat and Special. The board can contain both handcrafted and dynamic quests, accepted solo or with a party.
- A recruitment area lets the player browse named NPC adventurers, learn about their class, personality and background, and speak with them before inviting them. Adventurers may be unavailable while travelling, resting or working with another group.
- Other guild services may include a quest desk, recruitment desk, rank records, adventurer registry and rumour board.
- Guild rewards may include Gold, equipment, materials, consumables, maps, clues, outfits, guild badges, unique quests and recognition.
- The guild is an optional opportunity, not a compulsory career path. The player remains free to explore without pursuing guild ranks.
- Exact rank thresholds, recruitment requirements, party missions, member availability rules and detailed party combat behaviour remain open decisions.

### Written dialogue and conversations
- All conversations are text-based in a classic 2D RPG dialogue-box style; no voice conversations or voice-acting system is required.
- The player initiates interaction by approaching/tapping or clicking an NPC and using the interaction control.
- Dialogue appears in a readable dialogue box. Text may reveal gradually, with an option to reveal the full line immediately and advance.
- Important conversations can offer selectable written response options. NPC replies and choices can reflect quests, location, time, events, friendship and reputation.
- A journal should preserve important stories, clues and quest information so players can review them later.
- NPC dialogue should vary with context and important past interactions rather than repeating the same line every time.
- NPCs can remember important interactions. Helping can build friendship and trust; trust may unlock conversations, quests or better merchant deals.
- Settlements may track separate reputation.
- Recurring NPCs may appear in multiple settlements.
- Shops can restock, caravan goods/routes can change, animals can behave naturally, and weather/day-night can affect the world.
- Simulation must be efficient: distant NPCs need not be fully animated or updated every frame.
- Exact seasonal systems and event frequency remain open decisions.

## 9. Combat and consequences

- **Combat:** Optional, not mandatory for the whole game.
- Both melee and ranged weapons are planned: swords, axes, bows and others.
- Basic systems may include health, stamina, attacks, defence, weapon selection and simple enemy behaviour.
- On defeat, recover at the nearest safe location with a small recovery penalty. The exact penalty is undecided. No permanent character death.
- Encounters may be resolved through fighting, sneaking, negotiation, escape or alternate routes. Outcomes can depend on skills, equipment and circumstances.
- Non-lethal outcomes include bandits surrendering when weakened, being scared away, rescuing travellers, recovering stolen goods, negotiation and learning bandits' stories.
- Consequences can affect reputation and future interactions:
  - Helping caravans can improve merchant reputation.
  - Stealing can hurt reputation.
  - Sparing bandits may unlock quests.
  - Attacking innocents can make settlements distrust the player, with opportunities to rebuild trust.
- Friendly dragons are protected from compulsory combat and random attacks.

## 10. Quests and storytelling

- **Main storyline:** Open-ended, with a gradual mystery rather than a fixed chapter path or forced urgency.
- **Quest availability:** Both handcrafted and dynamic.
- **Player choices:** Meaningful; choices can change relationships, quests and local events.
- Story themes may include forgotten kingdoms, ancient ruins, dragon lore, lost trade routes and mysteries.
- Handcrafted quests provide memorable characters and authored stories: a missing heirloom, lost traveller, magical tower or village festival.
- Dynamic quests provide sensible contextual requests: caravan escort, herb requests, helping a farmer after a storm, bandit reports or village supply needs.
- Avoid repetitive, context-free random tasks.
- Choices may include fighting, sneaking, negotiating, investigating or ignoring a situation. There should not always be one morally correct solution.
- Consequences can be immediate (rewards, items, gold, XP), local (village reputation, merchant/NPC dialogue) or long-term (future quests, opportunities and local events).
- Avoid permanently locking players out of large amounts of content because of one small mistake.

## 11. Economy, gathering, crafting and property

### Economy
- One primary currency: Gold.
- Players can buy and sell items.
- Settlements may specialise in different goods; prices can vary by region.
- Merchants have limited stock and restock over time.
- Income sources include quests, gathering, crafting and trading.

### Caravans
- Travel between villages/cities, carry goods, offer trade and escort/delivery/recovery quests.
- Destinations and goods may change.
- Caravans can occasionally encounter bandits.

### Gathering and crafting
- Gather wood, stone, herbs, minerals and other resources.
- Crafting disciplines may include blacksmithing, cooking, alchemy, tailoring, tools and equipment.

### Property and small businesses
- Players can own houses and shops.
- Property is optional; players who prefer exploration do not need to own a business.
- Houses allow storage and decoration/customisation.
- Businesses are deliberately limited initially to trading stalls and small shops.
- No complicated employee management or large business empire in the initial design.
- Players may sell crafted, gathered or purchased goods.
- A possible progression is earning Gold through quests/adventure/gathering/trading, buying a house, furnishing it, then optionally acquiring a small stall/shop and choosing its stock/prices.
- Property costs may vary by settlement.
- Exact property acquisition, shop stock management, upgrades and maintenance remain open decisions.

## 12. Food and survival

- Food is available, but survival management is optional.
- No compulsory hunger or thirst countdowns.
- Players can explore freely without worrying about starvation or dehydration.
- Food can be purchased, cooked or gathered.
- Eating may restore health or provide temporary benefits.
- Camping and resting may be included as enjoyable optional activities.

## 13. Inventory, items and storage

### Hybrid inventory model
- Backpack has limited slots.
- Backpack capacity can be expanded through upgrades.
- Different backpacks can have different slot counts.
- **Stack limits are fixed per item type.** Backpack upgrades add slots; they do not increase the quantity in each stack. Exact numerical limits for each item type remain to be set.
- Materials such as wood, stone and herbs can stack.
- Rare equipment and special treasures occupy individual slots.
- Owned houses provide almost unlimited extra storage.
- Storage chests within an owned house share the same house-storage inventory.
- Players can transfer items between backpack and house storage.
- Important quest items are protected from accidental selling or discarding.
- Inventory must work on desktop and mobile with touch-friendly interactions.
- Inventory management should create interesting choices without becoming a frustrating chore.

### Item categories and interactions
Possible categories include equipment, weapons, armour, clothing, accessories, tools, food, potions, herbs, materials, crafting components, quest items and treasures.
Players may collect, inspect, use, equip, sell, buy, craft, store, transfer and discard eligible items.
Quest-item protection and clear confirmation for destructive actions are important.

### Item quality
Five agreed quality levels:
1. Common — ordinary equipment.
2. Uncommon — slightly improved.
3. Rare — special equipment.
4. Epic — powerful and unusual.
5. Legendary — unique discoveries.

Legendary items should primarily be special discoveries through exploration, quests and ancient ruins, not ordinary shop purchases.

### Equipment slots
Proposed equipment layout:
- Main hand: sword, axe, bow, staff and similar.
- Off hand: shield or compatible secondary equipment.
- Head: hats, helmets and hoods.
- Body: armour, robes and clothing.
- Legs: trousers or leg armour.
- Feet: boots and shoes.
- Two accessory slots: rings, amulets or special accessories.
- Gathering/fishing tools may have dedicated tool storage rather than consuming combat equipment slots.

### Durability
- **No equipment durability or breakage.**
- Weapons and armour must not suddenly become unusable during an adventure.
- Optional upgrades and maintenance may exist, but repair chores must not be required to keep equipment functional.

## 14. Saving and privacy

### Confirmed save decisions
- **Saving:** Both automatic and manual.
- **Accounts:** No accounts initially; optional cloud accounts/sync may be considered later.
- **Character slots:** Three.

### Initial save implementation direction
- Use IndexedDB for local structured save data.
- Save relevant data such as character appearance/class, level/XP, inventory/Gold, property, quests, NPC relationships/reputation, map discoveries, current region/position and settings.
- Automatically save after important actions (for example quest completion, purchases and inventory/property changes) and periodically.
- Provide a manual Save Game option.
- Provide export/import backup files so players can protect or move their saves.
- Validate save data and protect the previous valid save when writing a new one.
- Include save schema versioning and safe migrations for future updates.
- Explain that local saves belong to the browser/device/origin and may be lost if site data is cleared or browser storage is evicted.
- Private/incognito browsing may not preserve saves.
- Never claim that IndexedDB provides cloud sync or guaranteed permanent storage.
- Any future cloud sync must be optional, transparent and privacy-respecting.

## 15. Initial playable milestone

A proposed first playable slice:
- One connected starting region with a village and nearby countryside/forest.
- One playable character.
- Approximately 5–10 villagers/NPCs.
- Around five side quests.
- One travelling caravan.
- One small bandit camp.
- One friendly dragon encounter or background appearance.
- Local saving.

This is a proposed milestone, not a claim that these features exist yet. Scope can be adjusted to keep the first release achievable and polished.

## 16. Design principles

1. Peaceful exploration first; danger is optional and contextual.
2. Player freedom and meaningful choices.
3. Friendly dragons are companions/inhabitants, not routine enemies.
4. No permanent death.
5. No forced hunger/thirst management.
6. No equipment breakage.
7. No fast travel in the initial design; travel through the world matters.
8. No required player account or paid service for initial play.
9. Privacy-first local saves; no silent uploads.
10. Mobile is a first-class platform.
11. Expand gradually and polish each region/system.
12. Keep systems enjoyable, understandable and technically feasible.

## 17. Open decisions — do not silently invent

Items still requiring design or implementation decisions include:
- The deeper background and opening story for the player's arrival in Eldoriah, if any; an anime-style reincarnation/summoning premise is not assumed.
- Exact world map layout, dimensions and region order.
- Final starting region and first playable quest stories.
- Character level cap, XP curve and skill formulas.
- Exact spell lists, mana rules and class access.
- Combat controls, enemy roster, stamina/health balance and defeat penalty.
- Exact numerical stack limits by item type, backpack slot counts and backpack upgrade progression.
- Exact equipment stats and how quality affects them.
- House storage technical limits and property/shop purchasing details.
- Crafting recipes, gathering rates, shop restock rules and economic balance.
- Weather, seasons and dynamic-event frequency.
- Save intervals, backup file format details and conflict handling.
- Accessibility options and supported browser/device test matrix.

Do not treat suggestions or open questions as confirmed decisions until the player approves them.
