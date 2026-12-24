#!/usr/bin/env python3
"""PVTK Full Asset & DB Extractor (Zero-Dependency, Termux Ready)"""
import html
import json
import os
import sqlite3
import struct
import zipfile
from pathlib import Path

HOME = Path.home()
DOWNLOAD = Path("/sdcard/Download")
OUT_DIR = HOME / "pvtk_web"
DB_PATH = HOME / "pvtk_repo" / "pvtk_private.db"
PNG_SIG = b"\x89PNG\r\n\x1a\n"


def find_apk() -> Path:
    for name in ("PVTK_Sync_v1.0_signed.apk", "PVTK_New_v1.0_signed.apk", "PVTK_PrivateServer_v1.apk"):
        p = DOWNLOAD / name
        if p.is_file():
            return p
    raise FileNotFoundError("APK PVTK tidak ditemukan di /sdcard/Download")


def png_size(data: bytes):
    if len(data) >= 24 and data[:8] == PNG_SIG:
        w, h = struct.unpack(">II", data[16:24])
        return w, h
    return 0, 0


def carve_pngs(blob: bytes):
    """Ambil semua blok PNG utuh dari file biner .pd."""
    pos, starts = 0, []
    while True:
        idx = blob.find(PNG_SIG, pos)
        if idx == -1:
            break
        starts.append(idx)
        pos = idx + 8
    out = []
    for i, st in enumerate(starts):
        en = starts[i + 1] if i + 1 < len(starts) else len(blob)
        ie = blob.find(b"IEND", st, en)
        chunk = blob[st : ie + 8] if ie != -1 else blob[st:en]
        out.append(chunk)
    return out


def extract_all():
    apk = find_apk()
    print(f"[APK] Membongkar: {apk}")
    dirs = {
        "tiles": OUT_DIR / "assets" / "tiles",
        "common": OUT_DIR / "assets" / "common",
        "ani": OUT_DIR / "assets" / "ani",
        "ani_packs": OUT_DIR / "assets" / "ani_packs",
        "audio": OUT_DIR / "assets" / "audio",
        "logo": OUT_DIR / "assets" / "logo",
        "res": OUT_DIR / "assets" / "res",
        "meta": OUT_DIR / "assets" / "meta",
        "data": OUT_DIR / "assets" / "data",
        "db": OUT_DIR / "assets" / "data" / "db",
    }
    for d in dirs.values():
        d.mkdir(parents=True, exist_ok=True)

    manifest = {
        "apk": apk.name,
        "counts": {},
        "tiles": [],
        "common": [],
        "ani": [],
        "ani_packs": {},
        "ani_raw_pd": [],
        "audio": [],
        "logo": [],
        "res": [],
        "db_tables": {},
    }

    with zipfile.ZipFile(apk) as z:
        names = sorted(z.namelist())
        name_set = set(names)

        # 1. Ekstrak SEMUA ubin, pohon, bangunan, pilar dari map/1.pd + map/1.pn
        if "map/1.pn" in name_set and "map/1.pd" in name_set:
            pn, pd = z.read("map/1.pn"), z.read("map/1.pd")
            cnt = struct.unpack_from(">h", pn, 0)[0]
            ids = [struct.unpack_from(">h", pn, 2 + i * 2)[0] for i in range(cnt)]
            pngs = carve_pngs(pd)
            for i, raw in enumerate(pngs):
                tid = ids[i] if i < len(ids) else f"extra_{i}"
                fn = f"{tid}.png"
                (dirs["tiles"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                manifest["tiles"].append({"id": tid, "file": f"assets/tiles/{fn}", "w": w, "h": h})

        # 2. Ekstrak SEMUA common/*.png (icon, HUD, cincin, aksesoris, VIP, tanda)
        for nm in names:
            if nm.startswith("common/") and nm.endswith(".png"):
                raw = z.read(nm)
                fn = os.path.basename(nm)
                (dirs["common"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                manifest["common"].append({"name": fn, "file": f"assets/common/{fn}", "w": w, "h": h})
            elif nm.startswith("ani/") and nm.endswith(".png"):
                raw = z.read(nm)
                fn = os.path.basename(nm)
                (dirs["ani"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                manifest["ani"].append({"name": fn, "file": f"assets/ani/{fn}", "w": w, "h": h})
            elif nm.startswith("ani/") and nm.endswith(".pd"):
                raw = z.read(nm)
                pack_id = Path(nm).stem
                carved = carve_pngs(raw)
                if carved:
                    pdir = dirs["ani_packs"] / pack_id
                    pdir.mkdir(parents=True, exist_ok=True)
                    items = []
                    for idx, cpng in enumerate(carved):
                        fn = f"{idx:03d}.png"
                        (pdir / fn).write_bytes(cpng)
                        w, h = png_size(cpng)
                        items.append({"file": f"assets/ani_packs/{pack_id}/{fn}", "w": w, "h": h})
                    manifest["ani_packs"][pack_id] = items
                else:
                    manifest["ani_raw_pd"].append({"pack": pack_id, "size": len(raw), "head": raw[:8].hex()})
            elif nm.startswith("assets/giing_audio/") and nm.endswith(".ogg"):
                fn = os.path.basename(nm)
                (dirs["audio"] / fn).write_bytes(z.read(nm))
                manifest["audio"].append({"name": fn, "file": f"assets/audio/{fn}"})
            elif nm.startswith("logo/") and nm.endswith(".png"):
                fn = os.path.basename(nm)
                raw = z.read(nm)
                (dirs["logo"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                manifest["logo"].append({"name": fn, "file": f"assets/logo/{fn}", "w": w, "h": h})
            elif nm.startswith("res/drawable") and nm.endswith(".png") and not nm.endswith(".9.png"):
                fn = nm.replace("/", "_")
                raw = z.read(nm)
                (dirs["res"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                manifest["res"].append({"name": fn, "file": f"assets/res/{fn}", "w": w, "h": h})
            elif nm in ("assets/dict_en.txt", "assets/p.ini"):
                (dirs["meta"] / os.path.basename(nm)).write_bytes(z.read(nm))

    # 3. Ekspor SEMUA tabel pvtk_private.db (NPC, room, posisi, item, armor, weapon, pet, musuh, VIP)
    if DB_PATH.is_file():
        conn = sqlite3.connect(str(DB_PATH))
        conn.row_factory = sqlite3.Row
        tables = [r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()]
        for tb in tables:
            rows = [dict(r) for r in conn.execute(f'SELECT * FROM "{tb}"').fetchall()]
            out_tb = dirs["db"] / f"{tb}.json"
            out_tb.write_text(json.dumps(rows, ensure_ascii=False), encoding="utf-8")
            manifest["db_tables"][tb] = {"rows": len(rows), "file": f"assets/data/db/{tb}.json"}
        conn.close()
        print(f"[DB] Diekspor {len(tables)} tabel dari {DB_PATH}")
    else:
        print(f"[WARN] Database tidak ditemukan di {DB_PATH}")

    manifest["counts"] = {
        "tiles": len(manifest["tiles"]),
        "common": len(manifest["common"]),
        "ani": len(manifest["ani"]),
        "ani_packs_png": sum(len(v) for v in manifest["ani_packs"].values()),
        "ani_packs_folders": len(manifest["ani_packs"]),
        "ani_raw_pd": len(manifest["ani_raw_pd"]),
        "audio": len(manifest["audio"]),
        "logo": len(manifest["logo"]),
        "res": len(manifest["res"]),
        "db_tables": len(manifest["db_tables"]),
    }

    (dirs["data"] / "asset_manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    # 4. Buat katalog visual interaktif dengan tab & pencarian (preview_all.html)
    preview = """<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PVTK Full Asset Explorer</title>
<style>
body{margin:0;background:#111622;color:#eee;font:12px system-ui,sans-serif}
.bar{position:sticky;top:0;background:#182033;padding:8px;display:flex;flex-wrap:wrap;gap:6px;border-bottom:1px solid #334;z-index:9}
button{background:#26324d;color:#ffd25a;border:1px solid #485e8c;border-radius:6px;padding:5px 9px;font-weight:700;cursor:pointer}
button.on{background:#ffd25a;color:#111}
input{flex:1;min-width:130px;background:#0d1322;color:#fff;border:1px solid #485e8c;border-radius:6px;padding:5px 8px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;padding:8px}
.c{background:#1d2538;border:1px solid #334;border-radius:6px;padding:5px;text-align:center}
.c img{max-width:74px;max-height:74px;image-rendering:pixelated;background:repeating-conic-gradient(#444 0 25%,#282828 0 50%) 50%/10px 10px}
.n{font-size:9px;color:#8ef;margin-top:3px;word-break:break-all}
.stat{padding:6px 10px;color:#9cf;font-size:11px}
</style></head><body>
<div class="bar" id="tabs"></div>
<div class="stat" id="stat">Memuat asset_manifest.json...</div>
<div class="g" id="grid"></div>
<script>
let M=null, cur="tiles";
fetch("./assets/data/asset_manifest.json").then(r=>r.json()).then(d=>{
  M=d;
  const cats=["tiles","common","ani","ani_packs","audio","db_tables"];
  const bar=document.getElementById("tabs");
  cats.forEach(c=>{
    const b=document.createElement("button"); b.textContent=c.toUpperCase(); b.dataset.c=c;
    b.onclick=()=>{cur=c; render();}; bar.appendChild(b);
  });
  const q=document.createElement("input"); q.id="q"; q.placeholder="Cari nomor/nama aset..."; q.oninput=render;
  bar.appendChild(q);
  render();
});
function render(){
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.c===cur));
  const q=(document.getElementById("q")?.value||"").toLowerCase();
  const g=document.getElementById("grid"); g.innerHTML="";
  let list=[];
  if(cur==="ani_packs"){
    Object.entries(M.ani_packs).forEach(([k,arr])=>arr.forEach((it,i)=>list.push({label:`${k}/${i}`,file:it.file,w:it.w,h:it.h})));
  }else if(cur==="audio"){
    list=M.audio.map(a=>({label:a.name,file:a.file,audio:true}));
  }else if(cur==="db_tables"){
    list=Object.entries(M.db_tables).map(([k,v])=>({label:`${k} (${v.rows} baris)`,file:v.file,json:true}));
  }else{
    list=(M[cur]||[]).map(x=>({label:x.name||String(x.id),file:x.file,w:x.w,h:x.h}));
  }
  const fil=list.filter(x=>x.label.toLowerCase().includes(q)||x.file.toLowerCase().includes(q));
  document.getElementById("stat").textContent=`Kategori: ${cur} | Tampil ${Math.min(fil.length,400)} dari ${fil.length} aset | Ringkasan: `+JSON.stringify(M.counts);
  fil.slice(0,400).forEach(it=>{
    const d=document.createElement("div"); d.className="c";
    if(it.audio) d.innerHTML=`<div class="n">${it.label}</div><audio controls preload="none" style="width:100%;height:26px" src="${it.file}"></audio>`;
    else if(it.json) d.innerHTML=`<div class="n">${it.label}</div><a style="color:#ffd25a;font-size:10px" href="${it.file}" target="_blank">Buka JSON</a>`;
    else d.innerHTML=`<img loading="lazy" src="${it.file}"><div class="n">${it.label}<br>${it.w}x${it.h}</div>`;
    g.appendChild(d);
  });
}
</script></body></html>"""
    (OUT_DIR / "preview_all.html").write_text(preview, encoding="utf-8")
    print("[SELESAI] Ringkasan aset:", json.dumps(manifest["counts"], indent=2))


if __name__ == "__main__":
    extract_all()
