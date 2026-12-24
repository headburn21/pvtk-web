#!/usr/bin/env python3
"""PVTK Web 3D v10 Upgrader — Full Visual & Mechanic Sync with Reference 1000355515_2.png"""
import re
from pathlib import Path

ROOT = Path.home() / "pvtk_web"

# ==================== 1. PATCH style.css ====================
css_p = ROOT / "style.css"
css = css_p.read_text(encoding="utf-8")

css_v10 = r"""
/* v10: Reference MMORPG Right Action Rail, + Stat Pulse, PK Tag, Outpost Loot Bar & Menu FAB */
.stat-plus-dot {
  position:absolute; bottom:-3px; right:-5px; width:19px; height:19px; border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#7dff8e,#1a8f34); border:1.5px solid #e6ffea;
  color:#fff; font-size:13px; font-weight:900; line-height:16px; text-align:center;
  z-index:5; box-shadow:0 0 10px rgba(72,255,112,.85); animation:v10Pulse 1.3s infinite;
}
.stat-plus-dot.hidden { display:none; }
@keyframes v10Pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.16)} }

.align-tag {
  font-size:11px; font-weight:900; padding:1px 5px; border-radius:5px; cursor:pointer;
  color:#7affb2; background:rgba(12,32,20,.72); border:1px solid #4ae68a;
  text-shadow:0 1px 2px #000; align-self:flex-start; margin-top:2px; white-space:nowrap;
}
.align-tag.pk { color:#ff646e; background:rgba(58,10,14,.82); border-color:#ff4757; }

/* Right Vertical Action Rail ala Referensi (VIP / Toko / Auto / Asisten / Hadiah / MOD) */
.ref-rail {
  position:absolute; top:122px; right:5px; display:flex; flex-direction:column;
  align-items:center; gap:5px; z-index:13; pointer-events:auto;
}
.rail-btn {
  position:relative; width:46px; background:transparent; border:0; padding:0;
  display:flex; flex-direction:column; align-items:center; cursor:pointer;
}
.rail-btn:active { transform:scale(.9); }
.rail-ic {
  width:38px; height:38px; border-radius:50%;
  background:radial-gradient(circle at 35% 28%,#3b4f75,#141d30);
  border:2px solid #e5b853; box-shadow:0 3px 9px rgba(0,0,0,.8);
  display:flex; align-items:center; justify-content:center; font-size:19px;
}
.rail-btn.vip .rail-ic { background:radial-gradient(circle at 35% 28%,#e63a2e,#7a100a); border-color:#ffe066; }
.rail-btn.shop .rail-ic { background:radial-gradient(circle at 35% 28%,#2b6cc4,#112d5c); }
.rail-btn.auto .rail-ic { background:radial-gradient(circle at 35% 28%,#4b5669,#1c222e); }
.rail-btn.auto.on .rail-ic {
  background:radial-gradient(circle at 35% 28%,#45e87a,#0f6b2e);
  border-color:#b8ffd0; box-shadow:0 0 14px rgba(72,255,130,.95);
}
.rail-btn.helper .rail-ic { background:radial-gradient(circle at 35% 28%,#b87d44,#523214); }
.rail-btn.gift .rail-ic { background:radial-gradient(circle at 35% 28%,#de2f3c,#780e16); border-color:#ffd84d; }
.rail-btn.mod .rail-ic { background:radial-gradient(circle at 35% 28%,#2a7de1,#13428c); font-size:10px; font-weight:900; color:#fff; }
.rail-lbl {
  margin-top:-4px; font-size:9.5px; font-weight:900; color:#ffe985; line-height:11px;
  text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000,0 1px 3px #000;
  white-space:nowrap;
}
.rail-dot {
  position:absolute; top:-2px; right:2px; min-width:14px; height:14px; border-radius:50%;
  background:#ff2e3b; border:1.5px solid #fff; color:#fff; font-size:8.5px; font-weight:900;
  display:flex; align-items:center; justify-content:center;
}
.rail-dot.hidden { display:none; }

/* Tombol Bulat Menu Kanan Bawah ala Referensi */
.ref-menu-fab {
  position:absolute; right:6px; bottom:56px; width:46px; z-index:14;
  background:transparent; border:0; padding:0; display:flex; flex-direction:column;
  align-items:center; cursor:pointer;
}
.ref-menu-fab .rail-ic {
  width:40px; height:40px; background:radial-gradient(circle at 35% 30%,#6e5420,#261b08);
  border:2px solid #ffd25a; color:#ffe985; font-size:19px;
}
.cam-bar { left:6px !important; right:auto !important; bottom:116px !important; }
.side-left { top:86px !important; }

/* Pop-Up Notifikasi Item Sisi Kiri (Hộ Vai Kim Trụ x 1 style) */
#mmorpg-notif-stack {
  position:absolute; top:166px; left:6px; width:228px; max-width:68vw;
  display:flex; flex-direction:column; gap:5px; z-index:36; pointer-events:none;
}
.mn-pop {
  display:flex; align-items:center; gap:7px;
  background:linear-gradient(90deg,rgba(14,16,22,.94),rgba(14,16,22,.78) 78%,rgba(14,16,22,0));
  border-left:3px solid #d4a74a; border-radius:4px 10px 10px 4px;
  padding:5px 10px 5px 5px; box-shadow:0 3px 12px rgba(0,0,0,.65);
  transform:translateX(-115%); opacity:0;
  transition:transform .28s cubic-bezier(.2,1.25,.35,1), opacity .26s ease;
}
.mn-pop.show { transform:translateX(0); opacity:1; }
.mn-pop.out { transform:translateX(-18px); opacity:0; }
.mn-ic {
  width:28px; height:28px; flex-shrink:0; border-radius:6px;
  background:radial-gradient(circle at 35% 30%,#384664,#141a28);
  border:1.5px solid #c9a24b; display:flex; align-items:center; justify-content:center; font-size:15px;
}
.mn-tx { display:flex; flex-direction:column; min-width:0; }
.mn-title { font-size:11.5px; font-weight:900; color:#fff2b2; text-shadow:0 1px 3px #000; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mn-sub { font-size:9.5px; font-weight:700; color:#c8daf5; text-shadow:0 1px 2px #000; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mn-pop.t1 { border-left-color:#4ae68a; } .mn-pop.t1 .mn-title { color:#9effc4; }
.mn-pop.t2 { border-left-color:#40c8ff; } .mn-pop.t2 .mn-title { color:#9ee2ff; }
.mn-pop.t3 { border-left-color:#d46bff; } .mn-pop.t3 .mn-title { color:#f0c2ff; }
.mn-pop.t4 { border-left-color:#ffd24a; } .mn-pop.t4 .mn-title { color:#fff08a; }
.mn-pop.danger { border-left-color:#ff4554; } .mn-pop.danger .mn-title { color:#ff96a0; }

#mmorpg-world-alert {
  position:absolute; top:66px; left:50%; transform:translateX(-50%) translateY(-18px) scale(.94);
  min-width:230px; max-width:92vw; padding:6px 16px; border-radius:20px;
  background:linear-gradient(90deg,rgba(18,12,8,0),rgba(28,18,10,.92) 15%,rgba(28,18,10,.92) 85%,rgba(18,12,8,0));
  border-top:1.5px solid #ffd25a; border-bottom:1.5px solid #ffd25a;
  color:#ffe985; font-size:12px; font-weight:900; text-align:center;
  text-shadow:0 2px 4px #000; z-index:37; pointer-events:none; opacity:0;
  transition:opacity .28s ease, transform .28s cubic-bezier(.22,1.25,.4,1);
}
#mmorpg-world-alert.show { opacity:1; transform:translateX(-50%) translateY(0) scale(1); }
#mmorpg-world-alert.boss { border-color:#ff5460; color:#ffb3b8; }
"""

if "/* v10:" not in css:
    css = css.rstrip() + "\n" + css_v10
    css_p.write_text(css, encoding="utf-8")
    print("[CSS OK] Style v10 (Right Rail, + Stat Pulse, PK Tag, Menu FAB & Loot Pop-up) dipasang.")
else:
    print("[CSS SKIP] Style v10 sudah terpasang.")

# ==================== 2. PATCH game3d.js ====================
js_p = ROOT / "game3d.js"
js = js_p.read_text(encoding="utf-8")

if "/* PVTK_V10_REF_INSTALLED */" in js:
    print("[GAME3D SKIP] v10 sudah terpasang sebelumnya.")
    raise SystemExit(0)

# 2.1 Update ver-badge ke v10 3D
js = re.sub(r'<span class="ver-badge">v\d+ 3D</span>', lambda m: '<span class="ver-badge">v10 3D</span>', js, count=1)

# 2.2 Tambah lencana "+" hijau di avatar & tag Damai/PK di samping bar HP
if 'id="hud-stat-plus"' not in js:
    js = js.replace(
        '<span class="lv-pill" id="hud-lv">99</span>',
        '<span class="lv-pill" id="hud-lv">99</span>\n            <span class="stat-plus-dot" id="hud-stat-plus" title="Poin Stat Tersedia!">+</span>',
        1
    )
if 'id="hud-align"' not in js:
    js = js.replace(
        '<div class="pet-slot"',
        '<span class="align-tag" id="hud-align" onclick="PVTK.toggleAlign()" title="Mode Damai / PK">Damai</span>\n          <div class="pet-slot"',
        1
    )

# 2.3 Ganti side-right menjadi Bilah Kanan MMORPG ala Referensi + Tombol Menu kanan bawah
ref_rail_html = """    <div class="ref-rail overworld-only">
      <button class="rail-btn vip" onclick="PVTK.openVipShop()"><span class="rail-ic">🪙</span><span class="rail-lbl">VIP</span></button>
      <button class="rail-btn shop" onclick="PVTK.openModal('shop',1)"><span class="rail-ic">🏪</span><span class="rail-lbl">Toko</span></button>
      <button class="rail-btn auto" id="rail-auto" onclick="PVTK.toggleAuto()"><span class="rail-ic">🎮</span><span class="rail-lbl" id="rail-auto-tx">Auto</span></button>
      <button class="rail-btn helper" onclick="PVTK.openHelper()"><span class="rail-ic">🦉</span><span class="rail-lbl">Asisten</span></button>
      <button class="rail-btn gift" onclick="PVTK.openGift()"><span class="rail-ic">🎁</span><span class="rail-lbl">Hadiah</span><span class="rail-dot" id="gift-dot">1</span></button>
      <button class="rail-btn mod" onclick="PVTK.openModal('gm')"><span class="rail-ic">MOD</span><span class="rail-lbl">GM</span></button>
    </div>
    <button class="ref-menu-fab overworld-only" onclick="PVTK.toggleMenu()" title="Buka/Tutup Menu Bawah"><span class="rail-ic">☰</span><span class="rail-lbl">Menu</span></button>"""

js, n_rail = re.subn(r'<div class="side-right overworld-only">[\s\S]*?</div>', lambda m: ref_rail_html, js, count=1)
assert n_rail == 1, "Blok .side-right overworld-only tidak ditemukan!"

# 2.4 Pastikan container notif kiri & world alert tersedia (bahkan bila mulai dari v7/v8)
if 'id="mmorpg-notif-stack"' not in js:
    js = js.replace(
        '<div class="toast" id="toast"></div>',
        '<div id="mmorpg-world-alert"></div>\n    <div id="mmorpg-notif-stack"></div>\n    <div class="toast" id="toast"></div>',
        1
    )

# 2.5 Tambah field state v10 (pkMode, autoHunt, autoHealPct, giftClaims)
js = js.replace(
    'gmGod: false, gmOneHit: false,',
    'gmGod: false, gmOneHit: false, pkMode: false, autoHunt: false, autoHealPct: 55, giftClaimedCount: 0, lastGiftAt: 0,',
    1
)

# 2.6 Suntikkan Modul v10 Lengkap (REF_TEX, Outpost 3D Props, Feral Brute & Green Goblin Wrapper, Auto-Hunt Engine, Notif Fallback)
v10_module = r"""
  /* PVTK_V10_REF_INSTALLED */
  // ==================== v10: REFERENCE OUTPOST 3D, MONSTER BRUTE & AUTO-HUNT ENGINE ====================
  const v10Notif = (title, sub = "", style = "t4", icon = "🎁") => {
    if (typeof mmorpgNotify === "function") return mmorpgNotify(title, sub, style, icon);
    const stack = document.getElementById("mmorpg-notif-stack");
    if (!stack) return;
    while (stack.children.length >= 4) stack.removeChild(stack.firstChild);
    const el = document.createElement("div");
    el.className = `mn-pop ${style}`;
    el.innerHTML = `<div class="mn-ic">${icon}</div><div class="mn-tx"><div class="mn-title">${title}</div>${sub ? `<div class="mn-sub">${sub}</div>` : ""}</div>`;
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => { el.classList.remove("show"); el.classList.add("out"); setTimeout(() => el.remove(), 300); }, 3200);
  };
  let _v10AlertT = null;
  const v10Alert = (text, isBoss = false) => {
    if (typeof showWorldAlert === "function") return showWorldAlert(text, isBoss);
    const el = document.getElementById("mmorpg-world-alert");
    if (!el) return;
    el.textContent = text; el.className = (isBoss ? "boss " : "") + "show";
    clearTimeout(_v10AlertT); _v10AlertT = setTimeout(() => el.classList.remove("show"), 3000);
  };

  const REF_TEX = (() => {
    const mk = (sz, fn, rx = 1, ry = 1) => {
      const cv = document.createElement("canvas"); cv.width = sz; cv.height = sz;
      fn(cv.getContext("2d"), sz);
      const t = new THREE.CanvasTexture(cv);
      t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
      t.encoding = THREE.sRGBEncoding; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
      return t;
    };
    const hutRoof = mk(256, (c, s) => {
      c.fillStyle = "#8a683a"; c.fillRect(0, 0, s, s);
      for (let x = 0; x < s; x += 22) {
        c.fillStyle = (x / 22) % 2 ? "#a68049" : "#78582e"; c.fillRect(x, 0, 19, s);
        c.fillStyle = "#2b1b0c"; c.fillRect(x + 19, 0, 3, s);
      }
      c.fillStyle = "rgba(42,26,12,0.45)";
      c.fillRect(0, 74, s, 10); c.fillRect(0, 174, s, 10);
    }, 2, 1);
    const bruteSkin = mk(128, (c, s) => {
      c.fillStyle = "#7a4d54"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 360; i++) {
        const x = ((i * 53) % s), y = ((i * 97) % s);
        c.fillStyle = i % 3 === 0 ? "rgba(156,96,104,0.38)" : "rgba(46,24,30,0.42)";
        c.beginPath(); c.arc(x, y, 2 + (i % 7), 0, Math.PI * 2); c.fill();
      }
    });
    const goblinTex = mk(128, (c, s) => {
      c.fillStyle = "#3c7c28"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 380; i++) {
        const x = ((i * 41) % s), y = ((i * 83) % s);
        c.fillStyle = i % 2 ? "rgba(108,176,58,0.36)" : "rgba(26,56,16,0.42)";
        c.beginPath(); c.arc(x, y, 2 + (i % 6), 0, Math.PI * 2); c.fill();
      }
    });
    const tuskTex = mk(128, (c, s) => {
      const g = c.createLinearGradient(0, s, 0, 0);
      g.addColorStop(0, "#6e7366"); g.addColorStop(0.55, "#b7bfa8"); g.addColorStop(1, "#e8ecdc");
      c.fillStyle = g; c.fillRect(0, 0, s, s);
    });
    const ruinStone = mk(128, (c, s) => {
      c.fillStyle = "#737a76"; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 180; i++) {
        c.fillStyle = i % 3 === 0 ? "rgba(74,112,56,0.38)" : (i % 2 ? "rgba(165,172,166,0.3)" : "rgba(42,46,44,0.35)");
        c.beginPath(); c.arc((i * 37) % s, (i * 71) % s, 3 + (i % 8), 0, Math.PI * 2); c.fill();
      }
    });
    return { hutRoof, bruteSkin, goblinTex, tuskTex, ruinStone };
  })();

  let refFireOrbs = [];

  // 1. Gubuk Pos Penjaga Beratap Papan Miring + Kayu Bakar + Tengkorak (Pusat Referensi!)
  function addOutpostHut3D(x, z, rotY = 0) {
    const g = new THREE.Group();
    const woodM = new THREE.MeshStandardMaterial({ map: REF_TEX.hutRoof, roughness: 0.82 });
    const postM = new THREE.MeshStandardMaterial({ color: 0x52341b, roughness: 0.9 });
    const boneM = new THREE.MeshStandardMaterial({ map: REF_TEX.tuskTex, roughness: 0.6 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 2.8), new THREE.MeshStandardMaterial({ map: REF_TEX.ruinStone, roughness: 0.95 }));
    base.position.y = 0.1; base.receiveShadow = true;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.1, 0.22), woodM); backWall.position.set(0, 1.15, -1.1); backWall.castShadow = true;
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.0, 2.3), woodM); sideWall.position.set(1.4, 1.1, 0); sideWall.castShadow = true;
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 2.3, 8), postM); p1.position.set(-1.35, 1.25, 1.1); p1.castShadow = true;
    const p2 = p1.clone(); p2.position.set(1.35, 1.25, 1.1);
    const p3 = p1.clone(); p3.position.set(-1.35, 1.25, -1.1);
    // Atap papan miring berbalok khas referensi
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.18, 3.3), woodM);
    roof.position.set(0, 2.52, 0.05); roof.rotation.x = 0.32; roof.castShadow = true;
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.22, 0.24), postM); ridge.position.set(0, 2.95, -1.35);
    // Tumpukan kayu bakar + tulang raksasa & tengkorak di samping gubuk
    for (let i = 0; i < 4; i++) {
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.05, 8), postM);
      lg.rotation.z = Math.PI / 2; lg.position.set(1.85, 0.14 + (i >= 3 ? 0.22 : 0), -0.35 + (i % 3) * 0.28); lg.castShadow = true; g.add(lg);
    }
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), boneM); skull.position.set(-1.55, 0.24, 1.35); skull.castShadow = true;
    const bigBone = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.88, 8), boneM); bigBone.rotation.z = Math.PI / 2; bigBone.rotation.y = 0.5; bigBone.position.set(-1.1, 0.12, 1.48);
    // Tong kayu di sisi kiri
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.78, 12), woodM); barrel.position.set(-2.15, 0.39, 0.1); barrel.castShadow = true;
    g.add(base, backWall, sideWall, p1, p2, p3, roof, ridge, skull, bigBone, barrel);
    g.position.set(x, 0, z); g.rotation.y = rotY;
    worldGroup.add(g);
  }

  // 2. Alas Batu Reruntuhan Bertengkorak (Kanan Atas Referensi)
  function addRuinBasin3D(x, z) {
    const g = new THREE.Group();
    const stM = new THREE.MeshStandardMaterial({ map: REF_TEX.ruinStone, roughness: 0.9 });
    const boneM = new THREE.MeshStandardMaterial({ map: REF_TEX.tuskTex, roughness: 0.65 });
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.34, 14), stM); slab.position.y = 0.17; slab.receiveShadow = true; slab.castShadow = true;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.16, 8, 18), stM); rim.rotation.x = Math.PI / 2; rim.position.y = 0.38;
    const sk = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), boneM); sk.position.set(0.18, 0.54, 0.15); sk.castShadow = true;
    const eM = new THREE.MeshBasicMaterial({ color: 0x161616 });
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), eM); e1.position.set(0.06, 0.56, 0.43);
    const e2 = e1.clone(); e2.position.x = 0.3;
    g.add(slab, rim, sk, e1, e2); g.position.set(x, 0, z); worldGroup.add(g);
  }

  // 3. Taring Raksasa Mencuat dari Tanah (Kanan Tengah Referensi)
  function addBeastTusk3D(x, z, rotY = 0, sc = 1.0) {
    const g = new THREE.Group();
    const tuskM = new THREE.MeshStandardMaterial({ map: REF_TEX.tuskTex, roughness: 0.55 });
    const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.85, 10), tuskM); seg1.position.y = 0.4; seg1.rotation.z = -0.22; seg1.castShadow = true;
    const seg2 = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 10), tuskM); seg2.position.set(0.28, 1.12, 0); seg2.rotation.z = -0.55; seg2.castShadow = true;
    g.add(seg1, seg2); g.position.set(x, 0, z); g.rotation.y = rotY; g.scale.setScalar(sc); worldGroup.add(g);
  }

  // 4. Papan Penunjuk Kayu + Tunggul Berkapak (Kanan Bawah Referensi)
  function addSignpostAxe3D(x, z) {
    const g = new THREE.Group();
    const woodM = new THREE.MeshStandardMaterial({ map: REF_TEX.hutRoof, roughness: 0.88 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.65, 8), woodM); post.position.y = 0.82; post.castShadow = true;
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 0.1), woodM); board.position.set(0, 1.28, 0.04); board.castShadow = true;
    const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.42, 10), woodM); stump.position.set(-0.78, 0.21, 0.42); stump.castShadow = true;
    const axeH = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.72, 6), woodM); axeH.position.set(-0.62, 0.62, 0.42); axeH.rotation.z = -0.55;
    const axeB = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.05), new THREE.MeshStandardMaterial({ color: 0x9aa4b5, metalness: 0.78, roughness: 0.28 }));
    axeB.position.set(-0.78, 0.46, 0.42); axeB.rotation.z = -0.25;
    g.add(post, board, stump, axeH, axeB); g.position.set(x, 0, z); worldGroup.add(g);
  }

  // 5. Kuali Api Menyala di Dekat Pedagang (Bawah Tengah Referensi)
  function addFireCauldron3D(x, z) {
    const g = new THREE.Group();
    const rimM = new THREE.MeshStandardMaterial({ color: 0x5c4326, metalness: 0.45, roughness: 0.65 });
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.34, 0.42, 14), rimM); bowl.position.y = 0.21; bowl.castShadow = true;
    const lava = new THREE.Mesh(new THREE.CircleGeometry(0.4, 14), new THREE.MeshBasicMaterial({ color: 0xff5500 })); lava.rotation.x = -Math.PI / 2; lava.position.y = 0.43;
    const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), new THREE.MeshBasicMaterial({ color: 0xffa022 })); flame.position.y = 0.62;
    g.add(bowl, lava, flame); g.position.set(x, 0, z); worldGroup.add(g);
    refFireOrbs.push(flame);
  }

  function addReferenceOutpostProps(m) {
    refFireOrbs = [];
    if (m.theme === "forest" || m.theme === "desert") {
      addOutpostHut3D(11.8, 10.6, 0.12);
      addRuinBasin3D(16.2, 6.4);
      addBeastTusk3D(18.2, 11.2, 0.4, 1.15);
      addBeastTusk3D(19.0, 12.6, -0.3, 0.9);
      addBeastTusk3D(5.4, 15.8, 1.6, 1.05);
      addSignpostAxe3D(16.8, 15.8);
      addFireCauldron3D(8.8, 14.2);
    } else if (m.theme === "city" || m.theme === "moon") {
      addSignpostAxe3D(17.5, 18.8);
      addFireCauldron3D(12.6, 18.8);
      addFireCauldron3D(17.4, 11.2);
    } else if (m.theme === "lava") {
      addRuinBasin3D(10.5, 11.2);
      addRuinBasin3D(18.5, 11.2);
      addBeastTusk3D(11.5, 17.5, 0.6, 1.4);
      addBeastTusk3D(17.5, 17.5, -0.6, 1.4);
      addFireCauldron3D(10.2, 15.2);
    }
    // Pasang kotak ikon melayang (🧪 Pedagang, 📘 Skill Master, ! / ? Quest) seperti di 1000355515_2.png
    npcItems.forEach(item => {
      const n = item.npc;
      if (n.type === 3) return;
      if (n.type === 2 || n.type === 7) {
        const badge = makeLabelSprite(n.type === 2 ? "🧪" : "📘", "#ffffff", true);
        badge.scale.set(0.85, 0.52, 1);
        badge.position.set(0.88, 1.25, 0);
        item.group.add(badge);
      } else {
        const hasDoneQ = (state.quests || []).some(q => q.mapId === n.map_id && q.active && !q.claimed && q.prog >= q.need);
        const sym = hasDoneQ ? "?" : "!";
        const qSp = makeLabelSprite(sym, hasDoneQ ? "#e8f2ff" : "#ffae2b", false);
        qSp.scale.set(1.5, 0.68, 1);
        qSp.position.set(0, 3.05, 0);
        item.group.add(qSp);
      }
    });
  }

  // Monster Feral Brute 3D (Mirip monster kekar di kiri atas 1000355515_2.png)
  function buildFeralBrute3D() {
    const rootG = new THREE.Group(); const bodyPivot = new THREE.Group(); rootG.add(bodyPivot);
    const skinM = new THREE.MeshStandardMaterial({ map: REF_TEX.bruteSkin, roughness: 0.66 });
    const furM = new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: 0.9 });
    const tuskM = new THREE.MeshStandardMaterial({ map: REF_TEX.tuskTex, roughness: 0.4 });
    const eyeM = new THREE.MeshBasicMaterial({ color: 0xff2929 });

    const leftLeg = new THREE.Group(); leftLeg.position.set(-0.26, 0.56, 0);
    const legM = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.28, 8, 12), skinM); legM.position.y = -0.24; legM.castShadow = true;
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.34), skinM); claw.position.set(0, -0.5, 0.08);
    leftLeg.add(legM, claw);
    const rightLeg = new THREE.Group(); rightLeg.position.set(0.26, 0.56, 0); rightLeg.add(legM.clone(), claw.clone());
    bodyPivot.add(leftLeg, rightLeg);

    const upperBody = new THREE.Group(); upperBody.position.set(0, 0.56, 0); bodyPivot.add(upperBody);
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 14), skinM); torso.scale.set(1.15, 1.05, 0.92); torso.position.set(0, 0.42, 0.05); torso.castShadow = true;
    const mane = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.42, 0.42, 12), furM); mane.position.set(0, 0.78, -0.02); mane.castShadow = true;
    const headGrp = new THREE.Group(); headGrp.position.set(0, 0.88, 0.24); upperBody.add(headGrp);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), new THREE.MeshStandardMaterial({ map: REF_TEX.goblinTex, roughness: 0.68 })); skull.castShadow = true;
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM); eL.position.set(-0.1, 0.04, 0.24);
    const eR = eL.clone(); eR.position.x = 0.1;
    const tL = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 6), tuskM); tL.position.set(-0.11, -0.1, 0.26);
    const tR = tL.clone(); tR.position.x = 0.11;
    headGrp.add(skull, eL, eR, tL, tR);

    const leftArm = new THREE.Group(); leftArm.position.set(-0.56, 0.64, 0.06);
    const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.44, 8, 12), skinM); armMesh.position.y = -0.26; armMesh.castShadow = true;
    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), skinM); fist.position.y = -0.56;
    leftArm.add(armMesh, fist);
    const rightArm = new THREE.Group(); rightArm.position.set(0.56, 0.64, 0.06); rightArm.add(armMesh.clone(), fist.clone());
    upperBody.add(torso, mane, leftArm, rightArm);
    rootG.scale.setScalar(1.12);
    return { group: rootG, bodyPivot, upperBody, headGrp, leftLeg, rightLeg, leftArm, rightArm };
  }

  // ==================== AUTO-HUNT & AUTO-BATTLE MMORPG ENGINE ====================
  let lastAutoStep = 0;
  function tickRefAutoAndProps(now, dt) {
    // Animasi api kuali
    refFireOrbs.forEach((f, i) => {
      f.scale.setScalar(0.85 + Math.sin(now / 120 + i) * 0.22);
      f.rotation.y += dt * 4;
    });

    if (!state.autoHunt) return;
    if (now - lastAutoStep < 620) return;
    lastAutoStep = now;

    // Auto-Heal jika HP di bawah ambang
    if (state.hp / state.maxHp * 100 < (state.autoHealPct || 55) && !battle.active) {
      PVTK.quickPotion();
    }

    if (battle.active) {
      if (battle.over) {
        if (battle.pendingLoot && !battle.chestOpened && typeof PVTK.openBattleChest === "function") {
          PVTK.openBattleChest();
        } else if (battle.chestOpened && typeof PVTK.finishBattleExit === "function") {
          PVTK.finishBattleExit();
        }
        return;
      }
      if (battle.turn === "player" && !battle.busy) {
        if (state.hp / state.maxHp < 0.45) PVTK.bAction("heal");
        else if (state.mp >= 85 && battle.enemy && battle.enemy.hp > state.atk * 3) PVTK.bAction("meteor");
        else if (state.mp >= 55 && Math.random() < 0.45) PVTK.bAction("bolt");
        else if (state.mp >= 40 && Math.random() < 0.6) PVTK.bAction("fire");
        else PVTK.bAction("atk");
      }
      return;
    }

    // Overworld Auto: ambil peti dulu bila ada (v8+), lalu kejar musuh 3D terdekat
    if (typeof worldChests !== "undefined") {
      const closed = worldChests.filter(c => c.mapId === state.mapId && c.openState === "closed");
      if (closed.length && !pendingChest) {
        pendingChest = closed[0]; targetX = closed[0].x; targetZ = closed[0].z;
        targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
        return;
      }
    }
    const alive = fieldMobs.filter(m => m.alive);
    if (alive.length && !pendingMob) {
      alive.sort((a, b) => Math.hypot(a.group.position.x - heroRoot.position.x, a.group.position.z - heroRoot.position.z) - Math.hypot(b.group.position.x - heroRoot.position.x, b.group.position.z - heroRoot.position.z));
      pendingMob = alive[0]; targetX = alive[0].group.position.x; targetZ = alive[0].group.position.z;
      targetRing.position.set(targetX, 0.05, targetZ); targetRing.visible = true;
    }
  }
"""

js = js.replace(
    '  function makeLabelSprite(text, color = "#4affff", bg = false) {',
    v10_module + '\n  function makeLabelSprite(text, color = "#4affff", bg = false) {',
    1
)

# 2.7 Bungkus buildMonster3D agar Feral Brute & Goblin Hijau selalu tampil akurat di v7/v8/v9
js = js.replace(
    '  function buildMonster3D(mob, isWorldBoss = false) {',
    """  function buildMonster3D(mob, isWorldBoss = false) {
    const _nm = (mob.name || "").toLowerCase();
    if (!isWorldBoss && (_nm.includes("brute") || _nm.includes("pengintai") || _nm.includes("bandit") || _nm.includes("xương") || _nm.includes("ogre"))) {
      return buildFeralBrute3D();
    }
    return _origBuildMonster3D(mob, isWorldBoss);
  }
  function _origBuildMonster3D(mob, isWorldBoss = false) {""",
    1
)

# 2.8 Overlay Tanah Organik (Bercak Rumput Berlumut, Batu Pijakan & Daun Gugur Oranye) pada paintGroundTexture
organic_ground_overlay = r"""    // v10: Overlay organik ala referensi (lumut lembut, batu pijakan & daun gugur oranye)
    const gw = m.cols * 24, gh = m.rows * 24;
    for (let i = 0; i < 65; i++) {
      const px = ((i * 97 + m.id * 31) % gw), py = ((i * 137 + m.id * 17) % gh);
      const rad = 14 + (i % 24);
      const g = c.createRadialGradient(px, py, 2, px, py, rad);
      if (m.theme === "lava") {
        g.addColorStop(0, "rgba(255,95,25,0.22)"); g.addColorStop(1, "rgba(0,0,0,0)");
      } else if (m.theme === "desert") {
        g.addColorStop(0, i % 2 ? "rgba(186,144,88,0.28)" : "rgba(116,136,68,0.24)"); g.addColorStop(1, "rgba(0,0,0,0)");
      } else {
        g.addColorStop(0, i % 2 ? "rgba(74,118,46,0.28)" : "rgba(148,136,96,0.22)"); g.addColorStop(1, "rgba(0,0,0,0)");
      }
      c.fillStyle = g; c.beginPath(); c.arc(px, py, rad, 0, Math.PI * 2); c.fill();
    }
    if (m.theme !== "lava") {
      // Batu pijakan bulat halus + daun gugur oranye seperti di 1000355515_2.png
      for (let i = 0; i < 36; i++) {
        const sx = ((i * 149 + 29) % (gw - 48)) + 24, sy = ((i * 89 + 41) % (gh - 48)) + 24;
        c.fillStyle = "rgba(182,188,176,0.52)";
        c.beginPath(); c.ellipse(sx, sy, 6 + (i % 4), 4 + (i % 3), (i % 5) * 0.4, 0, Math.PI * 2); c.fill();
        c.fillStyle = "rgba(222,118,32,0.72)";
        c.beginPath(); c.ellipse(sx + 12, sy - 9, 3.5, 2, (i % 6) * 0.5, 0, Math.PI * 2); c.fill();
      }
    }
    if (groundTexture) groundTexture.needsUpdate = true;"""

js = js.replace("    if (groundTexture) groundTexture.needsUpdate = true;", organic_ground_overlay, 1)

# 2.9 Hook addReferenceOutpostProps(m) di buildMap3D()
js = js.replace(
    "    spawnFieldMonsters3D();",
    "    spawnFieldMonsters3D();\n    addReferenceOutpostProps(m);",
    1
)

# 2.10 Hook tickRefAutoAndProps(now, dt) di loop(now)
js = js.replace(
    "    renderer.render(scene, camera);",
    "    tickRefAutoAndProps(now, dt);\n    renderer.render(scene, camera);",
    1
)

# 2.11 Sinkronisasi indikator v10 (+ stat pulse, PK/Damai, Auto glow, Gift dot) di refreshHud()
js = js.replace(
    "    renderPixelCp();",
    """    const plusEl = document.getElementById("hud-stat-plus");
    if (plusEl) plusEl.classList.toggle("hidden", (state.attrPts || 0) <= 0);
    const alEl = document.getElementById("hud-align");
    if (alEl) { alEl.textContent = state.pkMode ? "PK" : "Damai"; alEl.className = "align-tag" + (state.pkMode ? " pk" : ""); }
    const auEl = document.getElementById("rail-auto");
    const auTx = document.getElementById("rail-auto-tx");
    if (auEl) auEl.classList.toggle("on", !!state.autoHunt);
    if (auTx) auTx.textContent = state.autoHunt ? "Auto ON" : "Auto";
    const gd = document.getElementById("gift-dot");
    if (gd) gd.classList.toggle("hidden", (Date.now() - (state.lastGiftAt || 0)) < 60000);
    renderPixelCp();""",
    1
)

# 2.12 Tambah aksi tombol bilah kanan v10 ke window.PVTK
v10_pvtk_methods = r"""    toggleAlign: () => {
      state.pkMode = !state.pkMode; saveState(); refreshHud();
      v10Notif(state.pkMode ? "Mode PK Aktif!" : "Mode Damai Aktif", state.pkMode ? "Siap bertarung bebas" : "Aman dari PK", state.pkMode ? "danger" : "t1", state.pkMode ? "⚔️" : "🛡️");
    },
    toggleAuto: () => {
      const m = curMap();
      if (!state.autoHunt && m.safeZone && !fieldMobs.some(x => x.alive)) {
        v10Notif("Zona Aman Kota", "Pindah ke Desa/Altar atau aktifkan Quest Kota dulu!", "t2", "🎮");
        return PVTK.openModal("worldmap");
      }
      state.autoHunt = !state.autoHunt; saveState(); refreshHud();
      v10Alert(state.autoHunt ? "🎮 AUTO-HUNT & AUTO-BATTLE AKTIF!" : "⏸️ AUTO-HUNT DIMATIKAN", false);
      v10Notif(state.autoHunt ? "Auto-Battle ON" : "Auto-Battle OFF", state.autoHunt ? "Karakter berburu & bertarung otomatis" : "Kontrol kembali manual", state.autoHunt ? "t1" : "t2", "🎮");
    },
    setAutoHealPct: (pct) => { state.autoHealPct = pct; saveState(); PVTK.openHelper(); },
    openHelper: () => {
      openCustom("🦉 Asisten Petualang (Trợ Thủ)", `
        <div class="stat-bar"><span>🎮 Auto: ${state.autoHunt ? "AKTIF" : "MATI"}</span><span>🧪 Auto-Heal < ${state.autoHealPct || 55}%</span></div>
        <div class="card"><div class="card-info"><b>Auto-Hunt & Auto-Battle 3D</b><small>Kejar musuh terdekat, pakai skill, & buka peti otomatis.</small></div><button class="btn" onclick="PVTK.closeModal();PVTK.toggleAuto()">${state.autoHunt ? "Matikan" : "Aktifkan"}</button></div>
        <div class="card"><div class="card-info"><b>Ambang Auto-Potion</b><small>Otomatis minum ramuan saat HP turun.</small></div><div style="display:flex;gap:4px"><button class="btn ${state.autoHealPct===40?'':'sec'}" onclick="PVTK.setAutoHealPct(40)">40%</button><button class="btn ${state.autoHealPct===55?'':'sec'}" onclick="PVTK.setAutoHealPct(55)">55%</button><button class="btn ${state.autoHealPct===75?'':'sec'}" onclick="PVTK.setAutoHealPct(75)">75%</button></div></div>
        <div class="card"><div class="card-info"><b>Teleport Cepat Zona Berburu</b><small>Langsung menuju Desa Timur, Barat (Goblin), atau Altar Boss.</small></div><div style="display:flex;gap:4px"><button class="btn sec" onclick="PVTK.tp(1,12,12)">Timur</button><button class="btn sec" onclick="PVTK.tp(2,12,12)">Barat</button><button class="btn red" onclick="PVTK.tp(500,14,20)">Boss</button></div></div>
        <div class="card"><div class="card-info"><b>Security AI Guard</b><small>${guard.active ? "✅ AI-GUARD Localhost Aktif" : "✅ Cloudflare Edge Protection"}</small></div></div>`);
    },
    openGift: () => {
      const waitSec = Math.max(0, Math.ceil((60000 - (Date.now() - (state.lastGiftAt || 0))) / 1000));
      openCustom("🎁 Hadiah Online & Harian (Quà)", `
        <div class="card"><div class="card-info"><b>Kotak Hadiah Petualang #${(state.giftClaimedCount || 0) + 1}</b><small>Berisi Gear Pelindung Bahu + 15.000 Copper + 100 Daun Emas!</small></div>${waitSec > 0 ? `<small>Tunggu ${waitSec} dtk</small>` : `<button class="btn" onclick="PVTK.claimOnlineGift()">Klaim</button>`}</div>
        <div class="card"><div class="card-info"><b>Event Dunia & Login 7 Hari</b><small>Lihat seluruh jadwal Boss & hadiah harian.</small></div><button class="btn sec" onclick="PVTK.openModal('event')">Buka Event</button></div>`);
    },
    claimOnlineGift: () => {
      state.lastGiftAt = Date.now();
      state.giftClaimedCount = (state.giftClaimedCount || 0) + 1;
      const giftItems = [
        { id: "v10_shoulder", name: "Bahu Besi Perak", tier: 3 },
        { id: "v10_ring", name: "Cincin Naga Emas", tier: 4 },
        { id: "v10_blade", name: "Pedang Angin Timur", tier: 3 },
      ];
      const pick = giftItems[(state.giftClaimedCount - 1) % giftItems.length];
      state.copper += 15000; state.gold += 100;
      const ex = state.bag.find(b => b.name === pick.name);
      if (ex) ex.qty++; else state.bag.push({ id: pick.id, name: pick.name, type: "gear", qty: 1, tier: pick.tier });
      audio.playSfx("sfx_quest_complete"); saveState(); refreshHud(); closeModal();
      v10Notif(`${pick.name} x 1`, "Hadiah Online masuk Tas!", `t${pick.tier}`, "🛡️");
      setTimeout(() => v10Notif("+15.000 Copper & +100 Emas", "Hadiah diklaim!", "t4", "🪙"), 240);
    },
    openVipShop: () => {
      openCustom("👑 VIP Privilege & Paket GiiNG", `
        <div class="stat-bar"><span>👑 VIP ${state.vip}</span><span>🪙 ${state.copper.toLocaleString()}</span><span>🍃 ${state.gold.toLocaleString()}</span></div>
        <div class="card"><div class="card-info"><b>Bonus Harian VIP 10</b><small>Klaim 50.000 Copper + 500 Daun Emas gratis!</small></div><button class="btn" onclick="state.copper+=50000;state.gold+=500;PVTK.heal();PVTK.closeModal();">Klaim VIP</button></div>
        <div class="card"><div class="card-info"><b>Katalog Gear Admin & Toko</b><small>Akses seluruh 18 gear +15.</small></div><button class="btn sec" onclick="PVTK.openModal('shop',1)">Buka Toko</button></div>`);
    },
"""

js = js.replace("  window.PVTK = {\n", "  window.PVTK = {\n" + v10_pvtk_methods, 1)

js_p.write_text(js, encoding="utf-8")
print("[GAME3D v10 OK] Referensi 1000355515_2.png (Right Rail, Auto-Hunt, Outpost 3D, Brute/Goblin & Pop-Up) dipasang!")
