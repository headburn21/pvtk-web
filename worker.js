const ALLOWED_HOSTS = new Set([
  "pvtk-web.vanoheduardo8.workers.dev",
  "giing.mobie.in",
  "www.giing.mobie.in",
  "xtgem.com",
  "www.xtgem.com",
  "127.0.0.1",
  "localhost",
]);

const BLOCKED_PATTERNS = [
  /\.\./,
  /\.py$/i,
  /\.env/i,
  /wrangler\.json/i,
  /worker\.js$/i,
  /\.git/i,
  /\/security_logs/i,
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

function checkRateLimit(ip, limit = 180, windowMs = 60000) {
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

async function signToken(secret, payload) {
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

    // 1. Blokir path sensitif & path traversal
    if (BLOCKED_PATTERNS.some((rx) => rx.test(path))) {
      return new Response("Forbidden", { status: 403 });
    }

    // 2. Rate limiting per IP
    if (!checkRateLimit(ip)) {
      return new Response("Too Many Requests", { status: 429 });
    }

    // 3. Validasi Origin & Anti-Hotlink Referer untuk aset game
    if (origin && !hostAllowed(origin)) {
      return new Response("Origin Denied", { status: 403 });
    }
    if (path.startsWith("/assets/") && referer && !hostAllowed(referer)) {
      return new Response("Asset Hotlink Denied", { status: 403 });
    }

    // 4. Endpoint sesi bertanda tangan HMAC untuk koneksi klien
    if (path === "/api/session") {
      const secret = env.GAME_SECRET || "pvtk-giing-local-secret-change-in-cf";
      const ts = Math.floor(Date.now() / 1000);
      const data = `${ip}:${ts}`;
      const sig = await signToken(secret, data);
      return new Response(JSON.stringify({ ok: true, ts, token: `${ts}.${sig.slice(0, 32)}` }), {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
          "Access-Control-Allow-Origin": origin && hostAllowed(origin) ? origin : "https://giing.mobie.in",
        },
      });
    }

    // 5. Layani file statis + pasang Security Headers ketat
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
