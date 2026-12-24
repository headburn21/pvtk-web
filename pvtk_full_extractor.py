#!/usr/bin/env python3
"""
PVTK Full Precision Extractor v2 (Zero-Dependency, Termux Ready)
Menyusun seluruh struktur APK (tiles, common, ani, ani_packs, .fr, .pl, .spr, .ui, audio, logo, res, DB)
serta mengaudit kecocokan indeks & header biner agar parser game.js 100% akurat.
"""
import json
import os
import sqlite3
import struct
import zipfile
import zlib
from pathlib import Path

HOME = Path.home()
DOWNLOAD = Path("/sdcard/Download")
OUT_DIR = HOME / "pvtk_web"
DB_PATH = HOME / "pvtk_repo" / "pvtk_private.db"
PNG_SIG = b"\x89PNG\r\n\x1a\n"
SKIP_PUBLIC_ASSETS = {"assets/ota_url.txt", "assets/report_url.txt"}


def find_apk() -> Path:
    for name in ("PVTK_Sync_v1.0_signed.apk", "PVTK_New_v1.0_signed.apk", "PVTK_PrivateServer_v1.apk"):
        p = DOWNLOAD / name
        if p.is_file():
            return p
    raise FileNotFoundError("APK PVTK tidak ditemukan di /sdcard/Download")


def png_size(data: bytes):
    if len(data) >= 24 and data[:8] == PNG_SIG:
        return struct.unpack(">II", data[16:24])
    return 0, 0


def carve_pngs(blob: bytes):
    """Ambil semua PNG utuh dari buffer biner, termasuk jika terkompresi zlib."""
    source = blob
    was_zlib = False
    if PNG_SIG not in source and len(source) > 2:
        for offset in (0, 2, 4, 8):
            try:
                dec = zlib.decompress(source[offset:])
                if PNG_SIG in dec:
                    source = dec
                    was_zlib = True
                    break
            except Exception:
                pass

    pos, starts = 0, []
    while True:
        idx = source.find(PNG_SIG, pos)
        if idx == -1:
            break
        starts.append(idx)
        pos = idx + 8

    out = []
    for i, st in enumerate(starts):
        en = starts[i + 1] if i + 1 < len(starts) else len(source)
        ie = source.find(b"IEND", st, en)
        chunk = source[st : ie + 8] if ie != -1 else source[st:en]
        out.append(chunk)
    return out, was_zlib


def write_rel(base: Path, rel_path: str, data: bytes):
    dst = base / rel_path
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_bytes(data)
    return dst


def extract_all():
    apk = find_apk()
    print(f"[APK] Ekstraksi presisi v2: {apk}")

    dirs = {
        "tiles": OUT_DIR / "assets" / "tiles",
        "common": OUT_DIR / "assets" / "common",
        "ani": OUT_DIR / "assets" / "ani",
        "ani_packs": OUT_DIR / "assets" / "ani_packs",
        "audio": OUT_DIR / "assets" / "audio",
        "logo": OUT_DIR / "assets" / "logo",
        "res": OUT_DIR / "assets" / "res",
        "meta_common": OUT_DIR / "assets" / "meta" / "common",
        "meta_ani": OUT_DIR / "assets" / "meta" / "ani",
        "meta_ui": OUT_DIR / "assets" / "meta" / "ui",
        "meta_cfg": OUT_DIR / "assets" / "meta" / "config",
        "data": OUT_DIR / "assets" / "data",
        "db": OUT_DIR / "assets" / "data" / "db",
    }
    for d in dirs.values():
        d.mkdir(parents=True, exist_ok=True)

    manifest = {
        "version": 2,
        "apk": apk.name,
        "counts": {},
        "map_audit": {},
        "tiles": [],
        "common": [],
        "ani": [],
        "ani_packs": {},
        "ani_raw_pd": [],
        "meta": {"common": [], "ani_pn": [], "ani_fr": [], "ani_pl": [], "ani_spr": [], "ui": [], "config": []},
        "audio": [],
        "logo": [],
        "res": [],
        "db_tables": {},
        "binary_samples": {},
    }

    with zipfile.ZipFile(apk) as z:
        names = sorted(z.namelist())
        name_set = set(names)

        # 1. MAP: map/1.pn + map/1.pd (verifikasi presisi indeks vs PNG)
        if "map/1.pn" in name_set and "map/1.pd" in name_set:
            pn, pd = z.read("map/1.pn"), z.read("map/1.pd")
            cnt_be = struct.unpack_from(">h", pn, 0)[0]
            ids = [struct.unpack_from(">h", pn, 2 + i * 2)[0] for i in range(max(0, cnt_be)) if 2 + i * 2 + 2 <= len(pn)]
            pngs, map_zlib = carve_pngs(pd)
            manifest["map_audit"] = {
                "pn_bytes": len(pn),
                "pn_declared_count": cnt_be,
                "pn_parsed_ids": len(ids),
                "pd_bytes": len(pd),
                "pd_carved_pngs": len(pngs),
                "exact_match": len(ids) == len(pngs),
                "was_zlib": map_zlib,
                "pn_head_hex": pn[:16].hex(),
            }
            map_index = {}
            for i, raw in enumerate(pngs):
                tid = str(ids[i]) if i < len(ids) else f"extra_{i}"
                fn = f"{tid}.png"
                (dirs["tiles"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                rec = {"id": tid, "file": f"assets/tiles/{fn}", "w": w, "h": h}
                manifest["tiles"].append(rec)
                map_index[tid] = rec
            (dirs["data"] / "map_index.json").write_text(json.dumps(map_index, indent=2), encoding="utf-8")

        # 2. Iterasi seluruh entry APK secara presisi
        for nm in names:
            if nm.endswith("/"):
                continue

            # COMMON (PNG + .fr + .t + .xml)
            if nm.startswith("common/"):
                rel = nm[len("common/"):]
                raw = z.read(nm)
                ext = Path(nm).suffix.lower()
                if ext == ".png":
                    write_rel(dirs["common"], rel, raw)
                    w, h = png_size(raw)
                    manifest["common"].append({"name": rel, "file": f"assets/common/{rel}", "w": w, "h": h})
                elif ext in (".fr", ".t", ".xml"):
                    write_rel(dirs["meta_common"], rel, raw)
                    manifest["meta"]["common"].append({"name": rel, "file": f"assets/meta/common/{rel}", "size": len(raw)})
                    if f"common_{ext}" not in manifest["binary_samples"]:
                        manifest["binary_samples"][f"common_{ext}"] = {"file": nm, "size": len(raw), "head_hex": raw[:32].hex()}

            # ANI (PNG, PD, PN, FR, PL, SPR)
            elif nm.startswith("ani/"):
                rel = nm[len("ani/"):]
                raw = z.read(nm)
                ext = Path(nm).suffix.lower()
                if ext == ".png":
                    write_rel(dirs["ani"], rel, raw)
                    w, h = png_size(raw)
                    manifest["ani"].append({"name": rel, "file": f"assets/ani/{rel}", "w": w, "h": h})
                elif ext == ".pd":
                    pack_id = Path(rel).stem
                    carved, was_zlib = carve_pngs(raw)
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
                        manifest["ani_raw_pd"].append({"pack": rel, "size": len(raw), "head_hex": raw[:16].hex()})
                elif ext in (".pn", ".fr", ".pl", ".spr"):
                    write_rel(dirs["meta_ani"], rel, raw)
                    bucket = f"ani_{ext[1:]}"
                    manifest["meta"][bucket].append({"name": rel, "file": f"assets/meta/ani/{rel}", "size": len(raw)})
                    if bucket not in manifest["binary_samples"]:
                        manifest["binary_samples"][bucket] = {"file": nm, "size": len(raw), "head_hex": raw[:32].hex()}

            # UI (.ui)
            elif nm.startswith("ui/") and nm.endswith(".ui"):
                rel = nm[len("ui/"):]
                raw = z.read(nm)
                write_rel(dirs["meta_ui"], rel, raw)
                manifest["meta"]["ui"].append({"name": rel, "file": f"assets/meta/ui/{rel}", "size": len(raw)})
                if "ui_file" not in manifest["binary_samples"]:
                    manifest["binary_samples"]["ui_file"] = {"file": nm, "size": len(raw), "head_hex": raw[:32].hex()}

            # AUDIO (.ogg)
            elif nm.startswith("assets/giing_audio/") and nm.endswith(".ogg"):
                fn = os.path.basename(nm)
                (dirs["audio"] / fn).write_bytes(z.read(nm))
                manifest["audio"].append({"name": fn, "file": f"assets/audio/{fn}"})

            # CONFIG aman di assets/ (blokir ota_url.txt & report_url.txt dari web publik)
            elif nm.startswith("assets/") and not nm.startswith("assets/giing_audio/"):
                if nm in SKIP_PUBLIC_ASSETS:
                    continue
                rel = nm[len("assets/"):]
                raw = z.read(nm)
                write_rel(dirs["meta_cfg"], rel, raw)
                manifest["meta"]["config"].append({"name": rel, "file": f"assets/meta/config/{rel}", "size": len(raw)})

            # LOGO (.png)
            elif nm.startswith("logo/") and nm.endswith(".png"):
                fn = os.path.basename(nm)
                raw = z.read(nm)
                (dirs["logo"] / fn).write_bytes(raw)
                w, h = png_size(raw)
                manifest["logo"].append({"name": fn, "file": f"assets/logo/{fn}", "w": w, "h": h})

            # RES DRAWABLE (.png)
            elif nm.startswith("res/") and nm.endswith(".png"):
                safe_name = nm[len("res/"):].replace("/", "__")
                raw = z.read(nm)
                (dirs["res"] / safe_name).write_bytes(raw)
                w, h = png_size(raw)
                manifest["res"].append({"name": safe_name, "file": f"assets/res/{safe_name}", "w": w, "h": h})

    # 3. DATABASE SQLite -> JSON penuh setiap tabel
    if DB_PATH.is_file():
        conn = sqlite3.connect(str(DB_PATH))
        conn.row_factory = sqlite3.Row
        tables = sorted(r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())
        for tb in tables:
            cols = [c[1] for c in conn.execute(f'PRAGMA table_info("{tb}")').fetchall()]
            rows = [dict(r) for r in conn.execute(f'SELECT * FROM "{tb}"').fetchall()]
            (dirs["db"] / f"{tb}.json").write_text(json.dumps(rows, ensure_ascii=False), encoding="utf-8")
            manifest["db_tables"][tb] = {"rows": len(rows), "columns": cols, "file": f"assets/data/db/{tb}.json"}
        conn.close()

    manifest["counts"] = {
        "tiles_png": len(manifest["tiles"]),
        "common_png": len(manifest["common"]),
        "common_meta": len(manifest["meta"]["common"]),
        "ani_png": len(manifest["ani"]),
        "ani_packs_folders": len(manifest["ani_packs"]),
        "ani_packs_png": sum(len(v) for v in manifest["ani_packs"].values()),
        "ani_raw_pd": len(manifest["ani_raw_pd"]),
        "ani_pn": len(manifest["meta"]["ani_pn"]),
        "ani_fr": len(manifest["meta"]["ani_fr"]),
        "ani_pl": len(manifest["meta"]["ani_pl"]),
        "ani_spr": len(manifest["meta"]["ani_spr"]),
        "ui_files": len(manifest["meta"]["ui"]),
        "audio_ogg": len(manifest["audio"]),
        "logo_png": len(manifest["logo"]),
        "res_png": len(manifest["res"]),
        "config_files": len(manifest["meta"]["config"]),
        "db_tables": len(manifest["db_tables"]),
    }

    (dirs["data"] / "asset_manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    # 4. Ringkasan audit bersih untuk dicek & dikirim
    audit_report = {
        "counts": manifest["counts"],
        "map_audit": manifest["map_audit"],
        "ani_pn_files": [x["name"] for x in manifest["meta"]["ani_pn"]],
        "ani_raw_pd_sample": manifest["ani_raw_pd"][:10],
        "binary_samples": manifest["binary_samples"],
        "db_tables": {k: {"rows": v["rows"], "columns": v["columns"]} for k, v in manifest["db_tables"].items()},
    }
    audit_txt = json.dumps(audit_report, ensure_ascii=False, indent=2) + "\n"
    (dirs["data"] / "structure_audit.json").write_text(audit_txt, encoding="utf-8")
    if DOWNLOAD.is_dir():
        (DOWNLOAD / "audit_struktur_hasil.txt").write_text(audit_txt, encoding="utf-8")

    print("=== AUDIT STRUKTUR v2 SELESAI ===")
    print(json.dumps(manifest["counts"], indent=2))
    print("Map Match:", manifest["map_audit"])
    print("File laporan tersimpan di: /sdcard/Download/audit_struktur_hasil.txt")


if __name__ == "__main__":
    extract_all()
