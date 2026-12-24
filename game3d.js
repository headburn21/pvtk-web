/* PVTK Web 3D Edition v9 — Real Fantasy Textured 3D, True Goblin Greatsword, Clear Quest Chain, Pop-up MMORPG, 3D Loot Chest & Level-Up */
(function () {
  const BASE = (window.PVTK_ASSET_BASE || "./").replace(/\/?$/, "/");
  const SAVE_KEY = "pvtk_web_3d_save_v9";
  const PREV_KEYS = ["pvtk_web_3d_save_v8", "pvtk_web_3d_save_v7"];
  const IS_LOCAL = location.hostname === "127.0.0.1" || location.hostname === "localhost";

  const root = document.getElementById("pvtk-app");
  if (!root || !window.THREE) return;

  root.innerHTML = `
    <canvas id="pvtk-game"></canvas>

    <div class="hud-top overworld-only">
      <div class="hud-left-pack">
        <div class="status-row">
          <div class="avatar-wrap" onclick="PVTK.openModal('char')" title="Karakter & Gear">
            <div class="avatar-ring" id="hud-ring"></div>
            <div class="avatar-face" id="hud-face"></div>
            <span class="vip-pill" id="hud-vip">V10</span>
            <span class="lv-pill" id="hud-lv">99</span>
            <span class="stat-plus-dot" id="hud-stat-plus" title="Poin Stat Tersedia!">+</span>
          </div>
          <div class="bar-stack">
            <div class="apk-bar"><div class="apk-fill hp" id="bar-hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" id="bar-mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" id="bar-exp" style="width:85%"></div></div>
          </div>
          <span class="align-tag" id="hud-align" onclick="PVTK.toggleAlign()" title="Mode Damai / PK">Damai</span>
          <div class="pet-slot" onclick="PVTK.openModal('pet')" title="Pet 3D">
            <span id="hud-pet-ic">🐉</span>
            <span class="pet-lv" id="hud-pet-lv">99</span>
          </div>
          <div class="bar-stack pet-bars">
            <div class="apk-bar"><div class="apk-fill hp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill mp" style="width:100%"></div></div>
            <div class="apk-bar"><div class="apk-fill exp" style="width:72%"></div></div>
          </div>
        </div>
        <div class="cp-row">
          <canvas id="hud-cp-cv" width="136" height="20"></canvas>
          <span class="ver-badge">v10 3D</span>
          <span class="sec-badge" id="sec-badge">EDGE</span>
        </div>
      </div>

      <div class="minimap-wrap">
        <div class="minimap-box" onclick="PVTK.openModal('worldmap')">
          <canvas id="pvtk-minimap" width="84" height="80"></canvas>
          <div class="coord-tag" id="hud-coord">18 33</div>
        </div>
        <div class="map-title" id="hud-map">Sun City</div>
        <div class="zone-pill" id="hud-zone">🛡️ ZONA AMAN</div>
      </div>
    </div>

    <div id="quest-tracker" class="overworld-only">
      <div class="qt-head" onclick="PVTK.toggleQuestTracker()">
        <b id="qt-title">📜 Alur Misi</b>
        <span class="qt-toggle" id="qt-tog">▾</span>
      </div>
      <div class="qt-body">
        <div class="qt-step" id="qt-step">Tahap 1/4</div>
        <div class="qt-desc" id="qt-desc">Memuat misi...</div>
        <div class="qt-row">
          <span class="qt-prog" id="qt-prog">0/1</span>
          <button class="qt-go" id="qt-btn" onclick="PVTK.autoQuest()">Auto</button>
        </div>
      </div>
    </div>

    <div id="loot-toasts" class="overworld-only"></div>

    <div class="side-left overworld-only">
      <button class="apk-fab" title="Event & Daily" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="11"></canvas></button>
      <button class="apk-fab" id="btn-audio" title="Audio APK" onclick="PVTK.toggleAudio()">🔊</button>
    </div>
        <div class="ref-rail overworld-only">
      <button class="rail-btn vip" onclick="PVTK.openVipShop()"><span class="rail-ic">🪙</span><span class="rail-lbl">VIP</span></button>
      <button class="rail-btn shop" onclick="PVTK.openModal('shop',1)"><span class="rail-ic">🏪</span><span class="rail-lbl">Toko</span></button>
      <button class="rail-btn auto" id="rail-auto" onclick="PVTK.toggleAuto()"><span class="rail-ic">🎮</span><span class="rail-lbl" id="rail-auto-tx">Auto</span></button>
      <button class="rail-btn helper" onclick="PVTK.openHelper()"><span class="rail-ic">🦉</span><span class="rail-lbl">Asisten</span></button>
      <button class="rail-btn gift" onclick="PVTK.openGift()"><span class="rail-ic">🎁</span><span class="rail-lbl">Hadiah</span><span class="rail-dot" id="gift-dot">1</span></button>
      <button class="rail-btn mod" onclick="PVTK.openModal('gm')"><span class="rail-ic">MOD</span><span class="rail-lbl">GM</span></button>
    </div>
    <button class="ref-menu-fab overworld-only" onclick="PVTK.toggleMenu()" title="Buka/Tutup Menu Bawah"><span class="rail-ic">☰</span><span class="rail-lbl">Menu</span></button>

    <div class="cam-bar overworld-only">
      <button class="cam-btn" onclick="PVTK.rotCam(-0.42)">↺</button>
      <button class="cam-btn" onclick="PVTK.rotCam(0.42)">↻</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(-1.8)">+</button>
      <button class="cam-btn" onclick="PVTK.zoomCam(1.8)">−</button>
    </div>

    <div class="chat-ticker overworld-only" id="chat-ticker"></div>
    <div id="mmorpg-popup"></div>
    <div id="lvlup-banner"></div>
    <div class="toast" id="toast"></div>

    <div class="hud-bottom overworld-only">
      <div class="hud-row" id="hud-row-top">
        <button class="abtn" onclick="PVTK.openModal('worldmap')"><canvas class="ic-cv" data-atlas="206" data-fid="31"></canvas><span class="lbl">Map</span></button>
        <button class="abtn" onclick="PVTK.openModal('social')"><canvas class="ic-cv" data-atlas="206" data-fid="28"></canvas><span class="lbl">Social</span></button>
        <button class="abtn" onclick="PVTK.quickPotion()"><canvas class="ic-cv" data-atlas="206" data-fid="27"></canvas><span class="lbl">Potion</span></button>
        <button class="abtn" onclick="PVTK.openModal('system')"><canvas class="ic-cv" data-atlas="206" data-fid="4"></canvas><span class="lbl">System</span></button>
        <button class="abtn" onclick="PVTK.openModal('pet')"><canvas class="ic-cv" data-atlas="206" data-fid="7"></canvas><span class="lbl">Pet</span></button>
        <button class="abtn" onclick="PVTK.openModal('mail')"><canvas class="ic-cv" data-atlas="206" data-fid="6"></canvas><span class="lbl">Mail</span></button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><canvas class="ic-cv" data-atlas="206" data-fid="15"></canvas><span class="lbl">Hide</span></button>
      </div>
      <div class="hud-row" id="hud-row-bot">
        <button class="abtn" onclick="PVTK.openModal('chat')"><canvas class="ic-cv" data-atlas="206" data-fid="17" data-full="1"></canvas><span class="lbl">Chat</span></button>
        <button class="abtn" onclick="PVTK.openModal('quest')"><canvas class="ic-cv" data-atlas="206" data-fid="0"></canvas><span class="lbl">Quest</span></button>
        <button class="abtn" onclick="PVTK.openModal('bag')"><canvas class="ic-cv" data-atlas="206" data-fid="1"></canvas><span class="lbl">Item</span></button>
        <button class="abtn" onclick="PVTK.openModal('char')"><canvas class="ic-cv" data-atlas="206" data-fid="2"></canvas><span class="lbl">Char</span></button>
        <button class="abtn" onclick="PVTK.openModal('near')"><canvas class="ic-cv" data-atlas="206" data-fid="3"></canvas><span class="lbl">Near</span></button>
        <button class="abtn" onclick="PVTK.openModal('event')"><canvas class="ic-cv" data-atlas="206" data-fid="10"></canvas><span class="lbl">Realm</span></button>
        <button class="abtn hide-btn" onclick="PVTK.toggleMenu()"><canvas class="ic-cv" data-atlas="206" data-fid="14"></canvas><span class="lbl" id="hide-tx">Hide</span></button>
      </div>
    </div>

    <div id="battle-ui">
      <div class="b-top">
        <div class="b-unit">
          <b id="bu-pname">[GM]giing Lv.99</b>
          <div class="apk-bar"><div class="apk-fill hp" id="bu-php" style="width:100%"></div></div>
          <div class="apk-bar" style="margin-top:2px"><div class="apk-fill mp" id="bu-pmp" style="width:100%"></div></div>
          <small id="bu-ptxt">25000 / 25000</small>
        </div>
        <div class="b-turn-pill player" id="b-turn-pill">GILIRAN<br>KAMU</div>
        <div class="b-unit enemy">
          <b id="bu-ename">Monster 3D</b>
          <div class="apk-bar"><div class="apk-fill hp" id="bu-ehp" style="width:100%"></div></div>
          <small id="bu-etxt">10000 / 10000</small>
        </div>
      </div>

      <div class="b-bottom">
        <div class="b-ticker" id="b-ticker">⚔️ Pertarungan 3D dimulai!</div>
        <div class="b-cmd-grid" id="b-cmds">
          <button class="b-btn atk" onclick="PVTK.bAction('atk')">⚔️ Tebas<small>Terjang 3D</small></

cd ~/pvtk_web
cp game3d.js game3d.js.bak_vprev
cp style.css style.css.bak_vprev

cat <<'EOF' > upgrade_v9_fantasy_tex.py
#!/usr/bin/env python3
"""PVTK Web 3D v9 Upgrader: Procedural PBR Fantasy Textures, Green Goblin Greatsword, Village Props & MMORPG Popups"""
import re
from pathlib import Path

ROOT = Path.home() / "pvtk_web"

# ==================== 1. PATCH style.css ====================
css_p = ROOT / "style.css"
css = css_p.read_text(encoding="utf-8")

css_v9 = r"""
/* v9: Real Fantasy MMORPG Pop-Up Notification Stack, World Alert & Rarity Styling */
#mmorpg-notif-stack {
  position:absolute; top:162px; left:6px; width:220px; max-width:68vw;
  display:flex; flex-direction:column; gap:5px; z-index:36; pointer-events:none;
}
.mn-pop {
  display:flex; align-items:center; gap:7px;
  background:linear-gradient(90deg,rgba(12,15,24,.92),rgba(12,15,24,.68) 82%,rgba(12,15,24,0));
  border-left:3px solid #d4a74a; border-radius:4px 10px 10px 4px;
  padding:5px 10px 5px 5px; box-shadow:0 3px 12px rgba(0,0,0,.6);
  transform:translateX(-115%); opacity:0;
  transition:transform .28s cubic-bezier(.2,1.25,.35,1), opacity .26s ease;
}
.mn-pop.show { transform:translateX(0); opacity:1; }
.mn-pop.out { transform:translateX(-18px); opacity:0; }
.mn-ic {
  width:28px; height:28px; flex-shrink:0; border-radius:6px;
  background:radial-gradient(circle at 35% 30%,#384664,#141a28);
  border:1.5px solid #c9a24b; display:flex; align-items:center; justify-content:center;
  font-size:15px; box-shadow:inset 0 0 6px rgba(0,0,0,.65);
}
.mn-tx { display:flex; flex-direction:column; min-width:0; }
.mn-title { font-size:11.5px; font-weight:900; color:#fff2b2; text-shadow:0 1px 3px #000; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mn-sub { font-size:9.5px; font-weight:700; color:#c8daf5; text-shadow:0 1px 2px #000; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mn-pop.t1 { border-left-color:#4ae68a; } .mn-pop.t1 .mn-title { color:#9effc4; } .mn-pop.t1 .mn-ic { border-color:#4ae68a; }
.mn-pop.t2 { border-left-color:#40c8ff; } .mn-pop.t2 .mn-title { color:#9ee2ff; } .mn-pop.t2 .mn-ic { border-color:#40c8ff; }
.mn-pop.t3 { border-left-color:#d46bff; } .mn-pop.t3 .mn-title { color:#f0c2ff; } .mn-pop.t3 .mn-ic { border-color:#d46bff; }
.mn-pop.t4 { border-left-color:#ffd24a; } .mn-pop.t4 .mn-title { color:#fff08a; } .mn-pop.t4 .mn-ic { border-color:#ffd24a; }
.mn-pop.danger { border-left-color:#ff4554; } .mn-pop.danger .mn-title { color:#ff96a0; } .mn-pop.danger .mn-ic { border-color:#ff4554; }

#mmorpg-world-alert {
  position:absolute; top:66px; left:50%; transform:translateX(-50%) translateY(-18px) scale(.94);
  min-width:230px; max-width:92vw; padding:6px 16px; border-radius:20px;
  background:linear-gradient(90deg,rgba(18,12,8,0),rgba(28,18,10,.92) 15%,rgba(28,18,10,.92) 85%,rgba(18,12,8,0));
  border-top:1.5px solid #ffd25a; border-bottom:1.5px solid #ffd25a;
  color:#ffe985; font-size:12px; font-weight:900; text-align:center; letter-spacing:.3px;
  text-shadow:0 2px 4px #000; z-index:37; pointer-events:none; opacity:0;
  transition:opacity .28s ease, transform .28s cubic-bezier(.22,1.25,.4,1);
}
#mmorpg-world-alert.show { opacity:1; transform:translateX(-50%) translateY(0) scale(1); }
#mmorpg-world-alert.boss { border-color:#ff5460; color:#ffb3b8; }

.card.rar-1 { border-left:3.5px solid #4ae68a; }
.card.rar-2 { border-left:3.5px solid #40c8ff; }
.card.rar-3 { border-left:3.5px solid #d46bff; }
.card.rar-4 { border-left:3.5px solid #ffd24a; background:rgba(255,205,60,.08); }
"""
if "#mmorpg-notif-stack" not in css:
    css = css.rstrip() + "\n" + css_v9
    css_p.write_text(css, encoding="utf-8")
    print("[CSS OK] Style v9 MMORPG popup & rarity terpasang.")
else:
    print("[CSS SKIP] Style v9 sudah ada.")

# ==================== 2. PATCH game3d.js ====================
js_p = ROOT / "game3d.js"
js = js_p.read_text(encoding="utf-8")

def rep_req(old: str, new: str, label: str):
    global js
    assert old in js, f"Anchor wajib tidak ditemukan [{label}]!"
    js = js.replace(old, new, 1)

def rep_opt(old: str, new: str, label: str):
    global js
    if old in js:
        js = js.replace(old, new, 1)
        print(f"  [OPT OK] {label}")
        return True
    print(f"  [OPT SKIP] {label}")
    return False

# 2.1 Badge versi -> v9 3D & kurangi exposure sedikit agar kontras fantasi tajam
js = re.sub(r'<span class="ver-badge">v\d+ 3D</span>', lambda m: '<span class="ver-badge">v9 3D</span>', js, count=1)
rep_opt("renderer.toneMappingExposure = 1.12;", "renderer.toneMappingExposure = 0.98;", "exposure")

# 2.2 Sisipkan container MMORPG Pop-Up Notification Stack & World Alert Banner
if 'id="mmorpg-notif-stack"' not in js:
    rep_req(
        '<div class="toast" id="toast"></div>',
        '<div id="mmorpg-world-alert"></div>\n    <div id="mmorpg-notif-stack"></div>\n    <div class="toast" id="toast"></div>',
        "notif-containers"
    )

# 2.3 Suntikkan Procedural PBR Fantasy Texture Engine (TEX3D) + Builder Notched Greatsword
tex_engine = r"""
  // ==================== v9: PROCEDURAL PBR FANTASY TEXTURE ENGINE (TEX3D) ====================
  function _hash2(x, y, seed = 1) {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function makeProcTex(size, drawFn, rx = 1, ry = 1, isBump = false) {
    const cv = document.createElement("canvas"); cv.width = size; cv.height = size;
    const c = cv.getContext("2d"); drawFn(c, size);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.encoding = isBump ? THREE.LinearEncoding : THREE.sRGBEncoding;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = Math.min(8, maxAniso);
    return t;
  }

  const TEX3D = (() => {
    // Kulit Goblin Hijau Berbintik + Bump
    const goblinSkin = makeProcTex(128, (c, s) => {
      c.fillStyle = "#3c7c28"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 420; i++) {
        const x = _hash2(i, 1, 3) * s, y = _hash2(i, 2, 3) * s, r = 2 + _hash2(i, 3, 3) * 8;
        c.fillStyle = i % 3 === 0 ? "rgba(104,172,58,0.34)" : (i % 2 === 0 ? "rgba(28,60,18,0.42)" : "rgba(74,132,38,0.3)");
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
      // Urat/bekas luka tipis
      c.strokeStyle = "rgba(26,52,18,0.45)"; c.lineWidth = 1.5;
      for (let i = 0; i < 18; i++) {
        c.beginPath(); const x = _hash2(i, 9, 4) * s, y = _hash2(i, 4, 9) * s;
        c.moveTo(x, y); c.quadraticCurveTo(x + 8, y + 6, x + 16, y - 4); c.stroke();
      }
    });
    const goblinBump = makeProcTex(128, (c, s) => {
      c.fillStyle = "#7a7a7a"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 360; i++) {
        const x = _hash2(i, 1, 5) * s, y = _hash2(i, 2, 5) * s, r = 1.5 + _hash2(i, 3, 5) * 6;
        c.fillStyle = i % 2 ? "rgba(220,220,220,0.4)" : "rgba(40,40,40,0.4)";
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    }, 1, 1, true);

    // Kulit Orc / Bandit
    const orcSkin = makeProcTex(128, (c, s) => {
      c.fillStyle = "#6e5c3e"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 380; i++) {
        const x = _hash2(i, 4, 7) * s, y = _hash2(i, 8, 7) * s, r = 2 + _hash2(i, 3, 7) * 7;
        c.fillStyle = i % 2 ? "rgba(138,112,68,0.34)" : "rgba(52,40,26,0.4)";
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    });

    // Tulang Skeleton
    const bone = makeProcTex(128, (c, s) => {
      c.fillStyle = "#dfd7be"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 200; i++) {
        c.fillStyle = i % 2 ? "rgba(145,130,98,0.3)" : "rgba(255,250,235,0.3)";
        c.fillRect(_hash2(i, 1, 2) * s, _hash2(i, 2, 2) * s, 8, 3);
      }
      c.strokeStyle = "rgba(80,68,48,0.45)"; c.lineWidth = 1.2;
      for (let i = 0; i < 14; i++) { c.beginPath(); const x = _hash2(i, 5, 11) * s, y = _hash2(i, 6, 11) * s; c.moveTo(x, y); c.lineTo(x + 12, y + 18); c.stroke(); }
    });

    // Bulu Hewan / Mantel Goblin / Surai Serigala
    const makeFur = (base, hi, lo) => makeProcTex(128, (c, s) => {
      c.fillStyle = base; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 650; i++) {
        const x = _hash2(i, 1, 13) * s, y = _hash2(i, 2, 13) * s, l = 6 + _hash2(i, 3, 13) * 10;
        c.strokeStyle = i % 3 === 0 ? hi : lo; c.lineWidth = 2;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + (_hash2(i, 4, 13) - 0.5) * 4, y + l); c.stroke();
      }
    });
    const furBrown = makeFur("#5b3a22", "rgba(130,90,54,0.65)", "rgba(38,22,12,0.65)");
    const furWolf = makeFur("#d2dcf0", "rgba(255,255,255,0.65)", "rgba(118,136,178,0.6)");
    const furPurple = makeFur("#6e44b5", "rgba(196,158,255,0.6)", "rgba(48,24,84,0.7)");

    // Kulit Robek & Sabuk
    const leather = makeProcTex(128, (c, s) => {
      c.fillStyle = "#54311b"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 260; i++) {
        c.fillStyle = i % 2 ? "rgba(110,66,34,0.28)" : "rgba(26,14,8,0.34)";
        c.fillRect(_hash2(i, 3, 17) * s, _hash2(i, 7, 17) * s, 9, 4);
      }
      c.strokeStyle = "rgba(196,162,102,0.45)"; c.setLineDash([4, 4]); c.lineWidth = 1.5;
      c.strokeRect(4, 4, s - 8, s - 8);
    });

    // Besi Tempa / Pedang Besar Berkarat & Berkilau Darah Tipis
    const ironBlade = makeProcTex(128, (c, s) => {
      const g = c.createLinearGradient(0, 0, s, s);
      g.addColorStop(0, "#7f8794"); g.addColorStop(0.5, "#3f4652"); g.addColorStop(1, "#69707d");
      c.fillStyle = g; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 240; i++) {
        c.strokeStyle = i % 2 ? "rgba(220,232,250,0.28)" : "rgba(20,24,32,0.38)";
        c.lineWidth = 1.2; const x = _hash2(i, 1, 21) * s, y = _hash2(i, 2, 21) * s;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + 18, y + 6); c.stroke();
      }
      // Karat halus & noda tempur merah gelap di sisi tajam
      for (let i = 0; i < 45; i++) {
        c.fillStyle = i % 3 === 0 ? "rgba(128,26,22,0.38)" : "rgba(102,58,28,0.3)";
        c.beginPath(); c.arc(_hash2(i, 5, 29) * s, _hash2(i, 6, 29) * s, 3 + _hash2(i, 7, 29) * 9, 0, Math.PI * 2); c.fill();
      }
    });

    // Sisik Naga Api Magma
    const dragonScale = makeProcTex(128, (c, s) => {
      c.fillStyle = "#4d0c0c"; c.fillRect(0, 0, s, s);
      for (let r = 0; r < 8; r++) {
        for (let col = 0; col < 8; col++) {
          const x = col * 16 + (r % 2 ? 8 : 0), y = r * 16;
          c.fillStyle = (r + col) % 2 ? "#8c1a16" : "#a82418";
          c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill();
          c.strokeStyle = "rgba(255,112,26,0.65)"; c.lineWidth = 1.2; c.stroke();
        }
      }
    }, 2, 2);
    const dragonBump = makeProcTex(128, (c, s) => {
      c.fillStyle = "#202020"; c.fillRect(0, 0, s, s);
      for (let r = 0; r < 8; r++) {
        for (let col = 0; col < 8; col++) {
          c.fillStyle = "#d8d8d8";
          c.beginPath(); c.arc(col * 16 + (r % 2 ? 8 : 0), r * 16, 7.5, 0, Math.PI * 2); c.fill();
        }
      }
    }, 2, 2, true);

    // Pelat Emas Terukir Golden Boss
    const goldPlate = makeProcTex(128, (c, s) => {
      const g = c.createLinearGradient(0, 0, 0, s);
      g.addColorStop(0, "#ffe066"); g.addColorStop(0.5, "#b57c14"); g.addColorStop(1, "#7a4a0a");
      c.fillStyle = g; c.fillRect(0, 0, s, s);
      c.strokeStyle = "rgba(255,245,190,0.45)"; c.lineWidth = 2;
      for (let i = 0; i < 6; i++) c.strokeRect(i * 10 + 4, i * 10 + 4, s - i * 20 - 8, s - i * 20 - 8);
    });

    // Kayu Papan Desa & Lantai Bangunan (referensi 1000355515 & 1000355516)
    const woodPlank = makeProcTex(256, (c, s) => {
      c.fillStyle = "#6e4726"; c.fillRect(0, 0, s, s);
      for (let row = 0; row < 8; row++) {
        const y = row * 32;
        c.fillStyle = row % 2 ? "#7a502c" : "#613e20"; c.fillRect(0, y, s, 30);
        c.fillStyle = "#2b1a0c"; c.fillRect(0, y + 30, s, 2);
        for (let k = 0; k < 28; k++) {
          c.fillStyle = k % 2 ? "rgba(180,130,80,0.16)" : "rgba(38,20,8,0.2)";
          c.fillRect(0, y + _hash2(row, k, 3) * 28, s, 1.8);
        }
      }
    }, 2, 2);

    // Genteng Pagoda Fantasi (merah / hijau zamrud / biru bulan / cokelat desa)
    const makeRoof = (hexA, hexB) => makeProcTex(256, (c, s) => {
      c.fillStyle = hexB; c.fillRect(0, 0, s, s);
      for (let r = 0; r < 10; r++) {
        for (let col = 0; col < 10; col++) {
          c.fillStyle = (r + col) % 2 ? hexA : hexB;
          c.beginPath(); c.arc(col * 26 + 13, r * 26 + 13, 14, 0, Math.PI); c.fill();
          c.strokeStyle = "rgba(0,0,0,0.38)"; c.lineWidth = 2; c.stroke();
        }
      }
    }, 3, 2);
    const roofRed = makeRoof("#a82420", "#6e1412");
    const roofTeal = makeRoof("#1e6e68", "#104542");
    const roofBlue = makeRoof("#264c94", "#162d5c");
    const roofWood = makeRoof("#8c6234", "#593b1c");
    const roofBump = makeProcTex(256, (c, s) => {
      c.fillStyle = "#555"; c.fillRect(0, 0, s, s);
      for (let r = 0; r < 10; r++) {
        for (let col = 0; col < 10; col++) {
          c.fillStyle = "#e0e0e0"; c.fillRect(col * 26 + 2, r * 26 + 2, 22, 18);
          c.fillStyle = "#202020"; c.fillRect(col * 26, r * 26 + 22, 26, 4);
        }
      }
    }, 3, 2, true);

    // Dinding Batu Berlumut & Tekstur Tanah Bump
    const stoneWall = makeProcTex(256, (c, s) => {
      c.fillStyle = "#5d5a52"; c.fillRect(0, 0, s, s);
      for (let r = 0; r < 8; r++) {
        const off = r % 2 ? 16 : 0;
        for (let col = -1; col < 6; col++) {
          const v = 115 + Math.floor(_hash2(col, r, 41) * 40);
          c.fillStyle = `rgb(${v},${v - 3},${v - 10})`;
          c.fillRect(col * 52 + off + 2, r * 32 + 2, 48, 28);
        }
      }
      for (let i = 0; i < 65; i++) {
        c.fillStyle = "rgba(62,102,42,0.28)";
        c.beginPath(); c.arc(_hash2(i, 1, 9) * s, _hash2(i, 2, 9) * s, 4 + _hash2(i, 3, 9) * 10, 0, Math.PI * 2); c.fill();
      }
    }, 2, 1);

    const groundBump = makeProcTex(256, (c, s) => {
      c.fillStyle = "#777"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 1400; i++) {
        const v = 40 + Math.floor(_hash2(i, 2, 55) * 180);
        c.fillStyle = `rgba(${v},${v},${v},0.35)`;
        c.fillRect(_hash2(i, 1, 55) * s, _hash2(i, 3, 55) * s, 6, 6);
      }
    }, 12, 12, true);

    // Kaktus Gurun Bergaris & Berduri
    const cactus = makeProcTex(128, (c, s) => {
      c.fillStyle = "#2d7031"; c.fillRect(0, 0, s, s);
      for (let x = 0; x < s; x += 16) {
        c.fillStyle = "#1b4d1f"; c.fillRect(x, 0, 4, s);
        c.fillStyle = "#489942"; c.fillRect(x + 6, 0, 4, s);
        for (let y = 8; y < s; y += 16) {
          c.fillStyle = "#dfd6a6"; c.fillRect(x + 7, y, 2, 2);
        }
      }
    });

    const bark = makeProcTex(128, (c, s) => {
      c.fillStyle = "#4f341c"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i++) {
        c.fillStyle = i % 2 ? "rgba(96,64,34,0.5)" : "rgba(28,16,8,0.5)";
        c.fillRect(_hash2(i, 1, 61) * s, 0, 3 + _hash2(i, 2, 61) * 5, s);
      }
    });

    return {
      goblinSkin, goblinBump, orcSkin, bone, furBrown, furWolf, furPurple,
      leather, ironBlade, dragonScale, dragonBump, goldPlate,
      woodPlank, roofRed, roofTeal, roofBlue, roofWood, roofBump,
      stoneWall, groundBump, cactus, bark,
    };
  })();

  // Pedang Besar Bergerigi (ExtrudeGeometry) untuk Goblin, Orc & Boss
  function buildNotchedGreatsword(trimMat, bladeMat, leatherMat, scale = 1.0) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-0.08, 0);
    s.lineTo(0.08, 0);
    s.lineTo(0.12, 0.44);
    s.lineTo(0.08, 0.54);
    s.lineTo(0.145, 0.68);
    s.lineTo(0.12, 1.12);
    s.lineTo(0.07, 1.24);
    s.lineTo(0.11, 1.38);
    s.lineTo(0, 1.72);
    s.lineTo(-0.125, 1.34);
    s.lineTo(-0.085, 1.22);
    s.lineTo(-0.145, 0.90);
    s.lineTo(-0.095, 0.72);
    s.lineTo(-0.13, 0.36);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.048, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.014, bevelSegments: 2 });
    geo.center();
    const blade = new THREE.Mesh(geo, bladeMat);
    blade.position.y = 0.96; blade.castShadow = true;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.11, 0.17), trimMat); guard.position.y = 0.1;
    const spL = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.18, 6), trimMat); spL.rotation.z = Math.PI / 2; spL.position.set(-0.31, 0.1, 0);
    const spR = spL.clone(); spR.rotation.z = -Math.PI / 2; spR.position.x = 0.31;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 0.38, 10), leatherMat); grip.position.y = -0.14;
    const pom = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), trimMat); pom.position.y = -0.34;
    g.add(blade, guard, spL, spR, grip, pom);
    g.scale.setScalar(scale);
    return g;
  }

  // ==================== v9: MMORPG POP-UP NOTIFICATION MANAGER ====================
  let worldAlertT = null;
  function mmorpgNotify(title, sub = "", style = "t4", icon = "🎁") {
    const stack = document.getElementById("mmorpg-notif-stack");
    if (!stack) return;
    while (stack.children.length >= 4) stack.removeChild(stack.firstChild);
    const el = document.createElement("div");
    el.className = `mn-pop ${style}`;
    el.innerHTML = `<div class="mn-ic">${icon}</div><div class="mn-tx"><div class="mn-title">${title}</div>${sub ? `<div class="mn-sub">${sub}</div>` : ""}</div>`;
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => { el.classList.remove("show"); el.classList.add("out"); setTimeout(() => el.remove(), 300); }, 3200);
  }
  function showWorldAlert(text, isBoss = false) {
    const el = document.getElementById("mmorpg-world-alert");
    if (!el) return;
    el.textContent = text;
    el.className = (isBoss ? "boss " : "") + "show";
    clearTimeout(worldAlertT);
    worldAlertT = setTimeout(() => { el.classList.remove("show"); }, 3000);
  }
"""

rep_req(
    "  function makeLabelSprite(text, color = \"#4affff\", bg = false) {",
    tex_engine + "\n  function makeLabelSprite(text, color = \"#4affff\", bg = false) {",
    "TEX3D-insert"
)

# 2.4 Rombak Total buildMonster3D() dengan Goblin Hijau Mata Merah & Pedang Besar + Semua Varian Bertekstur
old_monster_start = "  function buildMonster3D(mob, isWorldBoss = false) {
    const _nm = (mob.name || "").toLowerCase();
    if (!isWorldBoss && (_nm.includes("brute") || _nm.includes("pengintai") || _nm.includes("bandit") || _nm.includes("xương") || _nm.includes("ogre"))) {
      return buildFeralBrute3D();
    }
    return _origBuildMonster3D(mob, isWorldBoss);
  }
  function _origBuildMonster3D(mob, isWorldBoss = false) {"
old_monster_end = "  // ==================== ARSITEKTUR 3D ===================="
i0 = js.find(old_monster_start)
i1 = js.find(old_monster_end)
assert i0 != -1 and i1 != -1 and i1 > i0, "Blok buildMonster3D tidak ditemukan!"

new_build_monster = r"""  function buildMonster3D(mob, isWorldBoss = false) {
    const nm = (mob.name || "").toLowerCase();
    const eyeRedMat = new THREE.MeshBasicMaterial({ color: 0xff1919 });
    const eyeGlowMat = new THREE.MeshBasicMaterial({ color: 0xff6633, transparent: true, opacity: 0.65 });
    const ironBladeMat = new THREE.MeshStandardMaterial({ map: TEX3D.ironBlade, bumpMap: TEX3D.goblinBump, bumpScale: 0.045, metalness: 0.72, roughness: 0.34 });
    const brassMat = new THREE.MeshStandardMaterial({ map: TEX3D.goldPlate, metalness: 0.68, roughness: 0.3 });
    const leatherMat = new THREE.MeshStandardMaterial({ map: TEX3D.leather, bumpMap: TEX3D.goblinBump, bumpScale: 0.05, roughness: 0.78 });
    const furBrownMat = new THREE.MeshStandardMaterial({ map: TEX3D.furBrown, bumpMap: TEX3D.goblinBump, bumpScale: 0.09, roughness: 0.88 });

    // 1. GOBLIN HIJAU 3D (Kulit hijau bertekstur, telinga lancip, taring, MATA MERAH, PEDANG BESAR!)
    if (nm.includes("goblin") || nm.includes("prairie") || nm.includes("imp") || nm.includes("gremlin")) {
      const rootG = new THREE.Group();
      const bodyPivot = new THREE.Group(); rootG.add(bodyPivot);
      const skinM = new THREE.MeshStandardMaterial({ map: TEX3D.goblinSkin, bumpMap: TEX3D.goblinBump, bumpScale: 0.08, roughness: 0.62, metalness: 0.06 });
      const tuskM = new THREE.MeshStandardMaterial({ map: TEX3D.bone, roughness: 0.35 });

      const leftLeg = new THREE.Group(); leftLeg.position.set(-0.18, 0.54, 0);
      const lThigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.24, 8, 12), skinM); lThigh.position.y = -0.2; lThigh.castShadow = true;
      const lWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.22, 12), leatherMat); lWrap.position.y = -0.36;
      const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.1, 0.3), skinM); lFoot.position.set(0, -0.49, 0.07);
      leftLeg.add(lThigh, lWrap, lFoot);
      const rightLeg = new THREE.Group(); rightLeg.position.set(0.18, 0.54, 0);
      rightLeg.add(lThigh.clone(), lWrap.clone(), lFoot.clone());
      bodyPivot.add(leftLeg, rightLeg);

      const upperBody = new THREE.Group(); upperBody.position.set(0, 0.54, 0); bodyPivot.add(upperBody);
      // Dada kekar bungkuk + cawat kulit robek + sabuk besi + mantel bulu bahu
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.58, 16), skinM);
      torso.scale.set(1.12, 1, 0.86); torso.position.set(0, 0.31, 0.03); torso.rotation.x = 0.14; torso.castShadow = true;
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 12), skinM); belly.position.set(0, 0.18, 0.1); belly.scale.set(1.05, 0.88, 0.85);
      const loin = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.38, 0.34, 12), leatherMat); loin.position.y = -0.02; loin.castShadow = true;
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.055, 8, 20), leatherMat); belt.rotation.x = Math.PI / 2; belt.position.y = 0.1;
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.08), brassMat); buckle.position.set(0, 0.1, 0.26);
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.045, 6, 16), leatherMat); strap.position.set(0, 0.34, 0.03); strap.rotation.y = 0.65; strap.rotation.x = 0.35;
      const mantle = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), furBrownMat);
      mantle.scale.set(1.22, 0.68, 1.0); mantle.position.set(0, 0.5, -0.02); mantle.castShadow = true;
      const spikeS = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 6), tuskM); spikeS.position.set(-0.34, 0.68, 0); spikeS.rotation.z = 0.5;
      const spikeSR = spikeS.clone(); spikeSR.position.x = 0.34; spikeSR.rotation.z = -0.5;
      upperBody.add(torso, belly, loin, belt, buckle, strap, mantle, spikeS, spikeSR);

      // Kepala Goblin Garang + Telinga Lancip + Hidung Bengkok + Taring + MATA MERAH MENYALA
      const headGrp = new THREE.Group(); headGrp.position.set(0, 0.78, 0.12); upperBody.add(headGrp);
      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.285, 18, 16), skinM); cranium.scale.set(1.06, 0.94, 1.02); cranium.castShadow = true;
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.16), skinM); brow.position.set(0, 0.09, 0.22); brow.rotation.x = 0.2;
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.22), skinM); jaw.position.set(0, -0.14, 0.16);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.22, 8), skinM); nose.rotation.x = Math.PI / 2 + 0.3; nose.position.set(0, -0.02, 0.34);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.44, 8), skinM); earL.position.set(-0.36, 0.08, -0.04); earL.rotation.z = 1.25; earL.rotation.y = -0.35;
      const earR = earL.clone(); earR.position.x = 0.36; earR.rotation.z = -1.25; earR.rotation.y = 0.35;
      const tuskL = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.13, 6), tuskM); tuskL.position.set(-0.1, -0.07, 0.28); tuskL.rotation.x = -0.25;
      const tuskR = tuskL.clone(); tuskR.position.x = 0.1;
      // Mata merah menyala + halo
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), eyeRedMat); eyeL.position.set(-0.11, 0.02, 0.26);
      const eyeR = eyeL.clone(); eyeR.position.x = 0.11;
      const haloL = new THREE.Mesh(new THREE.SphereGeometry(0.082, 8, 8), eyeGlowMat); haloL.position.copy(eyeL.position);
      const haloR = haloL.clone(); haloR.position.x = 0.11;
      headGrp.add(cranium, brow, jaw, nose, earL, earR, tuskL, tuskR, eyeL, eyeR, haloL, haloR);

      // Lengan kekar hijau + cakar + PEDANG BESAR BERGERIGI!
      const leftArm = new THREE.Group(); leftArm.position.set(-0.4, 0.5, 0.04);
      const lArmM = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.34, 8, 12), skinM); lArmM.position.y = -0.22; lArmM.castShadow = true;
      const lWrist = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.12, 10), leatherMat); lWrist.position.y = -0.36;
      const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), skinM); lHand.position.y = -0.46;
      leftArm.add(lArmM, lWrist, lHand);

      const rightArm = new THREE.Group(); rightArm.position.set(0.4, 0.5, 0.04);
      const rArmM = lArmM.clone(); const rWrist = lWrist.clone(); const rHand = lHand.clone();
      const bigSword = buildNotchedGreatsword(brassMat, ironBladeMat, leatherMat, 1.18);
      bigSword.position.set(0.06, -0.48, 0.22);
      bigSword.rotation.x = Math.PI / 2.5;
      bigSword.rotation.z = -0.18;
      rightArm.add(rArmM, rWrist, rHand, bigSword);
      upperBody.add(leftArm, rightArm);

      rootG.scale.setScalar(1.08);
      return { group: rootG, bodyPivot, upperBody, headGrp, leftLeg, rightLeg, leftArm, rightArm };
    }

    // 2. WORLD BOSS NAGA API KUNO (Sisik Naga Magma Bump + Mata Merah Menyala)
    if (isWorldBoss || nm.includes("dragon") || nm.includes("long") || nm.includes("naga")) {
      const g = new THREE.Group();
      const bodyM = new THREE.MeshStandardMaterial({ map: TEX3D.dragonScale, bumpMap: TEX3D.dragonBump, bumpScale: 0.1, emissive: 0x3b0704, roughness: 0.38, metalness: 0.22 });
      const hornM = new THREE.MeshStandardMaterial({ map: TEX3D.goldPlate, emissive: 0x4d2000, metalness: 0.65, roughness: 0.28 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.65, 1.1, 12, 18), bodyM); body.rotation.x = Math.PI / 2.2; body.position.y = 1.48; body.castShadow = true;
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), new THREE.MeshBasicMaterial({ color: 0xff6a1a })); core.position.set(0, 1.5, 0.82);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 16), bodyM); head.scale.set(0.95, 0.85, 1.25); head.position.set(0, 2.38, 0.98);
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), eyeRedMat); eL.position.set(-0.24, 2.48, 1.46);
      const eR = eL.clone(); eR.position.x = 0.24;
      const hL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.68, 10), hornM); hL.position.set(-0.32, 2.9, 0.84); hL.rotation.z = 0.25;
      const hR = hL.clone(); hR.position.x = 0.32; hR.rotation.z = -0.25;
      const wMat = new THREE.MeshStandardMaterial({ map: TEX3D.dragonScale, emissive: 0x521208, side: THREE.DoubleSide, roughness: 0.45 });
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.25), wMat); wL.position.set(-1.5, 2.0, -0.05);
      const wR = wL.clone(); wR.position.x = 1.5;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.75, 12), bodyM); tail.rotation.x = -Math.PI / 2.2; tail.position.set(0, 1.15, -1.45);
      g.add(body, core, head, eL, eR, hL, hR, wL, wR, tail);
      return { group: g, wingL: wL, wingR: wR };
    }

    // 3. SKELETON / TENGKORAK (Tulang Bertekstur + Mata Merah + Pedang Berkarat)
    if (nm.includes("skeleton") || nm.includes("tengkorak") || nm.includes("bone") || nm.includes("xương")) {
      const rootG = new THREE.Group(); const bodyPivot = new THREE.Group(); rootG.add(bodyPivot);
      const bM = new THREE.MeshStandardMaterial({ map: TEX3D.bone, bumpMap: TEX3D.goblinBump, bumpScale: 0.04, roughness: 0.62 });
      const capeM = new THREE.MeshStandardMaterial({ color: 0x5e161e, side: THREE.DoubleSide, roughness: 0.85 });
      const leftLeg = new THREE.Group(); leftLeg.position.set(-0.14, 0.54, 0);
      const boneLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.5, 8), bM); boneLeg.position.y = -0.25; boneLeg.castShadow = true;
      leftLeg.add(boneLeg);
      const rightLeg = new THREE.Group(); rightLeg.position.set(0.14, 0.54, 0); rightLeg.add(boneLeg.clone());
      bodyPivot.add(leftLeg, rightLeg);

      const upperBody = new THREE.Group(); upperBody.position.set(0, 0.54, 0); bodyPivot.add(upperBody);
      const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.62, 8), bM); spine.position.y = 0.32;
      for (let i = 0; i < 3; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.2 - i * 0.02, 0.032, 6, 14), bM);
        rib.rotation.x = Math.PI / 2; rib.position.y = 0.44 - i * 0.11; upperBody.add(rib);
      }
      const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.9), capeM); cape.position.set(0, 0.25, -0.22);
      const headGrp = new THREE.Group(); headGrp.position.set(0, 0.84, 0); upperBody.add(headGrp);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), bM); skull.castShadow = true;
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.2), bM); jaw.position.set(0, -0.15, 0.08);
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), eyeRedMat); eL.position.set(-0.08, 0.01, 0.21);
      const eR = eL.clone(); eR.position.x = 0.08;
      headGrp.add(skull, jaw, eL, eR);
      const leftArm = new THREE.Group(); leftArm.position.set(-0.32, 0.52, 0);
      leftArm.add(boneLeg.clone());
      const rightArm = new THREE.Group(); rightArm.position.set(0.32, 0.52, 0);
      const sword = buildNotchedGreatsword(brassMat, ironBladeMat, leatherMat, 1.0);
      sword.position.set(0, -0.45, 0.18); sword.rotation.x = Math.PI / 2.4;
      rightArm.add(boneLeg.clone(), sword);
      upperBody.add(spine, cape, leftArm, rightArm);
      return { group: rootG, bodyPivot, upperBody, headGrp, leftLeg, rightLeg, leftArm, rightArm };
    }

    // 4. SERIGALA / WOLF / BEAST (Tekstur Bulu + Surai Ungu/Es ala referensi + Mata Merah!)
    if (nm.includes("wolf") || nm.includes("serigala") || nm.includes("beast")) {
      const g = new THREE.Group();
      const isShadow = nm.includes("bayangan") || nm.includes("gelap");
      const furM = new THREE.MeshStandardMaterial({ map: isShadow ? TEX3D.furPurple : TEX3D.furWolf, bumpMap: TEX3D.goblinBump, bumpScale: 0.08, roughness: 0.72 });
      const maneM = new THREE.MeshStandardMaterial({ map: TEX3D.furPurple, bumpMap: TEX3D.goblinBump, bumpScale: 0.09, roughness: 0.65 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.56, 10, 16), furM); body.rotation.x = Math.PI / 2; body.position.y = 0.65; body.castShadow = true;
      const mane = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), maneM); mane.position.set(0, 0.84, 0.36); mane.scale.set(1.05, 0.9, 1.15);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 14), furM); head.position.set(0, 0.94, 0.66);
      const snout = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.4, 10), furM); snout.rotation.x = Math.PI / 2; snout.position.set(0, 0.86, 0.94);
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), eyeRedMat); eL.position.set(-0.12, 1.0, 0.88);
      const eR = eL.clone(); eR.position.x = 0.12;
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 8), maneM); earL.position.set(-0.16, 1.24, 0.58);
      const earR = earL.clone(); earR.position.x = 0.16;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.75, 10), maneM); tail.rotation.x = -Math.PI / 2.6; tail.position.set(0, 0.82, -0.78);
      [[-0.2, 0.32], [0.2, 0.32], [-0.2, -0.32], [0.2, -0.32]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.26, 6, 10), furM); leg.position.set(lx, 0.26, lz); leg.castShadow = true; g.add(leg);
      });
      g.add(body, mane, head, snout, eL, eR, earL, earR, tail);
      return { group: g };
    }

    // 5. SLIME (Gelatin Bertekstur Transparan + Inti Gelap + Mata Merah)
    if (nm.includes("slime")) {
      const g = new THREE.Group();
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.76, 22, 18), new THREE.MeshStandardMaterial({ map: TEX3D.goblinSkin, color: 0x52ff7d, emissive: 0x0d5c24, transparent: true, opacity: 0.84, roughness: 0.12 }));
      s.scale.set(1.16, 0.84, 1.16); s.position.y = 0.62; s.castShadow = true;
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), new THREE.MeshBasicMaterial({ color: 0xffd24a })); core.position.y = 0.56;
      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), eyeRedMat); e1.position.set(-0.24, 0.74, 0.72);
      const e2 = e1.clone(); e2.position.x = 0.24;
      g.add(s, core, e1, e2); return { group: g };
    }

    // 6. GOLDEN BOSS / KNIGHT BOSS (Zirah Emas Terukir + Pedang Besar)
    if (nm.includes("boss") || nm.includes("golden") || +mob.hp_max >= 30000) {
      const h = buildSmoothCharacter3D({
        scale: 1.38, armor: 0xc48414, trim: 0xffe66b, legs: 0x4f2e08, hair: 0x260808, hairStyle: "spiky",
        hat: "crown", cape: 0xa8161e, weapon: "greatsword", weaponColor: 0xffb833, weaponGlow: 0x993d00, shield: true,
      });
      const bSw = buildNotchedGreatsword(brassMat, ironBladeMat, leatherMat, 1.3);
      bSw.position.set(0, -0.45, 0.22); bSw.rotation.x = Math.PI / 2.3;
      h.rightArm.add(bSw);
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeRedMat); eL.position.set(-0.085, 0.02, 0.245);
      const eR = eL.clone(); eR.position.x = 0.085;
      h.headGrp.add(eL, eR);
      return h;
    }

    // 7. DEFAULT: ORC / BANDIT / PENGINTAI BERTEKSTUR (Bulu, Mata Merah, Pedang Besar!)
    const rootG = new THREE.Group(); const bodyPivot = new THREE.Group(); rootG.add(bodyPivot);
    const orcM = new THREE.MeshStandardMaterial({ map: TEX3D.orcSkin, bumpMap: TEX3D.goblinBump, bumpScale: 0.08, roughness: 0.68 });
    const leftLeg = new THREE.Group(); leftLeg.position.set(-0.18, 0.54, 0);
    const lLegM = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.28, 8, 12), leatherMat); lLegM.position.y = -0.22; lLegM.castShadow = true; leftLeg.add(lLegM);
    const rightLeg = new THREE.Group(); rightLeg.position.set(0.18, 0.54, 0); rightLeg.add(lLegM.clone());
    bodyPivot.add(leftLeg, rightLeg);

    const upperBody = new THREE.Group(); upperBody.position.set(0, 0.54, 0); bodyPivot.add(upperBody);
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.62, 16), orcM); torso.position.y = 0.34; torso.castShadow = true;
    const pelt = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), furBrownMat); pelt.position.y = 0.54;
    const headGrp = new THREE.Group(); headGrp.position.set(0, 0.84, 0.04); upperBody.add(headGrp);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.265, 16, 14), orcM); head.castShadow = true;
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeRedMat); eL.position.set(-0.1, 0.02, 0.24);
    const eR = eL.clone(); eR.position.x = 0.1;
    headGrp.add(head, eL, eR);
    const leftArm = new THREE.Group(); leftArm.position.set(-0.4, 0.52, 0); leftArm.add(lLegM.clone());
    const rightArm = new THREE.Group(); rightArm.position.set(0.4, 0.52, 0);
    const bigSw = buildNotchedGreatsword(brassMat, ironBladeMat, leatherMat, 1.15);
    bigSw.position.set(0.04, -0.45, 0.2); bigSw.rotation.x = Math.PI / 2.4;
    rightArm.add(lLegM.clone(), bigSw);
    upperBody.add(torso, pelt, leftArm, rightArm);
    rootG.scale.setScalar(1.06);
    return { group: rootG, bodyPivot, upperBody, headGrp, leftLeg, rightLeg, leftArm, rightArm };
  }

"""
js = js[:i0] + new_build_monster + js[i1:]

# 2.5 Upgrade Bangunan, Genteng Pagoda, Kaktus Berduri, & Properti Desa (tong, kayu bakar, peti, tengkorak, papan, pohon sakura)
old_arch_start = "  // ==================== ARSITEKTUR 3D ===================="
old_arch_end = "  // ==================== OVERWORLD HERO & PET ===================="
a0 = js.find(old_arch_start)
a1 = js.find(old_arch_end)
assert a0 != -1 and a1 != -1 and a1 > a0, "Blok ARSITEKTUR 3D tidak ditemukan!"

new_arch = r"""  // ==================== ARSITEKTUR 3D BERTEKSTUR & PROPERTI FANTASI ====================
  function addPagodaPalace3D(x, z, roofColor = 0xb52420) {
    const g = new THREE.Group();
    const stoneM = new THREE.MeshStandardMaterial({ map: TEX3D.stoneWall, bumpMap: TEX3D.groundBump, bumpScale: 0.08, roughness: 0.85 });
    const wallM = new THREE.MeshStandardMaterial({ map: TEX3D.woodPlank, bumpMap: TEX3D.groundBump, bumpScale: 0.05, roughness: 0.78 });
    const redM = new THREE.MeshStandardMaterial({ color: 0x8f1f1c, roughness: 0.52 });
    const rTex = roofColor === 0x264b96 ? TEX3D.roofBlue : (roofColor === 0x3b7d3b ? TEX3D.roofTeal : (roofColor === 0x9e632b ? TEX3D.roofWood : TEX3D.roofRed));
    const roofM = new THREE.MeshStandardMaterial({ map: rTex, bumpMap: TEX3D.roofBump, bumpScale: 0.14, roughness: 0.48 });
    const goldM = new THREE.MeshStandardMaterial({ map: TEX3D.goldPlate, metalness: 0.72, roughness: 0.25 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.6, 5.2), stoneM); base.position.y = 0.3; base.castShadow = true; base.receiveShadow = true;
    const stair = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 1.4), stoneM); stair.position.set(0, 0.15, 3.1);
    const hall1 = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.7, 3.8), wallM); hall1.position.y = 1.95; hall1.castShadow = true;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.1, 0.14), redM); door.position.set(0, 1.65, 1.92);
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.55, 0.16), goldM); plaque.position.set(0, 3.1, 1.98);
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(6.6, 1.65, 4), roofM); roof1.position.y = 4.1; roof1.rotation.y = Math.PI / 4; roof1.castShadow = true;
    const hall2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.9, 2.8), wallM); hall2.position.y = 5.1; hall2.castShadow = true;
    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(4.2, 1.5, 4), roofM); roof2.position.y = 6.75; roof2.rotation.y = Math.PI / 4; roof2.castShadow = true;
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), goldM); spire.position.y = 7.75;
    g.add(base, stair, hall1, door, plaque, roof1, hall2, roof2, spire);
    [-3.4, -1.6, 1.6, 3.4].forEach(px => { const col = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.7, 12), redM); col.position.set(px, 1.95, 2.2); col.castShadow = true; g.add(col); });
    g.position.set(x, 0, z); worldGroup.add(g);
  }

  function addShopBuilding3D(x, z, type = "armor", rotY = 0) {
    const g = new THREE.Group();
    const woodM = new THREE.MeshStandardMaterial({ map: TEX3D.woodPlank, bumpMap: TEX3D.groundBump, bumpScale: 0.06, roughness: 0.82 });
    const wallM = type === "forge"
      ? new THREE.MeshStandardMaterial({ map: TEX3D.stoneWall, bumpMap: TEX3D.groundBump, bumpScale: 0.09, roughness: 0.88 })
      : woodM;
    const rTex = type === "forge" ? TEX3D.roofWood : (type === "dojo" ? TEX3D.roofTeal : (type === "warehouse" ? TEX3D.roofWood : TEX3D.roofBlue));
    const roofM = new THREE.MeshStandardMaterial({ map: rTex, bumpMap: TEX3D.roofBump, bumpScale: 0.14, roughness: 0.52 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.3, 3.8), new THREE.MeshStandardMaterial({ map: TEX3D.stoneWall, roughness: 0.9 })); base.position.y = 0.15; base.receiveShadow = true;
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.3, 2.8), wallM); body.position.set(0, 1.45, -0.2); body.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.7, 1.45, 4), roofM); roof.position.set(0, 3.3, -0.1); roof.rotation.y = Math.PI / 4; roof.castShadow = true;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.72, 0.6), woodM); counter.position.set(0, 0.66, 1.45);
    g.add(base, body, roof, counter);
    if (type === "forge") {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.6, 0.75), wallM); ch.position.set(1.4, 3.2, -0.9);
      const fire = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff621a })); fire.position.set(1.5, 0.75, 1.1);
      g.add(ch, fire);
    } else if (type === "warehouse") {
      [[-1.4, 1.3], [-1.4, 0.65], [1.4, 1.25]].forEach(([cx, cz]) => { const cr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), woodM); cr.position.set(cx, 0.61, cz); cr.castShadow = true; g.add(cr); });
    } else if (type === "dojo") {
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0x38f0ff })); orb.position.set(0, 4.35, -0.1); g.add(orb);
    }
    // Tambah tong kayu di sudut toko (referensi 1000355515 & 1000355516)
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.23, 0.62, 12), woodM);
    barrel.position.set(-1.9, 0.31, 1.2); barrel.castShadow = true; g.add(barrel);
    g.position.set(x, 0, z); g.rotation.y = rotY; worldGroup.add(g);
  }

  function addCityGate3D(x, z, rotY = 0, roofColor = 0xa82420) {
    const g = new THREE.Group();
    const stoneM = new THREE.MeshStandardMaterial({ map: TEX3D.stoneWall, bumpMap: TEX3D.groundBump, bumpScale: 0.08, roughness: 0.9 });
    const rTex = roofColor === 0x264b96 ? TEX3D.roofBlue : (roofColor === 0x8f5626 || roofColor === 0x6b4423 ? TEX3D.roofWood : TEX3D.roofRed);
    const roofM = new THREE.MeshStandardMaterial({ map: rTex, bumpMap: TEX3D.roofBump, bumpScale: 0.14, roughness: 0.5 });
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.4, 1.1), stoneM); p1.position.set(-1.9, 1.7, 0); p1.castShadow = true;
    const p2 = p1.clone(); p2.position.x = 1.9;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.75, 1.3), stoneM); beam.position.y = 3.6; beam.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.3, 4), roofM); roof.position.y = 4.55; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
    g.add(p1, p2, beam, roof); g.position.set(x, 0, z); g.rotation.y = rotY; worldGroup.add(g);
  }

  function addTree3D(x, z, desert = false, blossom = false) {
    const g = new THREE.Group();
    if (desert) {
      // Kaktus Saguaro gurun bertekstur bergaris & bercabang (ganti tabung polos!)
      const cM = new THREE.MeshStandardMaterial({ map: TEX3D.cactus, bumpMap: TEX3D.goblinBump, bumpScale: 0.06, roughness: 0.85 });
      const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.35, 8, 12), cM); stem.position.y = 0.82; stem.castShadow = true;
      const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.52, 6, 10), cM); armL.position.set(-0.34, 1.0, 0); armL.rotation.z = 0.45;
      const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.45, 6, 10), cM); armR.position.set(0.32, 0.85, 0); armR.rotation.z = -0.5;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), new THREE.MeshStandardMaterial({ map: TEX3D.stoneWall, roughness: 0.95 }));
      rock.scale.set(1.2, 0.65, 1); rock.position.set(0.36, 0.16, 0.28);
      g.add(stem, armL, armR, rock);
    } else {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.24, 1.25, 10), new THREE.MeshStandardMaterial({ map: TEX3D.bark, bumpMap: TEX3D.groundBump, bumpScale: 0.08, roughness: 0.9 }));
      trunk.position.y = 0.62; trunk.castShadow = true;
      if (blossom) {
        const pM = new THREE.MeshStandardMaterial({ color: 0xd98aa0, roughness: 0.82 });
        [[0, 1.85, 0, 0.82], [-0.55, 1.65, 0.25, 0.55], [0.5, 1.7, -0.2, 0.6], [0.1, 2.25, 0.1, 0.52]].forEach(([bx, by, bz, br]) => {
          const cf = new THREE.Mesh(new THREE.DodecahedronGeometry(br, 1), pM); cf.position.set(bx, by, bz); cf.castShadow = true; g.add(cf);
        });
      } else {
        const lM = new THREE.MeshStandardMaterial({ color: 0x2c6e2f, bumpMap: TEX3D.groundBump, bumpScale: 0.06, roughness: 0.85 });
        const l1 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.45, 10), lM); l1.position.y = 1.68; l1.castShadow = true;
        const l2 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.15, 10), new THREE.MeshStandardMaterial({ color: 0x3b8c3b, roughness: 0.85 })); l2.position.y = 2.4; l2.castShadow = true;
        g.add(l1, l2);
      }
      g.add(trunk);
    }
    g.position.set(x, 0, z); worldGroup.add(g);
  }

  function addFantasyProp3D(kind, x, z) {
    const g = new THREE.Group();
    const woodM = new THREE.MeshStandardMaterial({ map: TEX3D.woodPlank, roughness: 0.85 });
    const boneM = new THREE.MeshStandardMaterial({ map: TEX3D.bone, roughness: 0.65 });
    if (kind === "barrel") {
      const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.68, 12), woodM); b1.position.y = 0.34; b1.castShadow = true;
      const b2 = b1.clone(); b2.position.set(0.55, 0.3, 0.2); b2.scale.setScalar(0.85);
      g.add(b1, b2);
    } else if (kind === "logs") {
      for (let i = 0; i < 3; i++) {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 8), new THREE.MeshStandardMaterial({ map: TEX3D.bark, roughness: 0.9 }));
        lg.rotation.z = Math.PI / 2; lg.position.set(0, 0.14 + (i === 2 ? 0.2 : 0), i === 2 ? 0.12 : i * 0.26); lg.castShadow = true; g.add(lg);
      }
    } else if (kind === "skull") {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.15, 8), woodM); pole.position.y = 0.57;
      const sk = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), boneM); sk.position.set(0, 1.18, 0.06); sk.castShadow = true;
      const bCross = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 6), woodM); bCross.rotation.z = Math.PI / 2; bCross.position.y = 0.85;
      g.add(pole, sk, bCross);
    } else if (kind === "sign") {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.4, 8), woodM); post.position.y = 0.7;
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.08), woodM); board.position.y = 1.12; board.castShadow = true;
      g.add(post, board);
    } else if (kind === "brazier") {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.22, 0.36, 12), new THREE.MeshStandardMaterial({ map: TEX3D.stoneWall, roughness: 0.85 })); bowl.position.y = 0.18;
      const fire = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), new THREE.MeshBasicMaterial({ color: 0xff6b1a })); fire.position.y = 0.5;
      g.add(bowl, fire);
    }
    g.position.set(x, 0, z); worldGroup.add(g);
  }

  function addLantern3D(x, z, color = 0xff9933) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 10), new THREE.MeshStandardMaterial({ map: TEX3D.bark, roughness: 0.8 })); pole.position.y = 1.1;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), new THREE.MeshBasicMaterial({ color })); lamp.position.y = 2.25;
    g.add(pole, lamp); g.position.set(x, 0, z); worldGroup.add(g);
  }

"""
js = js[:a0] + new_arch + js[a1:]

# 2.6 Aktifkan bumpMap di lantai 3D agar ubin & pasir terlihat bertekstur tajam
rep_req(
    'new THREE.MeshStandardMaterial({ map: groundTexture, roughness: 0.9, metalness: 0.04 })',
    'new THREE.MeshStandardMaterial({ map: groundTexture, bumpMap: TEX3D.groundBump, bumpScale: 0.16, roughness: 0.94, metalness: 0.03 })',
    "ground-bump"
)

# 2.7 Tambah properti desa fantasi & pohon sakura saat buildMap3D()
rep_req(
    '      [[3.5, 4], [26.5, 4], [3.5, 26], [26.5, 26], [9, 4], [21, 4]].forEach(([tx, tz]) => addTree3D(tx, tz, false));',
    '      [[3.5, 4], [26.5, 4], [3.5, 26], [26.5, 26]].forEach(([tx, tz]) => addTree3D(tx, tz, false, true));\n      [[9, 4], [21, 4]].forEach(([tx, tz]) => addTree3D(tx, tz, false, false));\n      addFantasyProp3D("barrel", 10.2, 10.8); addFantasyProp3D("logs", 19.6, 10.8); addFantasyProp3D("brazier", 12.2, 8.2); addFantasyProp3D("brazier", 17.8, 8.2);',
    "city-props"
)
rep_req(
    '      addLantern3D(9.5, 8, 0xffaa33); addLantern3D(14.5, 8, 0xffaa33);',
    '      addLantern3D(9.5, 8, 0xffaa33); addLantern3D(14.5, 8, 0xffaa33);\n      addFantasyProp3D("barrel", 7.2, 14.5); addFantasyProp3D("logs", 16.5, 9.0); addFantasyProp3D("sign", 11.2, 14.8); addFantasyProp3D("skull", 6.2, 7.2); addFantasyProp3D("skull", 17.5, 17.2); addFantasyProp3D("brazier", 9.6, 13.8);',
    "village-props"
)

# 2.8 Warna nama monster merah tegas di map & penanda NPC (! / ?) ala referensi 1000355515.png
rep_req(
    'const lblCol = isQuest ? "#ffe878" : (isBoss ? "#ff8cff" : "#ff858d");',
    'const lblCol = isQuest ? "#ffe878" : (isBoss ? "#ff6eff" : "#ff4545");',
    "mob-label-red"
)
rep_req(
    '      const lbl = makeLabelSprite(n.name, n.type === 3 ? "#7aff9e" : "#4affff", true);\n      lbl.position.y = n.type === 3 ? 2.95 : 2.38;\n      grp.add(lbl);',
    '      const lbl = makeLabelSprite(n.name, n.type === 3 ? "#7aff9e" : "#4affff", true);\n      lbl.position.y = n.type === 3 ? 2.95 : 2.38;\n      grp.add(lbl);\n      if (n.type !== 3) {\n        const sym = n.type === 2 ? "🛒" : (n.type === 7 ? "📘" : "!");\n        const qIc = makeLabelSprite(sym, n.type === 9 ? "#ffdf4a" : "#7affff", false);\n        qIc.scale.set(1.65, 0.55, 1); qIc.position.y = 3.05; grp.add(qIc);\n      }',
    "npc-quest-marker"
)

# 2.9 Integrasi Pop-Up Notifikasi MMORPG di Teleport, NPC, Quest, Gear, Battle & Peti
rep_opt(
    '    showToast(m.safeZone ? `${m.name} (Zona Aman Kota)` : `${m.name}: ${aliveCnt} musuh 3D aktif di map!`);',
    '    showWorldAlert(m.safeZone ? `🏰 ${m.name} — Zona Aman` : `⚔️ ${m.name} (${aliveCnt} Musuh 3D Aktif)`, m.zoneType === "boss");\n    mmorpgNotify(m.name, m.zoneLabel, m.zoneType === "boss" ? "danger" : (m.safeZone ? "t2" : "t1"), m.safeZone ? "🛡️" : "⚔️");',
    "teleport-notif"
)
rep_opt(
    '    updateBattleUI(`⚔️ Bertemu ${battle.enemy.name} di ${curMap().name}! Giliran kamu.`);',
    '    showWorldAlert(`⚔️ ${battle.enemy.name} Lv.${battle.enemy.level}`, mobObj.isBoss);\n    mmorpgNotify(`Battle: ${battle.enemy.name}`, `Lv.${battle.enemy.level} • HP ${battle.enemy.maxHp.toLocaleString()}`, mobObj.isBoss ? "t3" : "danger", mobObj.isBoss ? "🔥" : "👹");\n    updateBattleUI(`⚔️ Bertemu ${battle.enemy.name} di ${curMap().name}! Giliran kamu.`);',
    "battle-start-notif"
)
rep_opt(
    '    audio.playSfx("sfx_equip"); saveState(); showToast(`Dipakai: ${g.name}`);',
    '    audio.playSfx("sfx_equip"); saveState(); mmorpgNotify(`${g.name} x 1`, "Gear dipakai ke Karakter", "t4", "⚔️");',
    "claim-gear-notif"
)
rep_opt(
    '    addChat("[LOOT 3D]", `Peti ${loot.label} dibuka! +${loot.copper} Copper & ${loot.items.length} item masuk tas.`);',
    '    addChat("[LOOT 3D]", `Peti ${loot.label} dibuka! +${loot.copper} Copper & ${loot.items.length} item masuk tas.`);\n      mmorpgNotify(`+${loot.copper.toLocaleString()} Copper`, `Peti ${loot.label} Dibuka`, "t4", "🪙");\n      (loot.items || []).slice(0, 3).forEach(it => mmorpgNotify(`${it.name} x ${it.qty}`, `Tier ${it.tier || 1} masuk Tas`, `t${it.tier || 1}`, "🎁"));',
    "v8-battle-chest-notif"
)
rep_opt(
    '    addChat("[LOOT 3D]", `Peti ${ch.loot.label} dibuka! ${summary}`);',
    '    addChat("[LOOT 3D]", `Peti ${ch.loot.label} dibuka! ${summary}`);\n    (ch.loot.items || []).slice(0, 3).forEach(it => mmorpgNotify(`${it.name} x ${it.qty}`, `Drop dari Peti ${ch.loot.label}`, `t${it.tier || 1}`, "🎁"));',
    "v8-world-chest-notif"
)
rep_opt(
    '      showToast(`Hadiah Quest +${q.rewardCopper.toLocaleString()} Copper & +${q.rewardExp} EXP!`);',
    '      mmorpgNotify(`Quest Selesai!`, `+${q.rewardCopper.toLocaleString()} Copper • +${q.rewardExp} EXP`, "t4", "📜");',
    "claim-quest-v8-notif"
)
rep_opt(
    '      showToast(`Hadiah Quest +${q.rewardCopper.toLocaleString()} Copper!`);',
    '      mmorpgNotify(`Quest Selesai!`, `+${q.rewardCopper.toLocaleString()} Copper`, "t4", "📜");',
    "claim-quest-v7-notif"
)
rep_opt(
    '      showToast(`Digunakan: ${it.name}`);',
    '      mmorpgNotify(`${it.name} x 1`, "HP +8000 • MP +4000", "t1", "🧪");',
    "use-potion-notif"
)

# 2.10 Beri warna border kelangkaan pada item di menu Bag (referensi 1000355514.jpg)
js = js.replace(
    'class="card"><div class="card-info"><b>${it.name}${it.tier ? `<span class="rar-tag t${it.tier}">',
    'class="card rar-${it.tier || 1}"><div class="card-info"><b>${it.name}${it.tier ? `<span class="rar-tag t${it.tier}">'
)

# 2.11 Tambah tombol Uji Cepat di MOD / GM Panel (Tes Notif MMORPG & Ke Desa Barat Goblin)
rep_opt(
    '          <div class="card"><div class="card-info"><b>Bingkai Avatar (216.png)</b>',
    '          <div class="card"><div class="card-info"><b>👹 Lihat Goblin Hijau 3D</b><small>Teleport langsung ke West Starter Village (Prairie Goblin).</small></div><button class="btn red" onclick="PVTK.tp(2,12,12)">Ke Goblin</button></div>\n          <div class="card"><div class="card-info"><b>🔔 Tes Pop-Up Notif MMORPG</b><small>Munculkan notifikasi drop item & World Alert banner.</small></div><button class="btn" onclick="PVTK.demoNotif()">Tes Notif</button></div>\n          <div class="card"><div class="card-info"><b>Bingkai Avatar (216.png)</b>',
    "gm-demo-buttons"
)
rep_opt(
    '    toggleGod: () => { state.gmGod = !state.gmGod; saveState(); PVTK.openModal("gm"); },',
    '    toggleGod: () => { state.gmGod = !state.gmGod; saveState(); PVTK.openModal("gm"); },\n    demoNotif: () => { closeModal(); showWorldAlert("🔥 [EVENT] Naga Api Kuno Bangkit di Altar Naga!", true); mmorpgNotify("Pedang Naga Hitam x 1", "Legendaris • Drop Boss", "t4", "⚔️"); setTimeout(() => mmorpgNotify("Bahu Besi Perak x 1", "Epik • Masuk ke Tas", "t3", "🛡️"), 260); },',
    "demoNotif-method"
)

js_p.write_text(js, encoding="utf-8")
print("[GAME3D v9 OK] Tekstur PBR fantasi, Goblin hijau mata merah pedang besar, properti desa & pop-up MMORPG aktif!")
