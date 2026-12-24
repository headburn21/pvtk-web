#!/usr/bin/env python3
"""
PVTK Localhost Security AI Sentinel (Termux, Zero-Dependency)
- Melayani game lokal di http://127.0.0.1:8787
- Dashboard Keamanan AI di http://127.0.0.1:8787/security-ai?key=<ADMIN_KEY>
"""
import hashlib
import hmac
import http.server
import json
import math
import os
import re
import secrets
import socketserver
import threading
import time
import urllib.parse
import urllib.request
from collections import deque
from pathlib import Path

ROOT = Path.home() / "pvtk_web"
LOG_DIR = ROOT / "security_logs"
LOG_DIR.mkdir(exist_ok=True)
KEY_FILE = LOG_DIR / "guard_secrets.json"
HOST = "127.0.0.1"
PORT = 8787
LOCAL_LLM_URL = "http://127.0.0.1:8081/v1/chat/completions"

WATCH_FILES = ["index.html", "game.js", "style.css", "worker.js", "assets/data/asset_manifest.json"]
ATTACK_RX = re.compile(r"(\.\./|<script|javascript:|union\s+select|drop\s+table|\$\{|\x00)", re.I)


def load_or_create_secrets():
    if KEY_FILE.is_file():
        return json.loads(KEY_FILE.read_text(encoding="utf-8"))
    sec = {"admin_key": secrets.token_hex(16), "hmac_secret": secrets.token_hex(24)}
    KEY_FILE.write_text(json.dumps(sec, indent=2), encoding="utf-8")
    os.chmod(KEY_FILE, 0o600)
    return sec


SECRETS = load_or_create_secrets()


class SecurityAIEngine:
    def __init__(self):
        self.lock = threading.Lock()
        self.baseline = {}
        self.tampered = []
        self.incidents = deque(maxlen=200)
        self.req_windows = {}
        self.banned_until = {}
        self.player_hist = {}  # player -> {last_x, last_y, last_t, last_copper, intervals: deque}
        self.build_baseline()

    def sha256(self, p: Path):
        h = hashlib.sha256()
        with p.open("rb") as f:
            for chunk in iter(lambda: f.read(65536), b""):
                h.update(chunk)
        return h.hexdigest()

    def build_baseline(self):
        with self.lock:
            self.baseline = {}
            for rel in WATCH_FILES:
                p = ROOT / rel
                if p.is_file():
                    self.baseline[rel] = self.sha256(p)

    def check_integrity(self):
        alerts = []
        with self.lock:
            for rel, orig in self.baseline.items():
                p = ROOT / rel
                if not p.is_file():
                    alerts.append(f"HILANG: {rel}")
                elif self.sha256(p) != orig:
                    alerts.append(f"DIUBAH: {rel}")
            self.tampered = alerts
        if alerts:
            self.log_incident("INTEGRITY", "localhost", 95, "; ".join(alerts))

    def log_incident(self, kind: str, source: str, score: int, detail: str):
        entry = {
            "ts": time.strftime("%Y-%m-%d %H:%M:%S"),
            "kind": kind,
            "source": source,
            "risk_score": score,
            "action": "BAN" if score >= 80 else ("BLOCK" if score >= 50 else "WARN"),
            "detail": detail,
        }
        with self.lock:
            self.incidents.appendleft(entry)
        with (LOG_DIR / "incidents.jsonl").open("a", encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
        if score >= 70:
            threading.Thread(target=self.optional_local_llm_triage, args=(entry,), daemon=True).start()

    def optional_local_llm_triage(self, entry):
        """Opsional: kirim ringkasan ke llama-server lokal jika aktif di 127.0.0.1:8081."""
        try:
            body = json.dumps({
                "model": "local",
                "messages": [
                    {"role": "system", "content": "Kamu analis keamanan game lokal. Jawab 1 kalimat singkat rekomendasi mitigasi."},
                    {"role": "user", "content": json.dumps(entry)},
                ],
                "max_tokens": 60,
            }).encode("utf-8")
            req = urllib.request.Request(LOCAL_LLM_URL, data=body, headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=2.5) as r:
                res = json.loads(r.read().decode("utf-8"))
                note = res["choices"][0]["message"]["content"].strip()
                with (LOG_DIR / "ai_triage.log").open("a", encoding="utf-8") as f:
                    f.write(f"[{entry['ts']}] {entry['kind']} -> {note}\n")
        except Exception:
            pass

    def inspect_request(self, ip: str, path: str, body: str = "") -> tuple:
        now = time.time()
        with self.lock:
            if self.banned_until.get(ip, 0) > now:
                return False, 100, "IP dalam masa karantina"
            win = self.req_windows.setdefault(ip, deque())
            win.append(now)
            while win and now - win[0] > 10:
                win.popleft()
            rps = len(win)

        if ATTACK_RX.search(path) or ATTACK_RX.search(body):
            self.banned_until[ip] = now + 300
            self.log_incident("PAYLOAD_ATTACK", ip, 90, f"Pola berbahaya di {path}")
            return False, 90, "Payload ditolak Security AI"

        if rps > 120:
            self.banned_until[ip] = now + 120
            self.log_incident("FLOOD_DDOS", ip, 85, f"Lonjakan {rps} req/10dtk")
            return False, 85, "Rate limit terlampaui"

        return True, 0, "OK"

    def evaluate_game_event(self, ip: str, ev: dict) -> dict:
        """Skoring AI anti-cheat: speedhack, stat injection, & Z-score interval aksi."""
        now = time.time()
        pid = str(ev.get("player", "guest"))
        score = 0
        reasons = []

        # Cek batas masuk akal stat game
        if ev.get("vip", 0) > 15 or ev.get("level", 1) > 200:
            score += 65
            reasons.append("Level/VIP melebihi batas server")
        if ev.get("hp", 0) > 5000000 or ev.get("atk", 0) > 500000:
            score += 60
            reasons.append("Anomali stat HP/ATK ekstrem")

        with self.lock:
            st = self.player_hist.setdefault(
                pid, {"x": ev.get("gx", 15), "y": ev.get("gy", 15), "t": now, "copper": ev.get("copper", 0), "dt": deque(maxlen=25)}
            )
            dt = max(0.05, now - st["t"])
            dist = math.hypot(ev.get("gx", st["x"]) - st["x"], ev.get("gy", st["y"]) - st["y"])
            # Speedhack check (maks ~12 tile/detik di luar teleport resmi)
            if ev.get("type") == "move" and dist / dt > 14 and dist > 6:
                score += 55
                reasons.append(f"Speed/Teleport anomali ({dist:.1f} tile/{dt:.2f}s)")

            # Lonjakan mata uang tak wajar tanpa GM flag
            dc = ev.get("copper", st["copper"]) - st["copper"]
            if dc > 2000000 and not ev.get("gm_verified"):
                score += 70
                reasons.append(f"Lonjakan Copper tak wajar (+{dc})")

            # Z-score spam bot (interval aksi terlalu seragam / super cepat)
            st["dt"].append(dt)
            if len(st["dt"]) >= 12:
                mean = sum(st["dt"]) / len(st["dt"])
                var = sum((x - mean) ** 2 for x in st["dt"]) / len(st["dt"])
                std = math.sqrt(var)
                if mean < 0.12 and std < 0.02:
                    score += 45
                    reasons.append(f"Pola bot/macro terdeteksi (mean={mean:.3f}s)")

            st.update({"x": ev.get("gx", st["x"]), "y": ev.get("gy", st["y"]), "t": now, "copper": ev.get("copper", st["copper"])})

        verdict = "ALLOW"
        if score >= 80:
            verdict = "BAN"
            self.banned_until[ip] = now + 300
        elif score >= 50:
            verdict = "BLOCK"
        elif score > 0:
            verdict = "WARN"

        if score > 0:
            self.log_incident("ANTICHEAT_AI", f"{pid}@{ip}", score, "; ".join(reasons))
        return {"ok": verdict in ("ALLOW", "WARN"), "verdict": verdict, "risk_score": score, "reasons": reasons}


AI = SecurityAIEngine()


def integrity_loop():
    while True:
        time.sleep(5)
        AI.check_integrity()


class GuardHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        pass

    def send_json(self, code, obj):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "http://127.0.0.1:8787")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        ip = self.client_address[0]
        ok, _, msg = AI.inspect_request(ip, self.path)
        if not ok:
            return self.send_json(403, {"ok": False, "error": msg})

        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/security-ai":
            qs = urllib.parse.parse_qs(parsed.query)
            if qs.get("key", [""])[0] != SECRETS["admin_key"]:
                return self.send_json(403, {"ok": False, "error": "Kunci admin localhost tidak valid"})
            return self.send_json(200, {
                "status": "ACTIVE",
                "watched_files": len(AI.baseline),
                "tampered": AI.tampered,
                "recent_incidents": list(AI.incidents)[:30],
            })
        if parsed.path.endswith((".py", ".log")) or "security_logs" in parsed.path or "wrangler.jsonc" in parsed.path:
            return self.send_json(403, {"ok": False, "error": "File diproteksi"})
        super().do_GET()

    def do_POST(self):
        ip = self.client_address[0]
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(min(length, 32768)).decode("utf-8", errors="ignore")
        ok, _, msg = AI.inspect_request(ip, self.path, raw)
        if not ok:
            return self.send_json(403, {"ok": False, "error": msg})

        if self.path == "/api/guard/event":
            try:
                ev = json.loads(raw)
            except Exception:
                return self.send_json(400, {"ok": False, "error": "JSON tidak valid"})
            res = AI.evaluate_game_event(ip, ev)
            return self.send_json(200 if res["ok"] else 403, res)

        self.send_json(404, {"ok": False, "error": "Endpoint tidak ditemukan"})


if __name__ == "__main__":
    threading.Thread(target=integrity_loop, daemon=True).start()
    print(f"[SECURITY AI] Aktif di http://{HOST}:{PORT}")
    print(f"[DASHBOARD]   http://{HOST}:{PORT}/security-ai?key={SECRETS['admin_key']}")
    print(f"[INTEGRITAS]  Memantau {len(AI.baseline)} file inti...")
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer((HOST, PORT), GuardHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n[SECURITY AI] Dihentikan.")
