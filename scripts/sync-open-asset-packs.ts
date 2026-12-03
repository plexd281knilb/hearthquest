import path from "node:path";
import { syncOpenAssetPacksToDataDir } from "../apps/quest-vtt/src/open-pack-sync";

async function main() {
  const args = process.argv.slice(2);
  const bundleBuiltin = args.includes("--bundle-builtin");
  const force = args.includes("--force");
  const rootDir = path.resolve(__dirname, "..");

  const res = await syncOpenAssetPacksToDataDir({
    bundleBuiltinRoot: bundleBuiltin ? rootDir : undefined,
    force,
  });

  console.log(
    `[OPEN-PACKS] ${bundleBuiltin ? "Bundled built-in assets" : `Synced PVC (${res.dataDir})`}: ` +
      `${res.downloadedCount} file(s), synced=[${res.syncedPacks.join(", ")}], skipped=[${res.skippedPacks.join(", ")}]`
  );
  if (res.errors.length > 0) {
    console.error("[OPEN-PACKS] Errors:", res.errors);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("[OPEN-PACKS] Fatal error:", err);
  process.exit(1);
});
