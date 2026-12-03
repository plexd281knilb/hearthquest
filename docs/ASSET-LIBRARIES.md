# HearthQuest External Asset Libraries & Pack Import Guide

HearthQuest ships with **100 built-in Foundry-grade pure vector SVG assets** (battlemap tiles, scenery props, monster & hero tokens, traps, area maps, and scenic backdrops) under `assets/`.

Because HearthQuest also operates a Print-on-Demand & physical starter kit storefront (`/store`), **license hygiene matters** before bundling third-party artwork into the public repository vs. keeping packs strictly in your private Unraid instance (`data/custom-tokens/`).

---

## 1. Commercial & Print-on-Demand Safe Libraries (CC0 / CC-BY)

These libraries can be downloaded, imported via `npm run import:assets`, stored in the repository, and used across digital VTT rooms and commercial kits (provided attribution is kept for CC-BY packs):

| Library / Source | License | Best Used For | Link | Attribution Required? |
| :--- | :--- | :--- | :--- | :--- |
| **Kenney.nl (Game Assets)** | **CC0 1.0 (Public Domain)** | Clean top-down dungeon tiles, RPG props, UI tokens, furniture | [kenney.nl/assets](https://kenney.nl/assets) *(Tiny Dungeon, Top-Down RPG, Roguelike Pack)* | No (CC0) |
| **Game-Icons.net** | **CC BY 3.0** | 4,100+ crisp vector SVG badges, monsters, weapons, potions, spells | [game-icons.net](https://game-icons.net/) | Yes (`ATTRIBUTION.md`) |
| **OpenGameArt CC0 Collection** | **CC0 1.0 (Public Domain)** | Top-down battlemap props, foliage, stone tiles, ruins | [opengameart.org](https://opengameart.org/art-search-advanced?field_art_licenses_tid%5B%5D=4) | Check per-pack tag (`CC0`) |
| **itch.io `#cc0` Tabletop Packs** | **CC0 1.0** | Top-down fantasy tilesets, pixel/vector RPG tokens, props | [itch.io/game-assets/tag-cc0/tag-top-down](https://itch.io/game-assets/tag-cc0/tag-top-down) | Verify author sets CC0 |
| **Watabou Procedural Generators** | **Free / Open Output (MIT/CC0)** | One Page Dungeons, Medieval Fantasy Cities, Perilous Shores SVG maps | [watabou.itch.io](https://watabou.itch.io/) | Optional credit appreciated |

---

## 2. Personal Home-Tabletop Only Libraries (Do NOT Bundle for `/store` or Repo)

Popular Foundry VTT artists produce phenomenal top-down tokens and map props under Patreon **Personal / Non-Commercial** licenses unless you purchase an explicit commercial tier:

- **Forgotten Adventures** ([forgotten-adventures.net](https://www.forgotten-adventures.net/)) — High-detail top-down tokens and Dungeondraft packs. Free tier is strictly **Personal Use Only** (commercial distribution requires Patreon Commercial Tier + compliance).
- **2-Minute Tabletop** ([2minutetabletop.com](https://2minutetabletop.com/)) — Hand-drawn maps, assets, and top-down tokens; free/PWYW packs are **Personal Use Only** unless licensed commercially.
- **Crosshead / Caeora** — Personal VTT use only unless on a commercial partner plan.

**How to use personal-tier packs safely in HearthQuest:**
Drop `.png`, `.webp`, or `.svg` files from those packs into your **private Unraid volume** at `/app/data/custom-tokens/` (which is `.gitignore`d and served only inside your authenticated private room via the **Unraid Custom Tokens** dropdown in the VTT Creator drawer). Never commit non-commercial files into `assets/` or bundle them into `/store` starter kits.

---

## 3. Instant Custom Drop-In vs. Automated CLI Import

### Option A: Zero-Config Live Drop-In (Tokens & Cutouts)
1. Copy `.png`, `.webp`, or `.svg` files into `data/custom-tokens/` (or `/app/data/custom-tokens/` on Unraid Docker).
2. In the VTT under **🕯️ Table Ambiance -> Unraid Custom Tokens**, click **🔄 Refresh**, pick your token, and click **➕ Spawn on Map**.

### Option B: Sanitized Pack Import CLI (`npm run import:assets`)
HearthQuest includes a built-in zero-dependency importer (`scripts/import-asset-pack.ts`) that validates file sizes (`<= 2 MB`), skips unsupported extensions, normalizes filenames to kebab-case, strips any unsafe scripts/event handlers from `.svg` files with `sanitizeSvgContent()`, and logs license credits to `ATTRIBUTION.md`.

```bash
# Preview importing a downloaded Kenney CC0 pack into private custom-tokens
npm run import:assets -- --source "C:\Downloads\kenney-tiny-dungeon" --target custom-tokens --license CC0 --dry-run

# Import a CC-BY SVG icon pack into custom-tokens and record attribution
npm run import:assets -- --source "C:\Downloads\game-icons-svg" --target custom-tokens --license CC-BY --credit "Game-Icons.net contributors (CC BY 3.0)"
```
