/**
 * HearthQuest Foundry-Grade Asset Catalog
 * Centralized registry of vector SVG token standees, tactical terrain tiles, and props.
 */

export interface HearthQuestAsset {
  id: string;
  name: string;
  category: "hero" | "monster" | "prop" | "tile" | "background" | "trap" | "icon";
  path: string;
  tags: string[];
}

export const HEARTHQUEST_ASSETS = {
  icons: {
    appSvg: "/assets/hearthquest-icon.svg",
    appPng: "/assets/hearthquest-icon.png",
  },
  heroes: {
    shieldKnight: {
      id: "hero-knight-shield",
      name: "Shield Knight",
      path: "/assets/tokens/heroes/knight-shield.svg",
      archetypeMatch: ["shield knight", "knight", "paladin", "fighter", "terrier"],
    },
    starlightWizard: {
      id: "hero-wizard-starlight",
      name: "Starlight Wizard",
      path: "/assets/tokens/heroes/wizard-starlight.svg",
      archetypeMatch: ["starlight wizard", "wizard", "mage", "sorcerer", "owl"],
    },
    forestRanger: {
      id: "hero-ranger-forest",
      name: "Forest Ranger",
      path: "/assets/tokens/heroes/ranger-forest.svg",
      archetypeMatch: ["forest ranger", "ranger", "archer", "scout", "chipmunk"],
    },
    ninjaRogue: {
      id: "hero-rogue-ninja",
      name: "Sneaky Rogue",
      path: "/assets/tokens/heroes/rogue-ninja.svg",
      archetypeMatch: ["sneaky rogue", "ninja", "rogue", "thief", "fox"],
    },
    melodyBard: {
      id: "hero-bard-melody",
      name: "Melody Bard",
      path: "/assets/tokens/heroes/bard-melody.svg",
      archetypeMatch: ["melody bard", "bard", "musician", "singer", "rabbit"],
    },
    wildDruid: {
      id: "hero-druid-bear",
      name: "Wild Druid",
      path: "/assets/tokens/heroes/druid-bear.svg",
      archetypeMatch: ["wild druid", "druid", "shifter", "nature", "bear"],
    },
    sunlightCleric: {
      id: "hero-cleric-sunlight",
      name: "Sunlight Cleric",
      path: "/assets/tokens/heroes/cleric-sunlight.svg",
      archetypeMatch: ["cleric", "healer", "priest", "sunlight", "acolyte"],
    },
    stormBarbarian: {
      id: "hero-barbarian-storm",
      name: "Storm Barbarian",
      path: "/assets/tokens/heroes/barbarian-storm.svg",
      archetypeMatch: ["barbarian", "berserker", "axe", "viking", "brawler"],
    },
    windMonk: {
      id: "hero-monk-wind",
      name: "Wind Monk",
      path: "/assets/tokens/heroes/monk-wind.svg",
      archetypeMatch: ["monk", "martial", "fist", "sensei", "wind"],
    },
    tinkerArtificer: {
      id: "hero-artificer-tinker",
      name: "Tinker Artificer",
      path: "/assets/tokens/heroes/artificer-tinker.svg",
      archetypeMatch: ["artificer", "tinker", "inventor", "engineer", "alchemist"],
    },
    giCrusaderPaladin: {
      id: "hero-gi-crusader-paladin",
      name: "Crusader Paladin (Game-Icons)",
      path: "/assets/tokens/heroes/gi-crusader-paladin.svg",
      archetypeMatch: ["crusader", "templar", "champion"],
    },
    giArchmageElder: {
      id: "hero-gi-archmage-elder",
      name: "Elder Archmage (Game-Icons)",
      path: "/assets/tokens/heroes/gi-archmage-elder.svg",
      archetypeMatch: ["archmage", "spellweaver", "sage"],
    },
    giSkyValkyrie: {
      id: "hero-gi-sky-valkyrie",
      name: "Sky Valkyrie (Game-Icons)",
      path: "/assets/tokens/heroes/gi-sky-valkyrie.svg",
      archetypeMatch: ["valkyrie", "sky knight", "angelic"],
    },
    giCorsairCaptain: {
      id: "hero-gi-corsair-captain",
      name: "Corsair Swashbuckler (Game-Icons)",
      path: "/assets/tokens/heroes/gi-corsair-captain.svg",
      archetypeMatch: ["corsair", "swashbuckler", "buccaneer"],
    },
    giEldritchSeeker: {
      id: "hero-gi-eldritch-seeker",
      name: "Eldritch Hooded Seeker (Game-Icons)",
      path: "/assets/tokens/heroes/gi-eldritch-seeker.svg",
      archetypeMatch: ["warlock", "seeker", "shadowblade"],
    },
    cc0GuardianShield: {
      id: "hero-cc0-guardian-shield",
      name: "Golden Aegis Guardian (CC0)",
      path: "/assets/tokens/heroes/cc0-guardian-shield.svg",
      archetypeMatch: ["aegis", "bulwark", "vanguard hero"],
    },
  },
  monsters: {
    goblinSprinkles: {
      id: "mon-goblin-sprinkles",
      name: "Sprinkles the Goblin Guard",
      path: "/assets/tokens/monsters/goblin-sprinkles.svg",
    },
    chefSnickerdoodle: {
      id: "mon-chef-snickerdoodle",
      name: "Chef Snickerdoodle",
      path: "/assets/tokens/monsters/chef-snickerdoodle.svg",
    },
    brassSquirrel: {
      id: "mon-brass-squirrel",
      name: "Cogsworth Clockwork Squirrel",
      path: "/assets/tokens/monsters/brass-squirrel.svg",
    },
    dragonPuppy: {
      id: "mon-dragon-puppy",
      name: "Marshmallow the Baby Dragon Puppy",
      path: "/assets/tokens/monsters/dragon-puppy.svg",
    },
    nebulaJelly: {
      id: "mon-nebula-jelly",
      name: "Queen Lumina Starlight Jelly",
      path: "/assets/tokens/monsters/nebula-jelly.svg",
    },
    skeletonWarrior: {
      id: "mon-skeleton-warrior",
      name: "Skeleton Warrior",
      path: "/assets/tokens/monsters/skeleton-warrior.svg",
    },
    direWolf: {
      id: "mon-dire-wolf",
      name: "Dire Wolf",
      path: "/assets/tokens/monsters/dire-wolf.svg",
    },
    banditCaptain: {
      id: "mon-bandit-captain",
      name: "Bandit Captain",
      path: "/assets/tokens/monsters/bandit-captain.svg",
    },
    bugbearBrute: {
      id: "mon-bugbear-brute",
      name: "Bugbear Brute",
      path: "/assets/tokens/monsters/bugbear-brute.svg",
    },
    animatedArmor: {
      id: "mon-animated-armor",
      name: "Animated Armor",
      path: "/assets/tokens/monsters/animated-armor.svg",
    },
    phantomSpecter: {
      id: "mon-phantom-specter",
      name: "Phantom Specter",
      path: "/assets/tokens/monsters/phantom-specter.svg",
    },
    giantSpider: {
      id: "mon-giant-spider",
      name: "Giant Web Spider",
      path: "/assets/tokens/monsters/giant-spider.svg",
    },
    mimicChest: {
      id: "mon-mimic-chest",
      name: "Hungry Chest Mimic",
      path: "/assets/tokens/monsters/mimic-chest.svg",
    },
    friendlyShopkeeper: {
      id: "mon-friendly-shopkeeper",
      name: "Friendly Village Shopkeeper",
      path: "/assets/tokens/monsters/friendly-shopkeeper.svg",
    },
    townGuard: {
      id: "mon-town-guard",
      name: "Oakhaven Town Guard",
      path: "/assets/tokens/monsters/town-guard.svg",
    },
    giRedDragon: {
      id: "mon-gi-red-dragon",
      name: "Crimson Flame Dragon",
      path: "/assets/tokens/monsters/gi-red-dragon.svg",
    },
    giMinotaurLabyrinth: {
      id: "mon-gi-minotaur",
      name: "Labyrinth Minotaur",
      path: "/assets/tokens/monsters/gi-minotaur-labyrinth.svg",
    },
    giLichKing: {
      id: "mon-gi-lich-king",
      name: "Crowned Lich Lord",
      path: "/assets/tokens/monsters/gi-lich-king.svg",
    },
    giStormHarpy: {
      id: "mon-gi-storm-harpy",
      name: "Tempest Harpy",
      path: "/assets/tokens/monsters/gi-storm-harpy.svg",
    },
    giSwampHydra: {
      id: "mon-gi-swamp-hydra",
      name: "Many-Headed Swamp Hydra",
      path: "/assets/tokens/monsters/gi-swamp-hydra.svg",
    },
    giLycanWerewolf: {
      id: "mon-gi-lycan-werewolf",
      name: "Silvermoon Werewolf",
      path: "/assets/tokens/monsters/gi-lycan-werewolf.svg",
    },
    giLeviathanSerpent: {
      id: "mon-gi-leviathan-serpent",
      name: "Deep Sea Leviathan Serpent",
      path: "/assets/tokens/monsters/gi-leviathan-serpent.svg",
    },
    giTricksterImp: {
      id: "mon-gi-trickster-imp",
      name: "Mischief Trickster Imp",
      path: "/assets/tokens/monsters/gi-trickster-imp.svg",
    },
    giStoneGolem: {
      id: "mon-gi-stone-golem",
      name: "Runed Stone Golem",
      path: "/assets/tokens/monsters/gi-stone-golem.svg",
    },
    giVampireLord: {
      id: "mon-gi-vampire-lord",
      name: "Crimson Castle Vampire",
      path: "/assets/tokens/monsters/gi-vampire-lord.svg",
    },
    cc0CaveOgre: {
      id: "mon-cc0-cave-ogre",
      name: "Mountain Cave Ogre (CC0)",
      path: "/assets/tokens/monsters/cc0-cave-ogre.png",
    },
    cc0TunnelKobold: {
      id: "mon-cc0-tunnel-kobold",
      name: "Tunnel Kobold Scout (CC0)",
      path: "/assets/tokens/monsters/cc0-tunnel-kobold.png",
    },
    cc0CliffWyvern: {
      id: "mon-cc0-cliff-wyvern",
      name: "Crag Cliff Wyvern (CC0)",
      path: "/assets/tokens/monsters/cc0-cliff-wyvern.png",
    },
    cc0TombMummy: {
      id: "mon-cc0-tomb-mummy",
      name: "Desert Tomb Mummy (CC0)",
      path: "/assets/tokens/monsters/cc0-tomb-mummy.png",
    },
    cc0StoneGargoyle: {
      id: "mon-cc0-stone-gargoyle",
      name: "Winged Stone Gargoyle (CC0)",
      path: "/assets/tokens/monsters/cc0-stone-gargoyle.png",
    },
  },
  props: {
    chestClosed: {
      id: "prop-chest-closed",
      name: "Treasure Chest (Locked)",
      path: "/assets/tokens/props/chest-closed.svg",
    },
    chestOpen: {
      id: "prop-chest-open",
      name: "Treasure Chest (Open)",
      path: "/assets/tokens/props/chest-open.svg",
    },
    torchWall: {
      id: "prop-torch-wall",
      name: "Flickering Wall Torch",
      path: "/assets/tokens/props/torch-wall.svg",
    },
    campfireHearth: {
      id: "prop-campfire-hearth",
      name: "Cozy Hearth Campfire",
      path: "/assets/tokens/props/campfire-hearth.svg",
    },
  },
  tiles: {
    bakeryFloor: {
      id: "tile-bakery-floor",
      name: "Goblin Bakery Cobblestone",
      path: "/assets/tiles/tile-bakery-floor.svg",
    },
    treehouseWood: {
      id: "tile-treehouse-wood",
      name: "Clockwork Treehouse Planks",
      path: "/assets/tiles/tile-treehouse-wood.svg",
    },
    starlightDeck: {
      id: "tile-starlight-deck",
      name: "Starlight Otter Celestial Deck",
      path: "/assets/tiles/tile-starlight-deck.svg",
    },
    forestGrass: {
      id: "tile-forest-grass",
      name: "Emerald Forest Glade Turf",
      path: "/assets/tiles/tile-forest-grass.svg",
    },
    dungeonStone: {
      id: "tile-dungeon-stone",
      name: "Weathered Crypt Ashlar Flagstone",
      path: "/assets/tiles/tile-dungeon-stone.svg",
    },
    cavernDirt: {
      id: "tile-cavern-dirt",
      name: "Packed Cavern Earth & Gravel",
      path: "/assets/tiles/tile-cavern-dirt.svg",
    },
    waterRiver: {
      id: "tile-water-river",
      name: "Sapphire River & Stream Ripples",
      path: "/assets/tiles/tile-water-river.svg",
    },
    castleCourtyard: {
      id: "tile-castle-courtyard",
      name: "Castle Courtyard Cobblestones",
      path: "/assets/tiles/tile-castle-courtyard.svg",
    },
    tavernPlanks: {
      id: "tile-tavern-planks",
      name: "Warm Oak Tavern Floorboards",
      path: "/assets/tiles/tile-tavern-planks.svg",
    },
    snowTundra: {
      id: "tile-snow-tundra",
      name: "Frosty Snow & Glacier Tundra",
      path: "/assets/tiles/tile-snow-tundra.svg",
    },
    sandDesert: {
      id: "tile-sand-desert",
      name: "Sunlit Desert Sand & Dunes",
      path: "/assets/tiles/tile-sand-desert.svg",
    },
    lavaMagma: {
      id: "tile-lava-magma",
      name: "Charred Basalt & Glowing Magma",
      path: "/assets/tiles/tile-lava-magma.svg",
    },
    cc0MarbleHall: {
      id: "tile-cc0-marble-hall",
      name: "Grand Marble Hall Floor (CC0)",
      path: "/assets/tiles/cc0-marble-hall.png",
    },
    cc0AncientCobble: {
      id: "tile-cc0-ancient-cobble",
      name: "Ancient Weathered Cobble (CC0)",
      path: "/assets/tiles/cc0-ancient-cobble.png",
    },
    cc0OvergrownLair: {
      id: "tile-cc0-overgrown-lair",
      name: "Overgrown Mossy Lair (CC0)",
      path: "/assets/tiles/cc0-overgrown-lair.png",
    },
    cc0CrystalCavern: {
      id: "tile-cc0-crystal-cavern",
      name: "Prism Crystal Cavern Floor (CC0)",
      path: "/assets/tiles/cc0-crystal-cavern.png",
    },
  },
  mapProps: {
    treeOakCanopy: {
      id: "prop-tree-oak-canopy",
      name: "Ancient Oak Canopy",
      category: "TREE" as const,
      zLayer: "CANOPY" as const,
      defaultWidthSq: 2,
      defaultHeightSq: 2,
      path: "/assets/map-props/tree-oak-canopy.svg",
    },
    treePineCluster: {
      id: "prop-tree-pine-cluster",
      name: "Evergreen Pine Tree",
      category: "TREE" as const,
      zLayer: "CANOPY" as const,
      defaultWidthSq: 2,
      defaultHeightSq: 2,
      path: "/assets/map-props/tree-pine-cluster.svg",
    },
    treeStumpMossy: {
      id: "prop-tree-stump-mossy",
      name: "Mossy Tree Stump",
      category: "TREE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1,
      defaultHeightSq: 1,
      path: "/assets/map-props/tree-stump-mossy.svg",
    },
    branchFallenLog: {
      id: "prop-branch-fallen-log",
      name: "Fallen Mossy Log & Branches",
      category: "BRANCH" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.5,
      defaultHeightSq: 1,
      path: "/assets/map-props/branch-fallen-log.svg",
    },
    boulderMossy: {
      id: "prop-boulder-mossy",
      name: "Craggy Mossy Boulder",
      category: "BRANCH" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.2,
      defaultHeightSq: 1.2,
      path: "/assets/map-props/boulder-mossy.svg",
    },
    bushBerryThicket: {
      id: "prop-bush-berry-thicket",
      name: "Wild Berry Bush Thicket",
      category: "TREE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.2,
      defaultHeightSq: 1.2,
      path: "/assets/map-props/bush-berry-thicket.svg",
    },
    furnitureOakTable: {
      id: "prop-furniture-oak-table",
      name: "Long Oak Banquet Table",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.6,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/furniture-oak-table.svg",
    },
    furnitureChair: {
      id: "prop-furniture-chair",
      name: "Oak Tavern Chair",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 0.8,
      defaultHeightSq: 0.8,
      path: "/assets/map-props/furniture-chair.svg",
    },
    furnitureBookshelf: {
      id: "prop-furniture-bookshelf",
      name: "Scholarly Oak Bookshelf",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.4,
      defaultHeightSq: 0.9,
      path: "/assets/map-props/furniture-bookshelf.svg",
    },
    furnitureBedrollCot: {
      id: "prop-furniture-bedroll-cot",
      name: "Cozy Travel Cot & Quilt",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.4,
      defaultHeightSq: 0.9,
      path: "/assets/map-props/furniture-bedroll-cot.svg",
    },
    furnitureBarrelCrates: {
      id: "prop-furniture-barrel-crates",
      name: "Barrels & Supply Crates",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.1,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/furniture-barrel-crates.svg",
    },
    furnitureBakerOven: {
      id: "prop-furniture-baker-oven",
      name: "Brick Hearth Bakery Oven",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.5,
      defaultHeightSq: 1.3,
      lightRadius: 3.0,
      lightColor: "#fb923c",
      path: "/assets/map-props/furniture-baker-oven.svg",
    },
    lightStandingBrazier: {
      id: "prop-light-standing-brazier",
      name: "Glowing Iron Fire Brazier",
      category: "LIGHT_FIXTURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 0.95,
      defaultHeightSq: 0.95,
      lightRadius: 3.4,
      lightColor: "#f59e0b",
      path: "/assets/map-props/light-standing-brazier.svg",
    },
    lightWallSconce: {
      id: "prop-light-wall-sconce",
      name: "Flickering Wall Torch Sconce",
      category: "LIGHT_FIXTURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 0.85,
      defaultHeightSq: 0.85,
      lightRadius: 2.9,
      lightColor: "#fbbf24",
      path: "/assets/map-props/light-wall-sconce.svg",
    },
    lightChandelier: {
      id: "prop-light-chandelier",
      name: "Iron Wheel Chandelier",
      category: "LIGHT_FIXTURE" as const,
      zLayer: "CANOPY" as const,
      defaultWidthSq: 1.4,
      defaultHeightSq: 1.4,
      lightRadius: 4.0,
      lightColor: "#fde68a",
      path: "/assets/map-props/light-chandelier.svg",
    },
    lightLanternPost: {
      id: "prop-light-lantern-post",
      name: "Brass Amber Street Lantern",
      category: "LIGHT_FIXTURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 0.85,
      defaultHeightSq: 0.85,
      lightRadius: 2.8,
      lightColor: "#fcd34d",
      path: "/assets/map-props/light-lantern-post.svg",
    },
    campTent: {
      id: "prop-camp-tent",
      name: "Pitched Explorer Canvas Tent",
      category: "CAMP" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.7,
      defaultHeightSq: 1.5,
      path: "/assets/map-props/camp-tent.svg",
    },
    campCampfireStones: {
      id: "prop-camp-campfire-stones",
      name: "Stone Ring Campfire",
      category: "CAMP" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.1,
      defaultHeightSq: 1.1,
      lightRadius: 3.5,
      lightColor: "#fb923c",
      path: "/assets/map-props/camp-campfire-stones.svg",
    },
    campCauldronPot: {
      id: "prop-camp-cauldron-pot",
      name: "Simmering Campfire Cauldron",
      category: "CAMP" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      lightRadius: 2.4,
      lightColor: "#fdba74",
      path: "/assets/map-props/camp-cauldron-pot.svg",
    },
    campBackpackSupplies: {
      id: "prop-camp-backpack-supplies",
      name: "Adventurer Pack, Rope & Map",
      category: "CAMP" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 0.9,
      defaultHeightSq: 0.9,
      path: "/assets/map-props/camp-backpack-supplies.svg",
    },
    bonesPileSkulls: {
      id: "prop-bones-pile-skulls",
      name: "Old Dungeon Bones & Skull",
      category: "BONES" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/bones-pile-skulls.svg",
    },
    bonesSkeletonRemains: {
      id: "prop-bones-skeleton-remains",
      name: "Forgotten Adventurer Skeleton",
      category: "BONES" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 1.25,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/bones-skeleton-remains.svg",
    },
    waterWoodenBridge: {
      id: "prop-water-wooden-bridge",
      name: "Wooden Timber Bridge",
      category: "WATER" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 2.0,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/water-wooden-bridge.svg",
    },
    waterStoneBridge: {
      id: "prop-water-stone-bridge",
      name: "Arched Stone Bridge",
      category: "WATER" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 2.0,
      defaultHeightSq: 1.2,
      path: "/assets/map-props/water-stone-bridge.svg",
    },
    waterPondPool: {
      id: "prop-water-pond-pool",
      name: "Forest Pond & Lily Pads",
      category: "WATER" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 2.0,
      defaultHeightSq: 2.0,
      path: "/assets/map-props/water-pond-pool.svg",
    },
    waterStoneWell: {
      id: "prop-water-stone-well",
      name: "Village Stone Wishing Well",
      category: "WATER" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.1,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/water-stone-well.svg",
    },
    waterRowboatDock: {
      id: "prop-water-rowboat-dock",
      name: "Wooden Rowboat & Oars",
      category: "WATER" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.6,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/water-rowboat-dock.svg",
    },
    dungeonStonePillar: {
      id: "prop-dungeon-stone-pillar",
      name: "Carved Stone Dungeon Pillar",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/dungeon-stone-pillar.svg",
    },
    dungeonIronGrate: {
      id: "prop-dungeon-iron-grate",
      name: "Iron Cell Sewer Grate",
      category: "DUNGEON" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 1.2,
      defaultHeightSq: 1.2,
      path: "/assets/map-props/dungeon-iron-grate.svg",
    },
    dungeonStoneAltar: {
      id: "prop-dungeon-stone-altar",
      name: "Sacred Stone Shrine Altar",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.5,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/dungeon-stone-altar.svg",
    },
    dungeonStairsDown: {
      id: "prop-dungeon-stairs-down",
      name: "Descending Stone Staircase",
      category: "DUNGEON" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 1.4,
      defaultHeightSq: 1.2,
      path: "/assets/map-props/dungeon-stairs-down.svg",
    },
    dungeonRubblePile: {
      id: "prop-dungeon-rubble-pile",
      name: "Collapsed Stone Rubble Pile",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.3,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/dungeon-rubble-pile.svg",
    },
    dungeonTreasureHoard: {
      id: "prop-dungeon-treasure-hoard",
      name: "Glittering Gold & Gem Hoard",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.4,
      defaultHeightSq: 1.2,
      lightRadius: 2.2,
      lightColor: "#fbbf24",
      path: "/assets/map-props/dungeon-treasure-hoard.svg",
    },
    villageTavernBar: {
      id: "prop-village-tavern-bar",
      name: "Oak Tavern Bar Counter & Stools",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 2.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/village-tavern-bar.svg",
    },
    villageHearthFireplace: {
      id: "prop-village-hearth-fireplace",
      name: "Blazing Stone Hearth Fireplace",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.6,
      defaultHeightSq: 1.0,
      lightRadius: 3.8,
      lightColor: "#fb923c",
      path: "/assets/map-props/village-hearth-fireplace.svg",
    },
    villageAlchemyDesk: {
      id: "prop-village-alchemy-desk",
      name: "Alchemist Flasks & Spellbook Desk",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.5,
      defaultHeightSq: 1.0,
      lightRadius: 2.2,
      lightColor: "#34d399",
      path: "/assets/map-props/village-alchemy-desk.svg",
    },
    villageWeaponRack: {
      id: "prop-village-weapon-rack",
      name: "Armory Weapon & Shield Rack",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.3,
      defaultHeightSq: 0.9,
      path: "/assets/map-props/village-weapon-rack.svg",
    },
    villageWovenRug: {
      id: "prop-village-woven-rug",
      name: "Ornate Woven Tavern Rug",
      category: "VILLAGE" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 2.0,
      defaultHeightSq: 1.5,
      path: "/assets/map-props/village-woven-rug.svg",
    },
    villageMarketStall: {
      id: "prop-village-market-stall",
      name: "Striped Village Market Stall",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 2.0,
      defaultHeightSq: 1.3,
      path: "/assets/map-props/village-market-stall.svg",
    },
    villageWoodenCart: {
      id: "prop-village-wooden-cart",
      name: "Merchant Supply Wagon Cart",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.8,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/village-wooden-cart.svg",
    },
    villageAnvilForge: {
      id: "prop-village-anvil-forge",
      name: "Blacksmith Coal Forge & Anvil",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.4,
      defaultHeightSq: 1.2,
      lightRadius: 3.4,
      lightColor: "#f97316",
      path: "/assets/map-props/village-anvil-forge.svg",
    },
    arcanePortalCircle: {
      id: "prop-arcane-portal-circle",
      name: "Glowing Astral Teleport Circle",
      category: "ARCANE" as const,
      zLayer: "FLOOR" as const,
      defaultWidthSq: 1.8,
      defaultHeightSq: 1.8,
      lightRadius: 4.0,
      lightColor: "#38bdf8",
      path: "/assets/map-props/arcane-portal-circle.svg",
    },
    arcaneGlowingCrystals: {
      id: "prop-arcane-glowing-crystals",
      name: "Luminous Mana Crystal Cluster",
      category: "ARCANE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.1,
      defaultHeightSq: 1.1,
      lightRadius: 3.0,
      lightColor: "#22d3ee",
      path: "/assets/map-props/arcane-glowing-crystals.svg",
    },
    natureGlowingMushrooms: {
      id: "prop-nature-glowing-mushrooms",
      name: "Bioluminescent Fairy Mushrooms",
      category: "ARCANE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.1,
      defaultHeightSq: 1.1,
      lightRadius: 2.5,
      lightColor: "#34d399",
      path: "/assets/map-props/nature-glowing-mushrooms.svg",
    },
    natureWoodenFence: {
      id: "prop-nature-wooden-fence",
      name: "Split-Rail Wooden Fence",
      category: "BRANCH" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.6,
      defaultHeightSq: 0.6,
      path: "/assets/map-props/nature-wooden-fence.svg",
    },
    giIronboundChest: {
      id: "prop-gi-ironbound-chest",
      name: "Ironbound Vault Chest (Game-Icons)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/gi-ironbound-chest.svg",
    },
    giReinforcedDoor: {
      id: "prop-gi-reinforced-door",
      name: "Reinforced Timber Door (Game-Icons)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/gi-reinforced-door.svg",
    },
    giDwarvenThrone: {
      id: "prop-gi-dwarven-throne",
      name: "Carved Dwarven Throne (Game-Icons)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.15,
      defaultHeightSq: 1.15,
      path: "/assets/map-props/gi-dwarven-throne.svg",
    },
    giMasterworkAnvil: {
      id: "prop-gi-masterwork-anvil",
      name: "Masterwork Smithy Anvil (Game-Icons)",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.1,
      defaultHeightSq: 1.1,
      path: "/assets/map-props/gi-masterwork-anvil.svg",
    },
    giMossyHeadstone: {
      id: "prop-gi-mossy-headstone",
      name: "Crypt Grave Headstone (Game-Icons)",
      category: "BONES" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/gi-mossy-headstone.svg",
    },
    giIronPortcullis: {
      id: "prop-gi-iron-portcullis",
      name: "Gatehouse Iron Portcullis (Game-Icons)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.25,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/gi-iron-portcullis.svg",
    },
    giWitchCauldron: {
      id: "prop-gi-witch-cauldron",
      name: "Bubbling Brew Cauldron (Game-Icons)",
      category: "ARCANE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.05,
      defaultHeightSq: 1.05,
      lightRadius: 2.4,
      lightColor: "#34d399",
      path: "/assets/map-props/gi-witch-cauldron.svg",
    },
    giDeckCannon: {
      id: "prop-gi-deck-cannon",
      name: "Galleon Iron Cannon (Game-Icons)",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.2,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/gi-deck-cannon.svg",
    },
    giKeepCitadel: {
      id: "prop-gi-keep-citadel",
      name: "Miniature Keep Citadel (Game-Icons)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.6,
      defaultHeightSq: 1.4,
      path: "/assets/map-props/gi-keep-citadel.svg",
    },
    giAirshipHelm: {
      id: "prop-gi-airship-helm",
      name: "Ship Steering Wheel (Game-Icons)",
      category: "WATER" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.05,
      defaultHeightSq: 1.05,
      path: "/assets/map-props/gi-airship-helm.svg",
    },
    giVillageWindmill: {
      id: "prop-gi-village-windmill",
      name: "Countryside Mill Tower (Game-Icons)",
      category: "VILLAGE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.5,
      defaultHeightSq: 1.5,
      path: "/assets/map-props/gi-village-windmill.svg",
    },
    giRoyalThrone: {
      id: "prop-gi-royal-throne",
      name: "Gilded Royal Throne (Game-Icons)",
      category: "FURNITURE" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.2,
      defaultHeightSq: 1.2,
      path: "/assets/map-props/gi-royal-throne.svg",
    },
    giOrnateCoffer: {
      id: "prop-gi-ornate-coffer",
      name: "Ornate Treasure Coffer (Game-Icons)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.0,
      defaultHeightSq: 1.0,
      path: "/assets/map-props/gi-ornate-coffer.svg",
    },
    cc0ArcherStatue: {
      id: "prop-cc0-archer-statue",
      name: "Carved Archer Monument Statue (CC0)",
      category: "DUNGEON" as const,
      zLayer: "OBJECT" as const,
      defaultWidthSq: 1.05,
      defaultHeightSq: 1.05,
      path: "/assets/map-props/cc0-archer-statue.png",
    },
  },
  backgrounds: {
    hearthTavern: {
      id: "bg-hearth-tavern",
      name: "Hearth & Bakery Warmth",
      path: "/assets/backgrounds/backdrop-hearth-tavern.svg",
    },
    enchantedWoods: {
      id: "bg-enchanted-woods",
      name: "Enchanted Canopy & Fireflies",
      path: "/assets/backgrounds/backdrop-enchanted-woods.svg",
    },
    starlightObservatory: {
      id: "bg-starlight-observatory",
      name: "Starlight Celestial Observatory",
      path: "/assets/backgrounds/backdrop-starlight-observatory.svg",
    },
  },
  traps: {
    spikePlate: {
      id: "trap-spike-plate",
      name: "Foundry Pressure Spike Plate",
      path: "/assets/traps/trap-spike-plate.svg",
    },
    flourSnare: {
      id: "trap-flour-snare",
      name: "Goblin Flour-Poof & Rope Snare",
      path: "/assets/traps/trap-flour-snare.svg",
    },
    arcaneRune: {
      id: "trap-arcane-rune",
      name: "Astral Glowing Rune Trap",
      path: "/assets/traps/trap-arcane-rune.svg",
    },
    pitfallChasm: {
      id: "trap-pitfall-chasm",
      name: "Hidden Pitfall Chasm",
      path: "/assets/traps/trap-pitfall-chasm.svg",
    },
    poisonDarts: {
      id: "trap-poison-darts",
      name: "Poison Dart Wall Vent",
      path: "/assets/traps/trap-poison-darts.svg",
    },
    webSnare: {
      id: "trap-web-snare",
      name: "Sticky Spider Web Snare",
      path: "/assets/traps/trap-web-snare.svg",
    },
  },
  areaMaps: {
    oakhavenVillage: {
      id: "map-oakhaven-bakery-quarter",
      name: "Map of Oakhaven Village & Hearth Quarter",
      path: "/assets/maps/map-oakhaven-bakery-quarter.svg",
    },
    silverleafCanopy: {
      id: "map-silverleaf-canopy",
      name: "Chart of Silverleaf Canopy",
      path: "/assets/maps/map-silverleaf-canopy.svg",
    },
    starwatchBastion: {
      id: "map-starwatch-bastion",
      name: "Astral Chart of Starwatch Citadel",
      path: "/assets/maps/map-starwatch-bastion.svg",
    },
  },
} as const;

/**
 * Resolves an SVG asset path for a hero archetype name.
 */
export function resolveArchetypeAsset(archetype: string): string {
  const norm = archetype.toLowerCase();
  for (const hero of Object.values(HEARTHQUEST_ASSETS.heroes)) {
    if (hero.archetypeMatch.some((match) => norm.includes(match))) {
      return hero.path;
    }
  }
  return HEARTHQUEST_ASSETS.heroes.shieldKnight.path;
}

/**
 * Resolves an SVG asset path for any map token based on its name, type, and chest state.
 */
export function resolveTokenAsset(token: {
  name?: string;
  type?: string;
  assetPath?: string;
  isLootChest?: boolean;
  isChestOpened?: boolean;
}): string {
  if (token.assetPath) {
    return token.assetPath;
  }
  if (token.isLootChest) {
    return token.isChestOpened
      ? HEARTHQUEST_ASSETS.props.chestOpen.path
      : HEARTHQUEST_ASSETS.props.chestClosed.path;
  }
  const name = (token.name || "").toLowerCase();
  if (name.includes("snickerdoodle") || name.includes("chef") || name.includes("goblin boss"))
    return HEARTHQUEST_ASSETS.monsters.chefSnickerdoodle.path;
  if (name.includes("sprinkles") || name.includes("goblin"))
    return HEARTHQUEST_ASSETS.monsters.goblinSprinkles.path;
  if (name.includes("ogre"))
    return HEARTHQUEST_ASSETS.monsters.cc0CaveOgre.path;
  if (name.includes("kobold"))
    return HEARTHQUEST_ASSETS.monsters.cc0TunnelKobold.path;
  if (name.includes("wyvern"))
    return HEARTHQUEST_ASSETS.monsters.cc0CliffWyvern.path;
  if (name.includes("mummy"))
    return HEARTHQUEST_ASSETS.monsters.cc0TombMummy.path;
  if (name.includes("gargoyle"))
    return HEARTHQUEST_ASSETS.monsters.cc0StoneGargoyle.path;
  if (name.includes("minotaur"))
    return HEARTHQUEST_ASSETS.monsters.giMinotaurLabyrinth.path;
  if (name.includes("lich"))
    return HEARTHQUEST_ASSETS.monsters.giLichKing.path;
  if (name.includes("harpy"))
    return HEARTHQUEST_ASSETS.monsters.giStormHarpy.path;
  if (name.includes("hydra"))
    return HEARTHQUEST_ASSETS.monsters.giSwampHydra.path;
  if (name.includes("werewolf") || name.includes("lycan"))
    return HEARTHQUEST_ASSETS.monsters.giLycanWerewolf.path;
  if (name.includes("serpent") || name.includes("leviathan"))
    return HEARTHQUEST_ASSETS.monsters.giLeviathanSerpent.path;
  if (name.includes("imp"))
    return HEARTHQUEST_ASSETS.monsters.giTricksterImp.path;
  if (name.includes("golem"))
    return HEARTHQUEST_ASSETS.monsters.giStoneGolem.path;
  if (name.includes("vampire"))
    return HEARTHQUEST_ASSETS.monsters.giVampireLord.path;
  if (name.includes("red dragon") || name.includes("flame dragon") || name.includes("ancient dragon") || name.includes("wyrm"))
    return HEARTHQUEST_ASSETS.monsters.giRedDragon.path;
  if (name.includes("bugbear") || name.includes("troll"))
    return HEARTHQUEST_ASSETS.monsters.bugbearBrute.path;
  if (name.includes("bandit") || name.includes("pirate") || name.includes("thug"))
    return HEARTHQUEST_ASSETS.monsters.banditCaptain.path;
  if (name.includes("skeleton") || name.includes("undead"))
    return HEARTHQUEST_ASSETS.monsters.skeletonWarrior.path;
  if (name.includes("animated armor") || name.includes("construct") || name.includes("vanguard"))
    return HEARTHQUEST_ASSETS.monsters.animatedArmor.path;
  if (name.includes("squirrel") || name.includes("cogsworth") || name.includes("brass"))
    return HEARTHQUEST_ASSETS.monsters.brassSquirrel.path;
  if (name.includes("wolf") || name.includes("hound"))
    return HEARTHQUEST_ASSETS.monsters.direWolf.path;
  if (name.includes("dragon") || name.includes("marshmallow") || name.includes("puppy"))
    return HEARTHQUEST_ASSETS.monsters.dragonPuppy.path;
  if (name.includes("specter") || name.includes("ghost") || name.includes("phantom") || name.includes("wraith"))
    return HEARTHQUEST_ASSETS.monsters.phantomSpecter.path;
  if (name.includes("spider") || name.includes("arachnid"))
    return HEARTHQUEST_ASSETS.monsters.giantSpider.path;
  if (name.includes("mimic"))
    return HEARTHQUEST_ASSETS.monsters.mimicChest.path;
  if (name.includes("shopkeeper") || name.includes("innkeeper") || name.includes("villager") || name.includes("merchant") || name.includes("baker"))
    return HEARTHQUEST_ASSETS.monsters.friendlyShopkeeper.path;
  if (name.includes("town guard") || name.includes("watchman") || name.includes("captain of the guard"))
    return HEARTHQUEST_ASSETS.monsters.townGuard.path;
  if (name.includes("jelly") || name.includes("lumina") || name.includes("nebula") || name.includes("gelatinous") || name.includes("ooze"))
    return HEARTHQUEST_ASSETS.monsters.nebulaJelly.path;
  if (name.includes("torch")) return HEARTHQUEST_ASSETS.props.torchWall.path;
  if (name.includes("campfire") || name.includes("hearth"))
    return HEARTHQUEST_ASSETS.props.campfireHearth.path;

  // Check hero archetypes
  for (const hero of Object.values(HEARTHQUEST_ASSETS.heroes)) {
    if (hero.archetypeMatch.some((match) => name.includes(match))) {
      return hero.path;
    }
  }

  return "";
}

/**
 * Resolves the tactical floor tile asset for a campaign or procedural layout.
 */
export function resolveCampaignTileAsset(campaignIdOrTheme: string): string {
  const norm = campaignIdOrTheme.toLowerCase();
  if (norm.includes("treehouse") || norm.includes("forest")) {
    return HEARTHQUEST_ASSETS.tiles.treehouseWood.path;
  }
  if (norm.includes("starlight") || norm.includes("ship") || norm.includes("otter")) {
    return HEARTHQUEST_ASSETS.tiles.starlightDeck.path;
  }
  return HEARTHQUEST_ASSETS.tiles.bakeryFloor.path;
}

/**
 * Resolves a scenic tabletop SVG backdrop asset for a scene backdrop key or campaign theme.
 */
export function resolveSceneBackdropAsset(backdropOrTheme: string): string {
  const norm = backdropOrTheme.toLowerCase();
  if (norm.includes("wood") || norm.includes("forest") || norm.includes("treehouse") || norm.includes("silverleaf")) {
    return HEARTHQUEST_ASSETS.backgrounds.enchantedWoods.path;
  }
  if (norm.includes("starlight") || norm.includes("observatory") || norm.includes("ship") || norm.includes("starwatch")) {
    return HEARTHQUEST_ASSETS.backgrounds.starlightObservatory.path;
  }
  if (norm.includes("hearth") || norm.includes("tavern") || norm.includes("bakery") || norm.includes("oakhaven")) {
    return HEARTHQUEST_ASSETS.backgrounds.hearthTavern.path;
  }
  return "";
}

/**
 * Resolves an illustrated static overhead town or regional area map SVG for stage setting before combat.
 */
export function resolveAreaMapAsset(campaignOrTheme: string): string {
  const norm = (campaignOrTheme || "").toLowerCase();
  if (norm.includes("treehouse") || norm.includes("forest") || norm.includes("wood") || norm.includes("silverleaf") || norm.includes("clockwork")) {
    return HEARTHQUEST_ASSETS.areaMaps.silverleafCanopy.path;
  }
  if (norm.includes("starlight") || norm.includes("observatory") || norm.includes("ship") || norm.includes("starwatch") || norm.includes("otter")) {
    return HEARTHQUEST_ASSETS.areaMaps.starwatchBastion.path;
  }
  return HEARTHQUEST_ASSETS.areaMaps.oakhavenVillage.path;
}

/**
 * Resolves an illustrated Foundry trap SVG sprite based on the zone's trap description.
 */
export function resolveTrapAsset(trapDescription?: string): string {
  const norm = (trapDescription || "").toLowerCase();
  if (norm.includes("pit") || norm.includes("chasm") || norm.includes("hole") || norm.includes("drop")) {
    return HEARTHQUEST_ASSETS.traps.pitfallChasm.path;
  }
  if (norm.includes("dart") || norm.includes("poison") || norm.includes("arrow") || norm.includes("needle")) {
    return HEARTHQUEST_ASSETS.traps.poisonDarts.path;
  }
  if (norm.includes("web") || norm.includes("spider") || norm.includes("silk")) {
    return HEARTHQUEST_ASSETS.traps.webSnare.path;
  }
  if (norm.includes("rune") || norm.includes("star") || norm.includes("magic") || norm.includes("glow") || norm.includes("arcane") || norm.includes("glyph") || norm.includes("frost")) {
    return HEARTHQUEST_ASSETS.traps.arcaneRune.path;
  }
  if (norm.includes("flour") || norm.includes("snare") || norm.includes("rope") || norm.includes("honey") || norm.includes("dough") || norm.includes("trip") || norm.includes("bell") || norm.includes("pie")) {
    return HEARTHQUEST_ASSETS.traps.flourSnare.path;
  }
  return HEARTHQUEST_ASSETS.traps.spikePlate.path;
}

/**
 * Resolves a ground texture tile SVG path from a GroundTileTheme key or biome keyword.
 */
export function resolveGroundTileAsset(themeOrCampaign?: string): string {
  const raw = String(themeOrCampaign || "").trim();
  if (raw.startsWith("CUSTOM:/custom-tiles/")) {
    return raw.slice("CUSTOM:".length);
  }
  const norm = raw.toUpperCase();
  if (norm === "CC0_MARBLE_HALL" || norm.includes("MARBLE")) {
    return HEARTHQUEST_ASSETS.tiles.cc0MarbleHall.path;
  }
  if (norm === "CC0_ANCIENT_COBBLE" || norm.includes("ANCIENT_COBBLE")) {
    return HEARTHQUEST_ASSETS.tiles.cc0AncientCobble.path;
  }
  if (norm === "CC0_OVERGROWN_LAIR" || norm.includes("LAIR") || norm.includes("OVERGROWN")) {
    return HEARTHQUEST_ASSETS.tiles.cc0OvergrownLair.path;
  }
  if (norm === "CC0_CRYSTAL_CAVERN" || norm.includes("CRYSTAL_CAVERN")) {
    return HEARTHQUEST_ASSETS.tiles.cc0CrystalCavern.path;
  }
  if (norm === "WATER_RIVER" || norm.includes("WATER") || norm.includes("RIVER") || norm.includes("STREAM") || norm.includes("LAKE")) {
    return HEARTHQUEST_ASSETS.tiles.waterRiver.path;
  }
  if (norm === "CASTLE_COURTYARD" || norm.includes("CASTLE") || norm.includes("COURTYARD") || norm.includes("COBBLE")) {
    return HEARTHQUEST_ASSETS.tiles.castleCourtyard.path;
  }
  if (norm === "TAVERN_PLANKS" || norm.includes("TAVERN") || norm.includes("INN") || norm.includes("PLANK")) {
    return HEARTHQUEST_ASSETS.tiles.tavernPlanks.path;
  }
  if (norm === "SNOW_TUNDRA" || norm.includes("SNOW") || norm.includes("ICE") || norm.includes("FROST") || norm.includes("TUNDRA")) {
    return HEARTHQUEST_ASSETS.tiles.snowTundra.path;
  }
  if (norm === "SAND_DESERT" || norm.includes("SAND") || norm.includes("DESERT") || norm.includes("DUNE")) {
    return HEARTHQUEST_ASSETS.tiles.sandDesert.path;
  }
  if (norm === "LAVA_MAGMA" || norm.includes("LAVA") || norm.includes("MAGMA") || norm.includes("VOLCAN")) {
    return HEARTHQUEST_ASSETS.tiles.lavaMagma.path;
  }
  if (norm === "FOREST_GRASS" || norm.includes("GRASS") || norm.includes("GLADE")) {
    return HEARTHQUEST_ASSETS.tiles.forestGrass.path;
  }
  if (norm === "DUNGEON_STONE" || norm.includes("CRYPT") || norm.includes("VAULT") || norm.includes("DUNGEON")) {
    return HEARTHQUEST_ASSETS.tiles.dungeonStone.path;
  }
  if (norm === "CAVERN_DIRT" || norm.includes("DIRT") || norm.includes("CAVERN")) {
    return HEARTHQUEST_ASSETS.tiles.cavernDirt.path;
  }
  if (norm === "TREEHOUSE_WOOD" || norm.includes("TREEHOUSE") || norm.includes("FOREST")) {
    return HEARTHQUEST_ASSETS.tiles.treehouseWood.path;
  }
  if (norm === "STARLIGHT_DECK" || norm.includes("STARLIGHT") || norm.includes("OBSERVATORY") || norm.includes("SHIP")) {
    return HEARTHQUEST_ASSETS.tiles.starlightDeck.path;
  }
  return HEARTHQUEST_ASSETS.tiles.bakeryFloor.path;
}
