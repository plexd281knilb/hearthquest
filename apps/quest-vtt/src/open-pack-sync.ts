import fs from "node:fs";
import path from "node:path";
import { sanitizeSvgContent } from "@hearthquest/shared-types";

export interface OpenAssetEntry {
  url: string;
  filename: string;
  target: "tokens" | "props" | "tiles";
  /** For --bundle-builtin mode inside repo assets/ */
  builtinSubdir: "tokens/monsters" | "tokens/heroes" | "map-props" | "tiles";
  format: "svg" | "png";
  styleKind?: "token" | "prop";
  glyphColor?: string;
  ringPrimary?: string;
  ringSecondary?: string;
  author: string;
  license: "CC0" | "CC-BY-3.0";
}

export interface OpenAssetPackSpec {
  id: string;
  name: string;
  license: string;
  sourceLabel: string;
  entries: OpenAssetEntry[];
}

export interface SyncOpenAssetPacksResult {
  ok: boolean;
  dataDir: string;
  syncedPacks: string[];
  skippedPacks: string[];
  downloadedCount: number;
  errors: string[];
  attributionPath: string;
}

const ALLOWED_PACK_HOSTS = new Set(["raw.githubusercontent.com"]);
const ALLOWED_PATH_PREFIXES = [
  "/game-icons/icons/master/",
  "/crawl/crawl/master/crawl-ref/source/rltiles/",
];
const MAX_DOWNLOAD_BYTES = 2 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 10_000;

export const OPEN_ASSET_PACK_CATALOG: OpenAssetPackSpec[] = [
  {
    id: "ccby-game-icons-monsters",
    name: "Fantasy Monster Standees (Game-Icons.net)",
    license: "CC BY 3.0",
    sourceLabel: "Game-Icons.net (Lorc & Delapouite)",
    entries: [
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/dragon-head.svg",
        filename: "gi-red-dragon.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#f87171",
        ringPrimary: "#ef4444",
        ringSecondary: "#7f1d1d",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/minotaur.svg",
        filename: "gi-minotaur-labyrinth.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#fb923c",
        ringPrimary: "#f97316",
        ringSecondary: "#7c2d12",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/crowned-skull.svg",
        filename: "gi-lich-king.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#38bdf8",
        ringPrimary: "#0ea5e9",
        ringSecondary: "#0c4a6e",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/harpy.svg",
        filename: "gi-storm-harpy.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#fcd34d",
        ringPrimary: "#f59e0b",
        ringSecondary: "#78350f",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/hydra.svg",
        filename: "gi-swamp-hydra.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#4ade80",
        ringPrimary: "#22c55e",
        ringSecondary: "#14532d",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/werewolf.svg",
        filename: "gi-lycan-werewolf.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#cbd5e1",
        ringPrimary: "#94a3b8",
        ringSecondary: "#1e293b",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/sea-serpent.svg",
        filename: "gi-leviathan-serpent.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#22d3ee",
        ringPrimary: "#06b6d4",
        ringSecondary: "#083344",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/imp.svg",
        filename: "gi-trickster-imp.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#fb7185",
        ringPrimary: "#f43f5e",
        ringSecondary: "#881337",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/golem-head.svg",
        filename: "gi-stone-golem.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#94a3b8",
        ringPrimary: "#64748b",
        ringSecondary: "#0f172a",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/vampire-dracula.svg",
        filename: "gi-vampire-lord.svg",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "svg",
        styleKind: "token",
        glyphColor: "#f43f5e",
        ringPrimary: "#dc2626",
        ringSecondary: "#450a0a",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
    ],
  },
  {
    id: "ccby-game-icons-heroes-props",
    name: "Heroes & Dungeon Map Props (Game-Icons.net)",
    license: "CC BY 3.0 & CC0",
    sourceLabel: "Game-Icons.net (Lorc, Delapouite & Sbed)",
    entries: [
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/visored-helm.svg",
        filename: "gi-crusader-paladin.svg",
        target: "tokens",
        builtinSubdir: "tokens/heroes",
        format: "svg",
        styleKind: "token",
        glyphColor: "#fde047",
        ringPrimary: "#eab308",
        ringSecondary: "#713f12",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/wizard-staff.svg",
        filename: "gi-archmage-elder.svg",
        target: "tokens",
        builtinSubdir: "tokens/heroes",
        format: "svg",
        styleKind: "token",
        glyphColor: "#38bdf8",
        ringPrimary: "#0284c7",
        ringSecondary: "#082f49",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/winged-sword.svg",
        filename: "gi-sky-valkyrie.svg",
        target: "tokens",
        builtinSubdir: "tokens/heroes",
        format: "svg",
        styleKind: "token",
        glyphColor: "#fbbf24",
        ringPrimary: "#d97706",
        ringSecondary: "#451a03",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/pirate-hat.svg",
        filename: "gi-corsair-captain.svg",
        target: "tokens",
        builtinSubdir: "tokens/heroes",
        format: "svg",
        styleKind: "token",
        glyphColor: "#f97316",
        ringPrimary: "#ea580c",
        ringSecondary: "#431407",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/warlock-hood.svg",
        filename: "gi-eldritch-seeker.svg",
        target: "tokens",
        builtinSubdir: "tokens/heroes",
        format: "svg",
        styleKind: "token",
        glyphColor: "#34d399",
        ringPrimary: "#10b981",
        ringSecondary: "#064e3b",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/sbed/shield.svg",
        filename: "cc0-guardian-shield.svg",
        target: "tokens",
        builtinSubdir: "tokens/heroes",
        format: "svg",
        styleKind: "token",
        glyphColor: "#eab308",
        ringPrimary: "#ca8a04",
        ringSecondary: "#422006",
        author: "Sbed",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/locked-chest.svg",
        filename: "gi-ironbound-chest.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#f59e0b",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/wooden-door.svg",
        filename: "gi-reinforced-door.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#d97706",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/stone-throne.svg",
        filename: "gi-dwarven-throne.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#94a3b8",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/anvil-impact.svg",
        filename: "gi-masterwork-anvil.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#cbd5e1",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/tombstone.svg",
        filename: "gi-mossy-headstone.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#94a3b8",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/portculis.svg",
        filename: "gi-iron-portcullis.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#cbd5e1",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/cauldron.svg",
        filename: "gi-witch-cauldron.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#34d399",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/lorc/cannon.svg",
        filename: "gi-deck-cannon.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#94a3b8",
        author: "Lorc",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/castle.svg",
        filename: "gi-keep-citadel.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#e2e8f0",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/ship-wheel.svg",
        filename: "gi-airship-helm.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#d97706",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/windmill.svg",
        filename: "gi-village-windmill.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#fcd34d",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/throne-king.svg",
        filename: "gi-royal-throne.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#fbbf24",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
      {
        url: "https://raw.githubusercontent.com/game-icons/icons/master/delapouite/chest.svg",
        filename: "gi-ornate-coffer.svg",
        target: "props",
        builtinSubdir: "map-props",
        format: "svg",
        styleKind: "prop",
        glyphColor: "#f59e0b",
        author: "Delapouite",
        license: "CC-BY-3.0",
      },
    ],
  },
  {
    id: "cc0-dcss-tactical-tileset",
    name: "Dungeon Crawl Stone Soup Tactical Tileset",
    license: "CC0 1.0 (Public Domain)",
    sourceLabel: "Dungeon Crawl Stone Soup (rltiles CC0)",
    entries: [
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/dngn/floor/marble_floor1.png",
        filename: "cc0-marble-hall.png",
        target: "tiles",
        builtinSubdir: "tiles",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/dngn/floor/cobble_blood1.png",
        filename: "cc0-ancient-cobble.png",
        target: "tiles",
        builtinSubdir: "tiles",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/dngn/floor/lair0.png",
        filename: "cc0-overgrown-lair.png",
        target: "tiles",
        builtinSubdir: "tiles",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/dngn/floor/crystal_floor0.png",
        filename: "cc0-crystal-cavern.png",
        target: "tiles",
        builtinSubdir: "tiles",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/dngn/statues/statue_archer.png",
        filename: "cc0-archer-statue.png",
        target: "props",
        builtinSubdir: "map-props",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/mon/humanoids/ogre.png",
        filename: "cc0-cave-ogre.png",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/mon/humanoids/kobold.png",
        filename: "cc0-tunnel-kobold.png",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/mon/dragons/wyvern.png",
        filename: "cc0-cliff-wyvern.png",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/mon/undead/mummy.png",
        filename: "cc0-tomb-mummy.png",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
      {
        url: "https://raw.githubusercontent.com/crawl/crawl/master/crawl-ref/source/rltiles/mon/nonliving/gargoyle.png",
        filename: "cc0-stone-gargoyle.png",
        target: "tokens",
        builtinSubdir: "tokens/monsters",
        format: "png",
        author: "DCSS Contributors",
        license: "CC0",
      },
    ],
  },
];

export function isAllowedUpstreamAssetUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    if (!ALLOWED_PACK_HOSTS.has(parsed.hostname.toLowerCase())) return false;
    return ALLOWED_PATH_PREFIXES.some((prefix) => parsed.pathname.startsWith(prefix));
  } catch {
    return false;
  }
}

function safeHex(val: string | undefined, fallback: string): string {
  const s = String(val || "").trim();
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : fallback;
}

/**
 * Strips solid black background rectangles from Game-Icons SVGs, sanitizes content,
 * and wraps the glyph inside a HearthQuest Foundry circular standee token or shadowed map prop SVG.
 */
export function styleGameIconSvg(
  rawSvg: string,
  opts: {
    kind: "token" | "prop";
    glyphColor?: string;
    ringPrimary?: string;
    ringSecondary?: string;
    gradId?: string;
  }
): string {
  const sanitized = sanitizeSvgContent(rawSvg);
  const openIdx = sanitized.indexOf(">");
  const closeIdx = sanitized.lastIndexOf("</svg>");
  if (openIdx === -1 || closeIdx <= openIdx) {
    throw new Error("Invalid upstream SVG markup");
  }
  let inner = sanitized.slice(openIdx + 1, closeIdx);
  // Strip Game-Icons solid full-canvas backdrop <path d="M0 0h512v512H0z"/>
  inner = inner.replace(/<path\b[^>]*\bd=["']M0\s+0h512v512H0z["'][^>]*\/?>/gi, "").trim();
  // Strip explicit fill="#fff" or fill="#ffffff" so group fill colors cleanly
  inner = inner.replace(/\bfill=["']#(?:fff|ffffff)["']/gi, "");

  const glyphColor = safeHex(opts.glyphColor, "#f59e0b");
  const ringPrimary = safeHex(opts.ringPrimary, "#f59e0b");
  const ringSecondary = safeHex(opts.ringSecondary, "#78350f");
  const gid = (opts.gradId || "hqGi").replace(/[^a-zA-Z0-9_-]/g, "");

  if (opts.kind === "prop") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <defs>
    <filter id="${gid}Shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.5" flood-color="#020617" flood-opacity="0.6" />
    </filter>
  </defs>
  <g filter="url(#${gid}Shadow)" transform="translate(12, 12) scale(0.203)" fill="${glyphColor}" stroke="#0f172a" stroke-width="14" stroke-linejoin="round" paint-order="stroke fill">
    ${inner}
  </g>
</svg>
`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <defs>
    <radialGradient id="${gid}Halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${glyphColor}" />
      <stop offset="100%" stop-color="${ringSecondary}" />
    </radialGradient>
  </defs>
  <circle cx="128" cy="128" r="122" fill="${ringSecondary}" stroke="url(#${gid}Halo)" stroke-width="8" />
  <circle cx="128" cy="128" r="110" fill="#0f172a" stroke="${ringPrimary}" stroke-width="2.5" stroke-dasharray="5 3" />
  <g transform="translate(44, 44) scale(0.328)" fill="${glyphColor}">
    ${inner}
  </g>
</svg>
`;
}

export function getSyncedAssetPacksStatus(dataDir?: string): {
  syncedPackIds: string[];
  lastSyncedAt?: string;
} {
  const base = path.resolve(dataDir || process.env.HEARTHQUEST_DATA_DIR || path.join(process.cwd(), "data"));
  const markerPath = path.join(base, ".synced-asset-packs.json");
  if (!fs.existsSync(markerPath)) {
    return { syncedPackIds: [] };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(markerPath, "utf8"));
    return {
      syncedPackIds: Array.isArray(parsed?.syncedPackIds) ? parsed.syncedPackIds : [],
      lastSyncedAt: typeof parsed?.lastSyncedAt === "string" ? parsed.lastSyncedAt : undefined,
    };
  } catch {
    return { syncedPackIds: [] };
  }
}

export function buildOpenPackAttributionMarkdown(): string {
  return `# HearthQuest Open-Licensed Asset Attribution

HearthQuest bundles and supports verified open-licensed fantasy tabletop artwork:

## CC BY 3.0 Attribution
- **Game-Icons.net** ([https://game-icons.net](https://game-icons.net)) — Licensed under **Creative Commons Attribution 3.0 Unported (CC BY 3.0)** ([https://creativecommons.org/licenses/by/3.0/](https://creativecommons.org/licenses/by/3.0/)).
  - Fantasy hero, monster, dungeon structure, forge, tavern, and nautical icons created by **Lorc** and **Delapouite**, styled into circular token standees and shadowed map props for HearthQuest VTT.

## CC0 1.0 Public Domain Assets
- **Sbed (via Game-Icons.net)** — Guardian Shield icon released under **CC0 1.0 Universal** (Public Domain).
- **Dungeon Crawl Stone Soup (\`rltiles\`)** ([https://github.com/crawl/crawl/tree/master/crawl-ref/source/rltiles](https://github.com/crawl/crawl/tree/master/crawl-ref/source/rltiles)) — Selected tactical dungeon floor tiles, statues, and monster sprites released under **CC0 1.0 Universal** (Public Domain).
- **HearthQuest Original Vector Assets** — 100 bespoke pure SVG tiles, props, backdrops, traps, area maps, and character tokens included with HearthQuest.
`;
}

async function fetchValidatedAssetBytes(url: string, fetchImpl: typeof fetch): Promise<Buffer> {
  if (!isAllowedUpstreamAssetUrl(url)) {
    throw new Error(`Blocked upstream URL outside allowlist: ${url}`);
  }
  const resp = await fetchImpl(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!resp.ok) {
    throw new Error(`Upstream HTTP ${resp.status} for ${url}`);
  }
  const buf = Buffer.from(await resp.arrayBuffer());
  if (buf.byteLength <= 0 || buf.byteLength > MAX_DOWNLOAD_BYTES) {
    throw new Error(`Invalid upstream asset byte size (${buf.byteLength}) for ${url}`);
  }
  return buf;
}

/**
 * Downloads curated CC0 & CC-BY asset packs into the Kubernetes PVC (`custom-tokens`, `custom-props`, `custom-tiles`)
 * or bundles them into the built-in `assets/` folder when `bundleBuiltinDir` is provided.
 */
export async function syncOpenAssetPacksToDataDir(options?: {
  dataDir?: string;
  packIds?: string[];
  force?: boolean;
  bundleBuiltinRoot?: string;
  fetchImpl?: typeof fetch;
}): Promise<SyncOpenAssetPacksResult> {
  const fetchImpl = options?.fetchImpl || fetch;
  const bundleRoot = options?.bundleBuiltinRoot ? path.resolve(options.bundleBuiltinRoot) : "";
  const dataDir = bundleRoot
    ? bundleRoot
    : path.resolve(
        options?.dataDir ||
          (process.env.NODE_ENV === "test"
            ? path.join(process.cwd(), "data", ".test")
            : process.env.HEARTHQUEST_DATA_DIR || path.join(process.cwd(), "data"))
      );

  const markerPath = path.join(dataDir, ".synced-asset-packs.json");
  const prior = !bundleRoot && !options?.force ? getSyncedAssetPacksStatus(dataDir) : { syncedPackIds: [] as string[] };
  const alreadySynced = new Set(prior.syncedPackIds);

  const selectedPacks =
    options?.packIds && options.packIds.length > 0
      ? OPEN_ASSET_PACK_CATALOG.filter((p) => options.packIds!.includes(p.id))
      : OPEN_ASSET_PACK_CATALOG;

  const syncedPacks: string[] = [];
  const skippedPacks: string[] = [];
  const errors: string[] = [];
  let downloadedCount = 0;

  for (const pack of selectedPacks) {
    if (!bundleRoot && !options?.force && alreadySynced.has(pack.id)) {
      skippedPacks.push(pack.id);
      continue;
    }

    let packSuccess = true;
    for (const entry of pack.entries) {
      const safeName = path.basename(entry.filename);
      const destDir = bundleRoot
        ? path.resolve(bundleRoot, "assets", entry.builtinSubdir)
        : path.resolve(dataDir, `custom-${entry.target}`);
      fs.mkdirSync(destDir, { recursive: true });
      const destPath = path.resolve(destDir, safeName);
      if (!destPath.startsWith(destDir + path.sep)) {
        errors.push(`Path traversal check failed for ${safeName}`);
        packSuccess = false;
        continue;
      }

      try {
        const rawBytes = await fetchValidatedAssetBytes(entry.url, fetchImpl);
        if (entry.format === "svg") {
          const styled = styleGameIconSvg(rawBytes.toString("utf8"), {
            kind: entry.styleKind || "token",
            glyphColor: entry.glyphColor,
            ringPrimary: entry.ringPrimary,
            ringSecondary: entry.ringSecondary,
            gradId: path.basename(safeName, ".svg"),
          });
          fs.writeFileSync(destPath, styled, "utf8");
        } else {
          // Verify PNG magic signature before writing
          if (rawBytes.byteLength < 8 || rawBytes[0] !== 0x89 || rawBytes[1] !== 0x50 || rawBytes[2] !== 0x4e || rawBytes[3] !== 0x47) {
            throw new Error(`Upstream file is not a valid PNG: ${entry.filename}`);
          }
          fs.writeFileSync(destPath, rawBytes);
        }
        downloadedCount++;
      } catch (err: any) {
        packSuccess = false;
        errors.push(`${entry.filename}: ${err?.message || String(err)}`);
      }
    }

    if (packSuccess) {
      alreadySynced.add(pack.id);
      syncedPacks.push(pack.id);
    }
  }

  const attributionPath = path.join(dataDir, "ATTRIBUTION.md");
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(attributionPath, buildOpenPackAttributionMarkdown(), "utf8");

  if (!bundleRoot) {
    fs.writeFileSync(
      markerPath,
      JSON.stringify(
        {
          syncedPackIds: Array.from(alreadySynced),
          lastSyncedAt: new Date().toISOString(),
        },
        null,
        2
      ),
      "utf8"
    );
  }

  return {
    ok: errors.length === 0,
    dataDir,
    syncedPacks,
    skippedPacks,
    downloadedCount,
    errors,
    attributionPath,
  };
}
