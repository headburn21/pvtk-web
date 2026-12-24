#!/usr/bin/env python3
"""SpriteCook 3D Registry & Visual Reference Studio untuk Seluruh NPC APK PVTK"""
import json
from pathlib import Path

ROOT = Path.home() / "pvtk_web"
ASSETS = ROOT / "assets"

npcs = json.loads((ASSETS / "data/db/npcs_master.json").read_text(encoding="utf-8"))
manifest = json.loads((ASSETS / "data/asset_manifest.json").read_text(encoding="utf-8"))

# Pemetaan presisi setiap NPC (map_id:npc_id) -> gambar patokan APK + cetak biru SpriteCook 3D
ROLE_BLUEPRINTS = {
    "1000:1": {"art": "assets/common/518.png", "spr": "700", "role": "emperor", "fx": "gold_halo", "armor": "#a62432", "trim": "#ffd24a", "cape": "#7d121d", "hair": "#2b1b17"},
    "1000:2": {"art": "assets/ani/ani2/12165.png", "spr": "541", "role": "portal_boss", "fx": "lava_vortex", "armor": "#ff5a26", "trim": "#ffd24a"},
    "1000:3": {"art": "assets/ani/ani2/12169.png", "spr": "542", "role": "portal_gate", "fx": "emerald_vortex", "armor": "#3be08a", "trim": "#d8ffe8"},
    "1000:4": {"art": "assets/ani/ani2/12169.png", "spr": "542", "role": "portal_moon", "fx": "cyan_vortex", "armor": "#40c8ff", "trim": "#cceeff"},
    "1000:5": {"art": "assets/common/520.png", "spr": "545", "role": "merchant_armor", "fx": "sparkle", "armor": "#1f7d58", "trim": "#ffd25a", "hair": "#472c1b"},
    "1000:6": {"art": "assets/common/521.png", "spr": "547", "role": "blacksmith", "fx": "embers", "armor": "#5c3924", "trim": "#cfd6e0", "hair": "#261a14"},
    "1000:7": {"art": "assets/common/522.png", "spr": "643", "role": "keeper", "fx": "gold_spark", "armor": "#663f8c", "trim": "#ffd25a", "hair": "#302438"},
    "1000:8": {"art": "assets/common/523.png", "spr": "641", "role": "master", "fx": "qi_ring", "armor": "#234696", "trim": "#4affff", "cape": "#162d66", "hair": "#e8edf5"},
    "1000:9": {"art": "assets/common/524.png", "spr": "642", "role": "guard", "fx": "shield_glint", "armor": "#394d70", "trim": "#e6bc4e", "hair": "#241d1a"},
    "3000:1": {"art": "assets/common/519.png", "spr": "1017", "role": "moon_lord", "fx": "moon_halo", "armor": "#2c4287", "trim": "#bfe0ff", "cape": "#1b2859", "hair": "#dce8ff"},
    "3000:2": {"art": "assets/ani/ani2/12173.png", "spr": "543", "role": "portal_sun", "fx": "gold_vortex", "armor": "#ffb833", "trim": "#fff0b3"},
    "3000:3": {"art": "assets/ani/ani2/12165.png", "spr": "541", "role": "portal_boss", "fx": "lava_vortex", "armor": "#ff5a26", "trim": "#ffd24a"},
    "3000:4": {"art": "assets/ani/ani2/12169.png", "spr": "542", "role": "portal_gate", "fx": "cyan_vortex", "armor": "#40c8ff", "trim": "#cceeff"},
    "3000:5": {"art": "assets/common/209.png", "spr": "545", "role": "mystic_trader", "fx": "arcane_orb", "armor": "#47216b", "trim": "#d28cff", "cape": "#2b1045", "hair": "#8b6bff"},
    "3000:6": {"art": "assets/common/524.png", "spr": "547", "role": "guard", "fx": "shield_glint", "armor": "#33476b", "trim": "#9ec8ff", "hair": "#241d1a"},
    "1:1": {"art": "assets/common/525.png", "spr": "1017", "role": "elder", "fx": "leaf_aura", "armor": "#b58545", "trim": "#fff0bf", "hair": "#edf1f7"},
    "1:2": {"art": "assets/common/209.png", "spr": "543", "role": "merchant_supply", "fx": "sparkle", "armor": "#24875e", "trim": "#ffd25a", "hair": "#5c3420"},
    "1:3": {"art": "assets/ani/ani2/12165.png", "spr": "541", "role": "portal_sun", "fx": "gold_vortex", "armor": "#ffb833", "trim": "#fff0b3"},
    "2:1": {"art": "assets/common/523.png", "spr": "1017", "role": "ranger", "fx": "leaf_aura", "armor": "#2b6b3b", "trim": "#a4e673", "cape": "#1d4a28", "hair": "#3d291a"},
    "2:2": {"art": "assets/common/520.png", "spr": "543", "role": "merchant_supply", "fx": "sparkle", "armor": "#8f5c2c", "trim": "#ffd25a", "hair": "#3b2316"},
    "2:3": {"art": "assets/ani/ani2/12165.png", "spr": "541", "role": "portal_moon", "fx": "cyan_vortex", "armor": "#40c8ff", "trim": "#cceeff"},
    "500:1": {"art": "assets/common/519.png", "spr": "1017", "role": "archmage", "fx": "fire_orb", "armor": "#521d70", "trim": "#ff7a45", "cape": "#2e0c42", "hair": "#e8edf5"},
    "500:2": {"art": "assets/common/521.png", "spr": "543", "role": "merchant_supply", "fx": "embers", "armor": "#7d3528", "trim": "#ffd25a", "hair": "#2e1c14"},
    "500:3": {"art": "assets/ani/ani2/12165.png", "spr": "541", "role": "portal_sun", "fx": "gold_vortex", "armor": "#ffb833", "trim": "#fff0b3"},
}

common_arts = [
    x["file"] for x in manifest.get("common", [])
    if x["name"] in ("115.png", "15.png", "19.png", "209.png", "242.png")
    or (x["name"].replace(".png", "").isdigit() and 518 <= int(x["name"].replace(".png", "")) <= 525)
]

registry = {"npcs": {}, "common_arts": common_arts}
for n in npcs:
    k = f"{n['map_id']}:{n['npc_id']}"
    bp = ROLE_BLUEPRINTS.get(k, {"art": "assets/common/518.png", "spr": str(n.get("icon1", 541)), "role": "merchant_armor", "fx": "sparkle", "armor": "#33588f", "trim": "#ffd25a"})
    registry["npcs"][k] = {
        "key": k,
        "map_id": n["map_id"],
        "npc_id": n["npc_id"],
        "name": n["name"],
        "type": n["npc_type"],
        "icon1": n["icon1"],
        **bp,
    }

(ASSETS / "data/npc_3d_registry.json").write_text(json.dumps(registry, ensure_ascii=False, indent=2), encoding="utf-8")

# Halaman Studio Referensi Gambar Seluruh NPC + ID + Model 3D SpriteCook Live
studio_html = """<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PVTK SpriteCook 3D — Katalog Gambar & ID Seluruh NPC</title>
<style>
body{margin:0;background:#0e1320;color:#eef4ff;font:12px system-ui,sans-serif;padding:10px}
h2{color:#ffd25a;border-bottom:1px solid #304060;padding-bottom:4px;margin:14px 0 8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(162px,1fr));gap:8px}
.card{background:#182034;border:1.5px solid #354769;border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:5px}
.top{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#8ef}
.badge{background:#2d3d61;border:1px solid #5976b0;border-radius:5px;padding:1px 5px;color:#ffd25a;font-weight:800}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:4px;align-items:center}
.box{background:repeating-conic-gradient(#2c354c 0 25%,#1b2234 0 50%) 50%/10px 10px;border-radius:6px;height:86px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.box img,.box canvas{max-width:100%;max-height:100%;object-fit:contain}
.name{font-weight:800;font-size:12px;color:#fff}
.meta{font-size:10px;color:#a5b8d8}
.art-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:7px}
</style></head><body>
<h2>1. Katalog 24 NPC Aktif — ID + Gambar APK (Kiri) + Warna SpriteCook 3D (Kanan)</h2>
<div class="grid" id="npc-grid"></div>
<h2>2. Seluruh Gambar Referensi Karakter/NPC di APK (common/)</h2>
<div class="art-grid" id="art-grid"></div>
<script>
Promise.all([
  fetch("./assets/data/npc_3d_registry.json").then(r=>r.json()),
  fetch("./assets/data/sprites_compiled.json").then(r=>r.json()).catch(()=>null)
]).then(([REG, SPR]) => {
  const g = document.getElementById("npc-grid");
  Object.values(REG.npcs).forEach(n => {
    const c = document.createElement("div"); c.className = "card";
    c.innerHTML = `
      <div class="top"><span>ID <b>${n.key}</b></span><span class="badge">icon1: ${n.icon1}</span></div>
      <div class="pair">
        <div class="box"><img src="./${n.art}" loading="lazy" alt="${n.name}"></div>
        <div class="box" style="background:radial-gradient(circle at 50% 35%,${n.armor},#121726);flex-direction:column;gap:4px">
          <div style="width:26px;height:26px;border-radius:50%;background:${n.trim};border:2px solid #fff"></div>
          <div style="font-size:9px;font-weight:800;color:#fff;text-shadow:0 1px 2px #000">${n.role}</div>
          <div style="font-size:8.5px;color:#9cf">FX: ${n.fx}</div>
        </div>
      </div>
      <div class="name">${n.name}</div>
      <div class="meta">Map ${n.map_id} • Type ${n.type} • SPR #${n.spr}</div>`;
    g.appendChild(c);
  });

  const ag = document.getElementById("art-grid");
  REG.common_arts.forEach(f => {
    ag.insertAdjacentHTML("beforeend", `<div class="card"><div class="box" style="height:105px"><img src="./${f}" loading="lazy"></div><div class="meta" style="text-align:center">${f.split("/").pop()}</div></div>`);
  });
});
</script></body></html>"""
(ROOT / "npc_studio_3d.html").write_text(studio_html, encoding="utf-8")
print(f"[SPRITECOOK REGISTRY OK] {len(registry['npcs'])} NPC dicocokkan + {len(common_arts)} gambar common -> npc_studio_3d.html")
