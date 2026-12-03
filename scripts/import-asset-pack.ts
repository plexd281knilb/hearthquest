import fs from "node:fs";
import path from "node:path";
import { sanitizeSvgContent } from "@hearthquest/shared-types";

export type ImportTargetFolder =
  | "custom-tokens"
  | "map-props"
  | "tiles"
  | "heroes"
  | "monsters"
  | "traps";

export interface ImportAssetPackOptions {
  sourceDir: string;
  rootDir?: string;
  target?: ImportTargetFolder;
  license?: "CC0" | "CC-BY" | "PERSONAL";
  credit?: string;
  dryRun?: boolean;
  maxBytes?: number;
}

export interface ImportAssetPackResult {
  copied: string[];
  skipped: { file: string; reason: string }[];
  targetDir: string;
  attributionUpdated: boolean;
}

const ALLOWED_EXTS = new Set([".svg", ".png", ".webp"]);
const DEFAULT_MAX_BYTES = 2 * 1024 * 1024; // 2 MB per asset

const TARGET_DIR_MAP: Record<ImportTargetFolder, string> = {
  "custom-tokens": path.join("data", "custom-tokens"),
  "map-props": path.join("assets", "map-props"),
  tiles: path.join("assets", "tiles"),
  heroes: path.join("assets", "tokens", "heroes"),
  monsters: path.join("assets", "tokens", "monsters"),
  traps: path.join("assets", "traps"),
};

/**
 * Normalizes any filename base into safe lowercase kebab-case without path traversal chars.
 */
export function normalizeAssetSlug(rawBase: string): string {
  const cleaned = rawBase
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "imported-asset";
}

function walkSourceFiles(dir: string, acc: string[] = []): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkSourceFiles(full, acc);
    } else if (entry.isFile()) {
      acc.push(full);
    }
  }
  return acc;
}

/**
 * Safely imports and sanitizes a local folder of SVG/PNG/WebP assets into HearthQuest.
 */
export function importAssetPack(options: ImportAssetPackOptions): ImportAssetPackResult {
  const rootDir = path.resolve(options.rootDir || process.cwd());
  const sourceDir = path.resolve(options.sourceDir);
  if (!fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory()) {
    throw new Error(`Source directory does not exist: ${sourceDir}`);
  }

  const targetKey: ImportTargetFolder = options.target || "custom-tokens";
  if (!Object.hasOwn(TARGET_DIR_MAP, targetKey)) {
    throw new Error(`Unsupported target folder: ${String(targetKey)}`);
  }

  if (options.license === "PERSONAL" && targetKey !== "custom-tokens") {
    throw new Error("PERSONAL licensed packs can only be imported into custom-tokens (never public assets/).");
  }

  const targetDir = path.resolve(rootDir, TARGET_DIR_MAP[targetKey]);
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_BYTES;
  const files = walkSourceFiles(sourceDir);
  const copied: string[] = [];
  const skipped: { file: string; reason: string }[] = [];

  if (!options.dryRun) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const usedNames = new Set<string>();
  for (const srcPath of files) {
    const ext = path.extname(srcPath).toLowerCase();
    const rel = path.relative(sourceDir, srcPath);
    if (!ALLOWED_EXTS.has(ext)) {
      skipped.push({ file: rel, reason: `Unsupported extension (${ext || "none"})` });
      continue;
    }

    const stat = fs.lstatSync(srcPath);
    if (stat.isSymbolicLink() || stat.size <= 0 || stat.size > maxBytes) {
      skipped.push({ file: rel, reason: `Invalid size (${stat.size} bytes)` });
      continue;
    }

    const baseSlug = normalizeAssetSlug(path.basename(srcPath, ext));
    let destName = `${baseSlug}${ext}`;
    let counter = 2;
    while (usedNames.has(destName)) {
      destName = `${baseSlug}-${counter}${ext}`;
      counter++;
    }
    usedNames.add(destName);

    const destPath = path.resolve(targetDir, destName);
    if (!destPath.startsWith(targetDir + path.sep)) {
      skipped.push({ file: rel, reason: "Path traversal check failed" });
      continue;
    }

    if (ext === ".svg") {
      const rawSvg = fs.readFileSync(srcPath, "utf8");
      if (!rawSvg.toLowerCase().includes("<svg")) {
        skipped.push({ file: rel, reason: "Missing <svg> root tag" });
        continue;
      }
      const cleanSvg = sanitizeSvgContent(rawSvg);
      if (!options.dryRun) {
        fs.writeFileSync(destPath, cleanSvg.trim() + "\n", "utf8");
      }
    } else if (!options.dryRun) {
      fs.copyFileSync(srcPath, destPath);
    }

    copied.push(destName);
  }

  let attributionUpdated = false;
  if (!options.dryRun && copied.length > 0 && options.credit?.trim()) {
    const attrPath = path.resolve(rootDir, "ATTRIBUTION.md");
    const licenseLabel = options.license || "CC-BY";
    const line = `- **${options.credit.trim()}** (${licenseLabel}) — ${copied.length} asset(s) imported into \`${TARGET_DIR_MAP[targetKey]}\`\n`;
    if (!fs.existsSync(attrPath)) {
      fs.writeFileSync(attrPath, `# Third-Party Asset Attribution\n\n${line}`, "utf8");
    } else {
      fs.appendFileSync(attrPath, line, "utf8");
    }
    attributionUpdated = true;
  }

  return { copied, skipped, targetDir, attributionUpdated };
}

function parseCliArgs(argv: string[]): ImportAssetPackOptions {
  const args = new Map<string, string | boolean>();
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--dry-run") {
      args.set("dryRun", true);
    } else if (token.startsWith("--") && i + 1 < argv.length) {
      args.set(token.slice(2), argv[++i]);
    }
  }
  const sourceDir = String(args.get("source") || "");
  if (!sourceDir) {
    throw new Error(
      "Usage: npm run import:assets -- --source <dir> [--target custom-tokens|map-props|tiles|heroes|monsters|traps] [--license CC0|CC-BY|PERSONAL] [--credit \"Author\"] [--dry-run]"
    );
  }
  const target = (args.get("target") as ImportTargetFolder | undefined) || "custom-tokens";
  const license = (args.get("license") as "CC0" | "CC-BY" | "PERSONAL" | undefined) || "CC0";
  const credit = typeof args.get("credit") === "string" ? String(args.get("credit")) : undefined;
  return {
    sourceDir,
    target,
    license,
    credit,
    dryRun: Boolean(args.get("dryRun")),
  };
}

const isDirectRun =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  path.resolve(process.argv[1]).endsWith("import-asset-pack.ts");

if (isDirectRun) {
  try {
    const parsed = parseCliArgs(process.argv.slice(2));
    const res = importAssetPack(parsed);
    console.log(
      `${parsed.dryRun ? "[DRY-RUN] " : ""}Imported ${res.copied.length} asset(s) into ${res.targetDir} (${res.skipped.length} skipped).`
    );
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
