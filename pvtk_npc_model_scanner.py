#!/usr/bin/env python3
"""Pemindai Seluruh Model & Katalog NPC Asli APK PVTK untuk Pedoman Pembuatan Model 3D"""
import json
import sqlite3
from pathlib import Path

ROOT = Path.home() / "pvtk_web"
ASSETS = ROOT / "assets"
DB_PATH = Path.home() / "pvtk_repo" / "pvtk_private.db"
OUT_TXT = Path("/sdcard/Download/npc_apk_blueprints.txt")

spr_bundle = json.loads((ASSETS / "data/sprites_compiled.json").read_text(encoding="utf-8"))
manifest = json.loads((ASSETS / "data/asset_manifest.json").read_text(encoding="utf-8"))
npcs_active = json.loads((ASSETS / "data/db/npcs_master.json").read_text(encoding="utf-8"))

sprites = spr_bundle.get("sprites", {})
spr_ids = sorted(sprites.keys(), key=lambda x: int(x) if x.isdigit() else 999999)

# 1. Kumpulkan seluruh ilustrasi NPC/Karakter di common/ (518-525, 209, 115, 15, 19, 242)
common_npc_art = [
    x for x in manifest.get("common", [])
    if x["name"] in ("15.png", "19.png", "115.png", "209.png", "242.png")
    or (x["name"].replace(".png", "").isdigit() and 518 <= int(x["name"].replace(".png", "")) <= 525)
]

# 2. Pindai seluruh entri kamus APK di pvtk_private.db (cari kategori NPC / Monster / Map)
dict_summary = {}
npc_dict_samples = []
if DB_PATH.is_file():
    conn = sqlite3.connect(str(DB_PATH))
    try:
        for k, cnt in conn.execute("SELECT kind, COUNT(*) FROM dict_entries GROUP BY kind ORDER BY COUNT(*) DESC").fetchall():
            dict_summary[str(k)] = cnt
        for k, eid, txt in conn.execute(
            "SELECT kind, entry_id, text FROM dict_entries WHERE UPPER(kind) IN ('N','NPC','M','MONSTER') LIMIT 120"
        ).fetchall():
            npc_dict_samples.append({"kind": k, "id": eid, "text": txt})
    except Exception as e:
        dict_summary["error"] = str(e)
    conn.close()

# 3. Ringkasan seluruh .spr terkompilasi (ID, jumlah frame, sheet PNG yang dipakai)
spr_catalog = []
for sid in spr_ids:
    sp = sprites[sid]
    used_imgs = sorted({sh["img"] for sh in sp["sheets"].values() if sh.get("img")})
    spr_catalog.append({
        "spr_id": sid,
        "frames": len(sp["frames"]),
        "parts_f0": len(sp["frames"][0]) if sp["frames"] else 0,
        "sheets": [sh["sid"] for sh in sp["sheets"].values()],
        "imgs": used_imgs,
    })

report = {
    "active_24_npcs_id": [
        {"map_id": n["map_id"], "npc_id": n["npc_id"], "name": n["name"], "type": n["npc_type"], "icon1": n["icon1"]}
        for n in npcs_active
    ],
    "total_compiled_spr_models": len(spr_catalog),
    "common_npc_illustrations": common_npc_art,
    "ani_packs_ids": sorted(manifest.get("ani_packs", {}).keys()),
    "dict_entries_kinds": dict_summary,
    "npc_dict_samples": npc_dict_samples[:80],
    "spr_models_list": spr_catalog,
}

OUT_TXT.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

# 4. Buat halaman visual npc_blueprints.html (render rakitan .spr + ilustrasi common NPC + ekstrak warna dominan)
html_page = """<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PVTK APK — Pedoman Seluruh Model NPC untuk 3D</title>
<style>
body{margin:8px;background:#111622;color:#eef4ff;font:11.5px system-ui,sans-serif}
h2{color:#ffd25a;border-bottom:1px solid #334;padding-bottom:4px;margin:14px 0 8px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:7px}
.c{background:#1b2336;border:1px solid #3a4866;border-radius:7px;padding:6px;text-align:center}
.c canvas,.c img{max-width:92px;max-height:92px;image-rendering:pixelated;background:repeating-conic-gradient(#383f52 0 25%,#222836 0 50%) 50%/10px 10px;border-radius:4px}
.n{font-size:10px;color:#8ef;margin-top:4px;font-weight:700}
.sub{font-size:9px;color:#b8c7e0}
.sw{display:inline-block;width:11px;height:11px;border-radius:2px;border:1px solid #000;vertical-align:middle;margin:0 2px}
</style></head><body>
<h2>1. Ilustrasi NPC & Karakter Penuh di APK (common/)</h2>
<div class="g" id="g-art"></div>
<h2>2. Seluruh Model Rakitan .SPR APK (Pedoman Siluet & Warna 3D)</h2>
<div class="g" id="g-spr"></div>
<script>
const ART_LIST = """ + json.dumps([x["file"] for x in common_npc_art]) + """;
const gArt = document.getElementById("g-art");
ART_LIST.forEach(f => {
  gArt.insertAdjacentHTML("beforeend", `<div class="c"><img src="./${f}"><div class="n">${f.split('/').pop()}</div></div>`);
});

fetch("./assets/data/sprites_compiled.json").then(r=>r.json()).then(B => {
  const gSpr = document.getElementById("g-spr");
  const ids = Object.keys(B.sprites).sort((a,b)=>(+a||999999)-(+b||999999));
  const imgs = {};
  const load = (src) => new Promise(res => {
    if(imgs[src]) return res(imgs[src]);
    const im = new Image(); im.onload = () => { imgs[src]=im; res(im); }; im.onerror = () => res(null);
    im.src = "./" + src;
  });

  (async () => {
    for (const id of ids) {
      const sp = B.sprites[id];
      const parts = sp.frames[0] || [];
      const card = document.createElement("div"); card.className = "c";
      const cv = document.createElement("canvas"); cv.width = 96; cv.height = 96;
      const ctx = cv.getContext("2d"); ctx.imageSmoothingEnabled = false;
      for (const [layer, fid, dx, dy, tr] of parts) {
        const sh = sp.sheets[String(layer)]; if (!sh || !sh.img) continue;
        const frArr = B.fr[String(sh.sid)]; if (!frArr) continue;
        const fr = frArr.find(f => f.id === fid) || frArr[fid]; if (!fr) continue;
        const im = await load(sh.img); if (!im) continue;
        ctx.save(); ctx.translate(48 + dx, 76 + dy);
        if (tr === 2) { ctx.translate(fr.w, 0); ctx.scale(-1, 1); }
        else if (tr === 1) { ctx.translate(0, fr.h); ctx.scale(1, -1); }
        ctx.drawImage(im, fr.x, fr.y, fr.w, fr.h, -Math.floor(fr.w/2), -Math.floor(fr.h/2), fr.w, fr.h);
        ctx.restore();
      }
      // Hitung warna dominan dari hasil rakitan sprite
      const px = ctx.getImageData(0, 0, 96, 96).data;
      const bins = {};
      for (let i = 0; i < px.length; i += 4) {
        if (px[i+3] < 140) continue;
        const r = px[i] & 0xe0, g = px[i+1] & 0xe0, b = px[i+2] & 0xe0;
        const hex = "#" + [r,g,b].map(v=>v.toString(16).padStart(2,"0")).join("");
        bins[hex] = (bins[hex] || 0) + 1;
      }
      const topCols = Object.entries(bins).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
      card.appendChild(cv);
      card.insertAdjacentHTML("beforeend", `<div class="n">SPR #${id}</div><div class="sub">${sp.frames.length}f ` + topCols.map(c=>`<span class="sw" style="background:${c}" title="${c}"></span>`).join("") + `</div>`);
      gSpr.appendChild(card);
    }
  })();
});
</script></body></html>"""

(ROOT / "npc_blueprints.html").write_text(html_page, encoding="utf-8")
print(f"[SCAN NPC OK] {len(spr_catalog)} model .SPR + {len(common_npc_art)} ilustrasi common -> npc_blueprints.html & {OUT_TXT}")
