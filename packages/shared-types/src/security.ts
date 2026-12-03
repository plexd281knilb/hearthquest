import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const CONFUSABLE_MAP: Record<string, string> = {
  "\u212A": "k",
  "\u017F": "s",
  "\u0131": "i",
  "\u0130": "i",
  "\u00DF": "ss",
  "\u1E9E": "ss",
  "\u0410": "a", "\u0430": "a",
  "\u0412": "b", "\u0432": "b",
  "\u0415": "e", "\u0435": "e",
  "\u0401": "e", "\u0451": "e",
  "\u0404": "e", "\u0454": "e",
  "\u041A": "k", "\u043A": "k",
  "\u041C": "m", "\u043C": "m",
  "\u041D": "h", "\u043D": "h",
  "\u041E": "o", "\u043E": "o",
  "\u0420": "p", "\u0440": "p",
  "\u0421": "c", "\u0441": "c",
  "\u0422": "t", "\u0442": "t",
  "\u0423": "y", "\u0443": "y",
  "\u0425": "x", "\u0445": "x",
  "\u0406": "i", "\u0456": "i",
  "\u0408": "j", "\u0458": "j",
  "\u0405": "s", "\u0455": "s",
  "\u0492": "f", "\u0493": "f",
  "\u04AE": "y", "\u04AF": "y",
  "\u04CF": "l",
  "\u03DC": "f", "\u03DD": "f",
  "\u0391": "a", "\u03B1": "a",
  "\u0392": "b", "\u03B2": "b",
  "\u0395": "e", "\u03B5": "e",
  "\u0396": "z", "\u03B6": "z",
  "\u0397": "n", "\u03B7": "n",
  "\u0399": "i", "\u03B9": "i",
  "\u039A": "k", "\u03BA": "k",
  "\u039C": "m", "\u03BC": "m",
  "\u039D": "v", "\u03BD": "v",
  "\u039F": "o", "\u03BF": "o",
  "\u03A1": "p", "\u03C1": "p",
  "\u03A4": "t", "\u03C4": "t",
  "\u03A5": "y", "\u03C5": "u",
  "\u03A7": "x", "\u03C7": "x",
};

const INVISIBLE_CONTROL_RE = /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;
const SAFE_HOST_RE = /^(?:[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*|\[[0-9a-fA-F:]+\])(?::\d{1,5})?$/;

const cachedRuntimeSecrets = new Map<string, string>();

export function getOrCreateRuntimeSecret(
  secretName: "signing" | "webhook" | "admin_pin" | "ai_bridge",
  envKeys: string[]
): string {
  for (const key of envKeys) {
    const val = (process.env[key] || "").trim();
    if (val) return val;
  }
  const existing = cachedRuntimeSecrets.get(secretName);
  if (existing) return existing;

  const baseDir =
    process.env.NODE_ENV === "test"
      ? path.join(process.cwd(), "data", ".test")
      : process.env.HEARTHQUEST_DATA_DIR || path.join(process.cwd(), "data");
  const secretFile = path.join(baseDir, `.hq-${secretName}.secret`);
  try {
    if (fs.existsSync(secretFile)) {
      const diskVal = fs.readFileSync(secretFile, "utf-8").trim();
      if (diskVal.length >= 16) {
        cachedRuntimeSecrets.set(secretName, diskVal);
        return diskVal;
      }
    }
    fs.mkdirSync(baseDir, { recursive: true });
    const generated =
      secretName === "admin_pin"
        ? String(crypto.randomInt(100000, 999999)) + crypto.randomBytes(6).toString("hex")
        : crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(secretFile, generated, { encoding: "utf-8", mode: 0o600 });
    cachedRuntimeSecrets.set(secretName, generated);
    return generated;
  } catch {
    const ephemeral = crypto.randomBytes(32).toString("hex");
    cachedRuntimeSecrets.set(secretName, ephemeral);
    return ephemeral;
  }
}

export function constantTimeEquals(a: string, b: string): boolean {
  const key = crypto.createHash("sha256").update("hearthquest-ct-cmp").digest();
  const macA = crypto.createHmac("sha256", key).update(String(a || ""), "utf8").digest();
  const macB = crypto.createHmac("sha256", key).update(String(b || ""), "utf8").digest();
  return crypto.timingSafeEqual(macA, macB);
}

export function escapeHtml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function stripInvisibleControls(raw: unknown): string {
  return String(raw ?? "").replace(INVISIBLE_CONTROL_RE, "").trim();
}

export function canonicalizeIdentifier(raw: unknown): string {
  const nfkc = stripInvisibleControls(raw).normalize("NFKC");
  let mapped = "";
  for (const ch of nfkc) {
    mapped += CONFUSABLE_MAP[ch] ?? ch;
  }
  return mapped
    .normalize("NFKD")
    .replace(/[\u0300-\u036F]/g, "")
    .toLowerCase()
    .trim();
}

export function validateDisplayName(
  raw: unknown,
  fallback: string = "Adventurer",
  maxLen: number = 64
): string {
  const str = String(raw ?? "");
  const cleaned = str.replace(INVISIBLE_CONTROL_RE, "").trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, maxLen);
}

export function secureRandomId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${crypto.randomBytes(6).toString("hex")}`;
}

export function sanitizeHttpUrl(raw: unknown, defaultOrigin?: string): string {
  const s = stripInvisibleControls(raw);
  if (!s) return "";
  try {
    const parsed = defaultOrigin ? new URL(s, defaultOrigin) : new URL(s);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
}

export function isSafeServiceProbeUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(String(rawUrl || "").trim());
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (
      host === "metadata.google.internal" ||
      host === "169.254.169.254" ||
      host.startsWith("169.254.")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function sanitizeSvgContent(svg: string): string {
  return String(svg || "")
    .replace(/<!DOCTYPE\b[^>]*>/gi, "")
    .replace(/<!ENTITY\b[^>]*>/gi, "")
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<foreignObject\b[^<]*(?:(?!<\/foreignObject>)<[^<]*)*<\/foreignObject>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(?:href|xlink:href)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[^"']*\1/gi, "$1#$1");
}

export function getSafeRequestOrigin(
  headers: Record<string, string | string[] | undefined>,
  fallbackPort: number,
  envPublicUrl?: string
): string {
  const configured = stripInvisibleControls(envPublicUrl);
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return `${parsed.protocol}//${parsed.host}`;
      }
    } catch {
      // ignore invalid env URL
    }
  }
  const protoHeader = String(headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  const safeProto = protoHeader === "https" ? "https" : "http";
  const rawHost = String(headers["x-forwarded-host"] || headers.host || `localhost:${fallbackPort}`)
    .split(",")[0]
    .trim();
  const safeHost = SAFE_HOST_RE.test(rawHost) ? rawHost : `localhost:${fallbackPort}`;
  return `${safeProto}://${safeHost}`;
}

export function safeParseRequestUrl(rawUrl: string | undefined, hostHeader: string | string[] | undefined, fallbackPort: number): URL {
  const rawHost = String(Array.isArray(hostHeader) ? hostHeader[0] : hostHeader || "").split(",")[0].trim();
  const safeHost = SAFE_HOST_RE.test(rawHost) ? rawHost : `localhost:${fallbackPort}`;
  try {
    return new URL(rawUrl || "/", `http://${safeHost}`);
  } catch {
    return new URL("/", `http://${safeHost}`);
  }
}

const rateBuckets = new Map<string, number[]>();

export function checkHearthQuestRateLimit(
  bucket: string,
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const composite = `${bucket}:${canonicalizeIdentifier(key) || "anon"}`;
  if (rateBuckets.size > 5000) {
    for (const [k, stamps] of rateBuckets.entries()) {
      const active = stamps.filter((t) => now - t < windowMs);
      if (active.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, active);
    }
  }
  const existing = (rateBuckets.get(composite) || []).filter((t) => now - t < windowMs);
  if (existing.length >= maxRequests) {
    rateBuckets.set(composite, existing);
    return false;
  }
  existing.push(now);
  rateBuckets.set(composite, existing);
  return true;
}

export function getOrCreateAiBridgeSecret(): string {
  return getOrCreateRuntimeSecret("ai_bridge", [
    "HEARTHQUEST_AI_BRIDGE_TOKEN",
    "HEARTHQUEST_LICENSE_SECRET",
  ]);
}

function getSecretEncryptionKey(): Buffer {
  const baseSecret = getOrCreateRuntimeSecret("signing", [
    "HEARTHQUEST_LICENSE_SECRET",
    "STRIPE_WEBHOOK_SECRET",
  ]);
  return crypto.createHash("sha256").update(`${baseSecret}:secret-at-rest-v1`).digest();
}

export function encryptSecretAtRest(plaintext: string): string {
  const raw = String(plaintext || "").trim();
  if (!raw) return "";
  if (raw.startsWith("enc:v1:")) return raw;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getSecretEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(raw, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:v1:${iv.toString("base64url")}.${tag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

export function decryptSecretAtRest(stored: string): string {
  const raw = String(stored || "").trim();
  if (!raw) return "";
  if (!raw.startsWith("enc:v1:")) return raw;
  try {
    const parts = raw.slice("enc:v1:".length).split(".");
    if (parts.length !== 3) return "";
    const iv = Buffer.from(parts[0], "base64url");
    const tag = Buffer.from(parts[1], "base64url");
    const payload = Buffer.from(parts[2], "base64url");
    const decipher = crypto.createDecipheriv("aes-256-gcm", getSecretEncryptionKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(payload), decipher.final()]).toString("utf8");
  } catch {
    return "";
  }
}

export function applyStandardSecurityHeaders(res: {
  setHeader(name: string, value: string): unknown;
}): void {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), geolocation=(), payment=()");
}

export function isHttpsRequest(headers: Record<string, string | string[] | undefined>): boolean {
  const rawProto = headers["x-forwarded-proto"];
  const firstProto = String(Array.isArray(rawProto) ? rawProto[0] : rawProto || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (firstProto === "https") return true;
  const publicUrl = (process.env.HEARTHQUEST_PUBLIC_URL || "").trim().toLowerCase();
  return publicUrl.startsWith("https://");
}

export function buildSecureCookie(
  name: string,
  value: string,
  opts: {
    maxAge: number;
    httpOnly?: boolean;
    sameSite?: "Lax" | "Strict" | "None";
    path?: string;
    secure?: boolean;
  }
): string {
  const encodedVal = value === "" ? "" : encodeURIComponent(value);
  const parts = [
    `${name}=${encodedVal}`,
    `Path=${opts.path || "/"}`,
    ...(opts.httpOnly !== false ? ["HttpOnly"] : []),
    `SameSite=${opts.sameSite || "Lax"}`,
    `Max-Age=${opts.maxAge}`,
    ...(opts.secure ? ["Secure"] : []),
  ];
  return parts.join("; ");
}

export function formatFriendlyUiError(
  rawError: unknown,
  fallback: string = "Something unexpected interrupted that action. Refresh the page and try again."
): string {
  const raw = stripInvisibleControls(
    rawError instanceof Error ? rawError.message : rawError
  );
  if (!raw) return fallback;
  const lower = raw.toLowerCase();

  if (
    lower.includes("econnrefused") ||
    lower.includes("enotfound") ||
    lower.includes("etimedout") ||
    lower.includes("failed to fetch") ||
    lower.includes("networkerror") ||
    lower.includes("fetch failed")
  ) {
    return "Could not reach the HearthQuest server. Check your connection and try again.";
  }
  if (lower.includes("sqlite_busy") || lower.includes("database is locked")) {
    return "The quest ledger is busy saving another turn. Wait a moment and try again.";
  }
  if (
    lower.includes("unauthorized") ||
    lower.includes("invalid pin") ||
    lower.includes("session expired") ||
    lower.includes("http 401")
  ) {
    return "Your session or PIN expired. Re-enter the room PIN and try again.";
  }
  if (lower.includes("forbidden") || lower.includes("csrf") || lower.includes("http 403")) {
    return "That action is blocked for your current role or session. Refresh the page and try again.";
  }
  if (lower.includes("rate limit") || lower.includes("too many requests") || lower.includes("http 429")) {
    return "Too many requests sent at once. Pause for a few seconds and try again.";
  }
  if (lower.includes("not found") || lower.includes("http 404")) {
    return "We could not find that room or quest resource. Double-check the link and try again.";
  }
  if (lower.includes("too large") || lower.includes("http 413")) {
    return "That upload is larger than the allowed limit. Choose a smaller file and try again.";
  }
  if (
    raw.includes("\n    at ") ||
    lower.startsWith("syntaxerror") ||
    lower.startsWith("typeerror") ||
    lower.startsWith("referenceerror")
  ) {
    return fallback;
  }

  return raw.replace(/\s+/g, " ").slice(0, 200);
}

export function renderHearthQuestErrorPageHtml(opts: {
  statusCode: number;
  title: string;
  subtitle: string;
  homeHref?: string;
  homeLabel?: string;
}): string {
  const statusCode = Number.isFinite(opts.statusCode) ? Math.floor(opts.statusCode) : 404;
  const title = escapeHtml(opts.title || "Page Not Found");
  const subtitle = escapeHtml(
    opts.subtitle || "That quest scroll does not exist at this address."
  );
  const rawHomeHref = stripInvisibleControls(opts.homeHref || "/");
  const safeHref =
    rawHomeHref.startsWith("/") && !rawHomeHref.startsWith("//")
      ? rawHomeHref
      : sanitizeHttpUrl(rawHomeHref) || "/";
  const homeLabel = escapeHtml(opts.homeLabel || "Return to HearthQuest");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${statusCode} • ${title} — HearthQuest</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
          }
        }
      }
    };
  </script>
  <style>
    :root { --radius: 0.5rem; }
    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background-color: #090d16;
      color: #f8fafc;
      overflow-x: clip;
    }
    h1, h2 { text-wrap: balance; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>
<body class="min-h-screen flex items-center justify-center p-4">
  <main class="max-w-md w-full bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl text-center space-y-4">
    <div class="w-12 h-12 mx-auto rounded-lg bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400">
      <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M12 8v4"/>
        <path d="M12 16h.01"/>
      </svg>
    </div>
    <p class="font-mono text-xs font-bold uppercase tracking-widest text-amber-400 tabular-nums">HTTP ${statusCode}</p>
    <h1 class="text-xl font-extrabold text-slate-100">${title}</h1>
    <p class="text-sm text-slate-300 leading-relaxed">${subtitle}</p>
    <div class="pt-2 flex flex-wrap items-center justify-center gap-2.5">
      <a href="${escapeHtml(safeHref)}" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
        ${homeLabel}
      </a>
      <button type="button" onclick="window.location.reload()" class="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400">
        Try Again
      </button>
    </div>
  </main>
</body>
</html>`;
}

