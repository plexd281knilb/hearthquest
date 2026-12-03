# HearthQuest Asset Library & Kubernetes PVC Sync Guide

HearthQuest ships with **139 built-in assets** baked directly into the GHCR container image (`COPY assets ./assets` + `ATTRIBUTION.md`) **and** supports dynamic **Kubernetes PVC asset folders** (`/app/data/custom-tokens`, `/app/data/custom-props`, `/app/data/custom-tiles`) with one-click or automated CC0/CC-BY pack syncing.

---

## 1. What Is Already Baked Into Every GHCR Container Rollout (139 Assets)

| Source | License | Count | What Is Included |
| :--- | :--- | :---: | :--- |
| **HearthQuest Original Vector Art** | Project Assets | 100 | 12 seamless terrain tiles, 45 Foundry SVG map props, 10 hero standees, 15 monster/NPC standees, 6 traps, 3 regional area maps, 3 backdrops, app icons |
| **Game-Icons.net (Lorc, Delapouite)** | **CC BY 3.0** | 28 | Stylized into circular Foundry standee tokens (10 monsters + 5 heroes) and shadowed map props (13 castles/thrones/doors/chests/cauldrons/anvils/cannons/windmills) |
| **Sbed (via Game-Icons.net)** | **CC0 1.0** | 1 | Guardian Shield hero token |
| **Dungeon Crawl Stone Soup (`rltiles`)** | **CC0 1.0** | 10 | 4 tactical floor tiles (`cc0-marble-hall`, `cc0-ancient-cobble`, `cc0-overgrown-lair`, `cc0-crystal-cavern`), archer statue prop, and 5 monster sprites (ogre, kobold, wyvern, mummy, gargoyle) |

All CC-BY 3.0 / CC0 attributions live inside [`ATTRIBUTION.md`](../ATTRIBUTION.md) (copied into `/app/ATTRIBUTION.md` in the Docker image).

---

## 2. Syncing & Managing Assets on Kubernetes (PersistentVolumeClaim)

Your Kubernetes PersistentVolumeClaim mounted at `/app/data` automatically supports three live-scanned folders:
- `/app/data/custom-tokens/` → Appears in the VTT **Kubernetes PVC Assets** token spawner (`/custom-tokens/*`)
- `/app/data/custom-props/` → Appears in the Creator **Map Prop Stamp** dropdown under **Custom PVC Props** (`/custom-props/*`)
- `/app/data/custom-tiles/` → Appears in the Creator **Ground Tile** selector under **Custom PVC Tiles** (`/custom-tiles/*`)
- `/app/data/.synced-asset-packs.json` → Idempotency marker so already-synced packs are skipped on pod restarts

### Three Ways to Sync CC0 / CC-BY Packs onto Your Kubernetes PVC
1. **One-Click VTT Button:** As Admin, open **🕯️ Table Ambiance -> 📂 Kubernetes PVC Assets** and click **☁️ Sync Free CC0/CC-BY Packs** (`POST /api/admin/sync-open-packs`).
2. **Automatic Pod Startup Sync:** Set env `HEARTHQUEST_AUTO_SYNC_PACKS=true` on the HearthQuest container. On startup, it pulls verified open packs into `/app/data/` in the background if not yet cached on the PVC.
3. **Kubernetes `initContainer` / CLI:** Run `npm run sync:packs` (executes `scripts/sync-open-asset-packs.ts` against `HEARTHQUEST_DATA_DIR`).

### Example Kubernetes Deployment & PVC YAML
```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: hearthquest-data
spec:
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 5Gi
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hearthquest
spec:
  replicas: 1
  template:
    spec:
      # Optional: pre-populate PVC before the app starts
      initContainers:
        - name: sync-open-assets
          image: ghcr.io/plexd281knilb/hearthquest:beta
          command: ["npm", "run", "sync:packs"]
          env:
            - name: HEARTHQUEST_DATA_DIR
              value: /app/data
          volumeMounts:
            - name: data
              mountPath: /app/data
      containers:
        - name: hearthquest
          image: ghcr.io/plexd281knilb/hearthquest:beta
          ports:
            - containerPort: 3000
            - containerPort: 3001
            - containerPort: 8000
          env:
            - name: HEARTHQUEST_DATA_DIR
              value: /app/data
            # Or let the running container auto-sync in the background:
            - name: HEARTHQUEST_AUTO_SYNC_PACKS
              value: "true"
          volumeMounts:
            - name: data
              mountPath: /app/data
      volumes:
        - name: data
          persistentVolumeClaim:
            claimName: hearthquest-data
```

---

## 3. External Asset Libraries Reference (Commercial-Safe vs. Personal Only)

Because HearthQuest includes a Print-on-Demand & starter kit storefront (`/store`), always separate open-licensed packs from personal Patreon packs:

### Commercial & Print-on-Demand Safe (CC0 / CC-BY)
| Library / Source | License | Best Used For | Link | Attribution Required? |
| :--- | :--- | :--- | :--- | :--- |
| **Kenney.nl (Game Assets)** | **CC0 1.0** | Clean top-down dungeon tiles, RPG props, furniture | [kenney.nl/assets](https://kenney.nl/assets) | No (CC0) |
| **Game-Icons.net** | **CC BY 3.0** | 4,100+ crisp vector SVGs for spells, monsters, props | [game-icons.net](https://game-icons.net/) | Yes (`ATTRIBUTION.md`) |
| **Dungeon Crawl Stone Soup (`rltiles`)** | **CC0 1.0** | Classic fantasy tiles, statues, monsters, items | [github.com/crawl/crawl](https://github.com/crawl/crawl/tree/master/crawl-ref/source/rltiles) | No (CC0) |
| **OpenGameArt CC0 & itch.io `#cc0`** | **CC0 1.0** | Top-down terrain tilesets, foliage, ruins, tokens | [opengameart.org](https://opengameart.org/art-search-advanced?field_art_licenses_tid%5B%5D=4) | Verify `CC0` tag |
| **Watabou Procedural Generators** | **MIT / CC0** | Regional cities, villages, and one-page dungeon SVGs | [watabou.itch.io](https://watabou.itch.io/) | Optional credit |

### Personal / Home-Tabletop Only (Keep Strictly in Your Private Kubernetes PVC)
- **Forgotten Adventures**, **2-Minute Tabletop**, **Crosshead**, **Caeora** — Free/standard tiers are **Personal Use Only**. Copy downloaded files into your private Kubernetes PVC (`/app/data/custom-tokens`, `/app/data/custom-props`, or `/app/data/custom-tiles`) or import locally with:
```bash
npm run import:assets -- --source "C:\Downloads\personal-pack" --target custom-tokens --license PERSONAL
```
*(Never bundle `PERSONAL` assets into `assets/` or commercial `/store` Print-on-Demand kits.)*
