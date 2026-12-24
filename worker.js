const ALLOWED_HOSTS = new Set([
  "pvtk-web.vanoheduardo8.workers.dev",
  "giing.mobie.in",
  "www.giing.mobie.in",
  "xtgem.com",
  "www.xtgem.com",
  "127.0.0.1",
  "localhost",
]);

const PUBLIC_ALLOW_PREFIX = [
  "/assets/packs/",
  "/assets/tiles/",
  "/assets/common/",
  "/assets/ani/",
  "/assets/ani_packs/",
  "/assets/audio/",
  "/assets/logo/",
  "/assets/res/",
  "/assets/meta/",
  "/assets/data/",
];

const PUBLIC_ALLOW_EXACT = new Set([
  "/",
  "/index.html",
  "/game.js",
  "/game3d.js",
  "/three.min.js",
  "/patcher.js",
  "/style.css",
  "/manifest.json",
  "/sw.js",
  "/preview.html",
  "/preview_all.html",
  "/npc_studio_3d.html",
  "/npc_blueprints.html",
]);

const BLOCKED_PATTERNS = [
  /\.\./,
  /%2e%2e/i,
  /\.py$/i,
  /\.log$/i,
  /\.env/i,
  /wrangler\.json/i,
  /worker\.js$/i,
  /\.git/i,
  /security_logs/i,
  /structure_audit\.json$/i,
  /ota_url\.txt$/i,
  /report_url\.txt$/i,
];

const ipHits = new Map();

function hostAllowed(urlStr) {
  if (!urlStr) return true;
  try {
    const h = new URL(urlStr).hostname.toLowerCase();
    if (ALLOWED_HOSTS.has(h)) return true;
    return h.endsWith(".xtgem.com") || h.endsWith(".giing.mobie.in");
  } catch {
    return false;
  }
}

function pathAllowed(path) {
  if (PUBLIC_ALLOW_EXACT.has(path)) return true;
  return PUBLIC_ALLOW_PREFIX.some((p) => path.startsWith(p));
}

function checkRateLimit(ip, limit = 240, windowMs = 60000) {
  const now = Date.now();
  const rec = ipHits.get(ip) || { count: 0, start: now };
  if (now - rec.start > windowMs) {
    rec.count = 1;
    rec.start = now;
  } else {
    rec.count += 1;
  }
  ipHits.set(ip, rec);
  return rec.count <= limit;
}

async function signHmac(secret, payload) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const ip = request.headers.get("CF-Connecting-IP") || "local";
    const origin = request.headers.get("Origin") || "";
    const referer = request.headers.get("Referer") || "";

    if (request.method !== "GET" && request.method !== "HEAD" && request.method !== "OPTIONS") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    if (BLOCKED_PATTERNS.some((rx) => rx.test(path))) {
      return new Response("Forbidden", { status: 403 });
    }
    if (!checkRateLimit(ip)) {
      return new Response("Too Many Requests", { status: 429 });
    }
    if (origin && !hostAllowed(origin)) {
      return new Response("Origin Denied", { status: 403 });
    }
    if (path.startsWith("/assets/") && referer && !hostAllowed(referer)) {
      return new Response("Hotlink Denied", { status: 403 });
    }

    if (path === "/api/session") {
      const secret = env.GAME_SECRET || "pvtk-giing-edge-secret-set-in-cf-dashboard";
      const ts = Math.floor(Date.now() / 1000);
      const sig = await signHmac(secret, `${ip}:${ts}`);
      return new Response(JSON.stringify({ ok: true, ts, token: `${ts}.${sig.slice(0, 32)}` }), {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
          "Access-Control-Allow-Origin": origin && hostAllowed(origin) ? origin : "https://giing.mobie.in",
        },
      });
    }

    if (!pathAllowed(path)) {
      return new Response("Not Found", { status: 404 });
    }

    const resp = await env.ASSETS.fetch(request);
    const headers = new Headers(resp.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    headers.set(
      "Content-Security-Policy",
      "default-src 'self' https://pvtk-web.vanoheduardo8.workers.dev; " +
      "img-src 'self' data: blob: https://pvtk-web.vanoheduardo8.workers.dev; " +
      "media-src 'self' blob: https://pvtk-web.vanoheduardo8.workers.dev; " +
      "style-src 'self' 'unsafe-inline' https://pvtk-web.vanoheduardo8.workers.dev; " +
      "script-src 'self' 'unsafe-inline' https://pvtk-web.vanoheduardo8.workers.dev; " +
      "connect-src 'self' http://127.0.0.1:* http://localhost:* https://pvtk-web.vanoheduardo8.workers.dev; " +
      "frame-ancestors 'self' https://giing.mobie.in https://*.giing.mobie.in https://xtgem.com https://*.xtgem.com http://127.0.0.1:* http://localhost:*;"
    );
    if (origin && hostAllowed(origin)) {
      headers.set("Access-Control-Allow-Origin", origin);
      headers.set("Vary", "Origin");
    }
    return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers });
  },
};
