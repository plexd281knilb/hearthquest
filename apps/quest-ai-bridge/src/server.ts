import http from "node:http";
import {
  applyStandardSecurityHeaders,
  checkHearthQuestRateLimit,
  constantTimeEquals,
  getBuildMetadata,
  getOrCreateAiBridgeSecret,
} from "@hearthquest/shared-types";
import { createStarterFamilySession } from "@hearthquest/srd-rules";
import { generateGmCoPilotWhisper, probeRtx3080Health } from "./index";

const PORT = Number(process.env.PORT_AI || process.env.PORT || 8000);

function getAllowedCorsOrigins(): Set<string> {
  const defaults = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
  ];
  const extra = (process.env.HEARTHQUEST_AI_ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return new Set([...defaults, ...extra]);
}

function isLoopbackIp(rawIp: string): boolean {
  return rawIp === "127.0.0.1" || rawIp === "::1" || rawIp === "::ffff:127.0.0.1";
}

function extractAiBridgeToken(req: http.IncomingMessage): string {
  const authHeader = String(req.headers.authorization || "");
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice("Bearer ".length).trim();
  }
  const tokenHeader = req.headers["x-hearthquest-ai-token"];
  return typeof tokenHeader === "string" ? tokenHeader.trim() : "";
}

const server = http.createServer(async (req, res) => {
  applyStandardSecurityHeaders(res);

  const requestOrigin = typeof req.headers.origin === "string" ? req.headers.origin.trim() : "";
  if (requestOrigin && getAllowedCorsOrigins().has(requestOrigin)) {
    res.setHeader("Access-Control-Allow-Origin", requestOrigin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-HearthQuest-AI-Token"
  );

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === "/api/health" && req.method === "GET") {
    const health = await probeRtx3080Health();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        ok: true,
        service: "quest-ai-bridge",
        build: getBuildMetadata(),
        ...health,
      })
    );
    return;
  }

  if (req.url === "/api/copilot/whisper" && req.method === "POST") {
    const clientIp = req.socket?.remoteAddress || "local";
    if (!checkHearthQuestRateLimit("ai_whisper", clientIp, 30, 60_000)) {
      res.writeHead(429, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "Too many AI Co-Pilot requests" }));
      return;
    }
    const requireAuth =
      !isLoopbackIp(clientIp) ||
      process.env.HEARTHQUEST_AI_REQUIRE_AUTH === "true" ||
      Boolean((process.env.HEARTHQUEST_AI_BRIDGE_TOKEN || "").trim());
    if (requireAuth) {
      const providedToken = extractAiBridgeToken(req);
      if (!providedToken || !constantTimeEquals(providedToken, getOrCreateAiBridgeSecret())) {
        res.writeHead(401, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "Unauthorized AI Bridge request" }));
        return;
      }
    }
    let body = "";
    let totalBytes = 0;
    let aborted = false;
    const MAX_BODY_BYTES = 1_048_576;
    req.on("error", () => {
      if (!aborted) {
        aborted = true;
        if (!res.headersSent) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: false, error: "Request stream error" }));
        }
      }
    });
    req.on("data", (chunk: Buffer | string) => {
      if (aborted) return;
      totalBytes += Buffer.isBuffer(chunk) ? chunk.length : Buffer.byteLength(chunk);
      if (totalBytes > MAX_BODY_BYTES) {
        aborted = true;
        res.writeHead(413, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "Request payload too large" }));
        req.destroy();
        return;
      }
      body += chunk;
    });
    req.on("end", async () => {
      if (aborted) return;
      try {
        const parsed = JSON.parse(body || "{}");
        const session = parsed.session || createStarterFamilySession();
        const whisper = await generateGmCoPilotWhisper({
          question: parsed.question || "Can we bribe the goblin with a cookie?",
          session,
        });
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true, whisper }));
      } catch (err: any) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: err?.message || "Invalid request" }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: false, error: "Route not found" }));
});

server.requestTimeout = 30_000;
server.headersTimeout = 15_000;
server.keepAliveTimeout = 5_000;

if (process.env.NODE_ENV !== "test") {
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`[quest-ai-bridge] RTX 3080 & Cloud Failover Router listening on http://0.0.0.0:${PORT}`);
  });
}

export { server };
