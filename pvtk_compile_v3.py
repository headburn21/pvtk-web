#!/usr/bin/env python3
"""Kompilator Biner .spr + Properti Lengkap APK untuk PVTK Web v3"""
import json
import struct
from pathlib import Path

ROOT = Path.home() / "pvtk_web"
ASSETS = ROOT / "assets"
FRAMES = json.loads((ASSETS / "data/frames_index.json").read_text(encoding="utf-8"))
MANIFEST = json.loads((ASSETS / "data/asset_manifest.json").read_text(encoding="utf-8"))


def find_ani_img(sid: int) -> str:
    for rel in (f"assets/ani/ani2/{sid}.png", f"assets/ani/{sid}.png"):
        if (ROOT / rel).is_file():
            return rel
    return ""


def parse_spr(path: Path):
    b = path.read_bytes()
    if len(b) < 4:
        return None
    pos = 0
    sheet_cnt = b[pos]
    pos += 1
    if sheet_cnt == 0 or sheet_cnt > 16 or pos + sheet_cnt * 3 + 1 > len(b):
        return None

    sheets = {}
    resolved_count = 0
    for _ in range(sheet_cnt):
        layer = b[pos]
        sid = struct.unpack_from(">H", b, pos + 1)[0]
        pos += 3
        img_rel = find_ani_img(sid)
        fr_list = FRAMES["ani"].get(str(sid)) or []
        if img_rel and fr_list:
            resolved_count += 1
        sheets[str(layer)] = {"sid": sid, "img": img_rel, "has_fr": bool(fr_list)}

    if resolved_count == 0:
        return None

    frame_cnt = b[pos]
    pos += 1
    if frame_cnt == 0 or frame_cnt > 120:
        return None

    frames = []
    for _ in range(frame_cnt):
        if pos >= len(b):
            break
        part_cnt = b[pos]
        pos += 1
        if pos + part_cnt * 5 > len(b):
            break
        parts = []
        for _ in range(part_cnt):
            layer, fid, dx, dy, tr = struct.unpack_from(">BBbbB", b, pos)
            pos += 5
            sh = sheets.get(str(layer))
            if sh and sh["img"] and sh["has_fr"]:
                parts.append([layer, fid, dx, dy, tr])
        if parts:
            frames.append(parts)

    if not frames:
        return None
    return {"sheets": sheets, "frames": frames}


def build():
    # 1. Kompilasi seluruh file .spr yang memiliki PNG + .fr valid
    spr_dir = ASSETS / "meta/ani/ani2"
    compiled_spr = {}
    used_sids = set()

    for fp in sorted(spr_dir.glob("sprite_*.spr")):
        sid_str = fp.stem.replace("sprite_", "")
        parsed = parse_spr(fp)
        if parsed:
            compiled_spr[sid_str] = parsed
            for sh in parsed["sheets"].values():
                if sh["img"] and sh["has_fr"]:
                    used_sids.add(str(sh["sid"]))

    # Lampirkan tabel .fr hanya untuk sheet yang benar-benar dipakai .spr
    spr_bundle = {
        "fr": {sid: FRAMES["ani"][sid] for sid in sorted(used_sids) if sid in FRAMES["ani"]},
        "sprites": compiled_spr,
    }
    (ASSETS / "data/sprites_compiled.json").write_text(
        json.dumps(spr_bundle, separators=(",", ":")), encoding="utf-8"
    )

    # 2. Indeks penuh semua properti APK (pet packs, karakter, HUD frames, item, audio, peta)
    pet_packs = {}
    for pk_id in ("30", "31", "32", "33", "35", "36", "37", "38", "39", "41"):
        if pk_id in MANIFEST.get("ani_packs", {}):
            pet_packs[pk_id] = [x["file"] for x in MANIFEST["ani_packs"][pk_id]]

    hud_fr = {
        k: FRAMES["common"].get(k, [])
        for k in ("206", "216", "505", "237", "238", "115", "11", "25", "31", "213", "310")
    }

    # Kategorisasi item dari dict_en.txt (armor, weapon, ring, accessory, helm, pants, gloves)
    gear_cats = {"weapon": [], "armor": [], "helm": [], "ring": [], "accessory": [], "mount_pet": []}
    dict_en = ASSETS / "meta/config/dict_en.txt"
    if dict_en.is_file():
        for ln in dict_en.read_text(encoding="utf-8", errors="ignore").splitlines():
            parts = ln.split("\t")
            if len(parts) >= 3 and parts[0] == "I":
                iid, name = parts[1], parts[2].strip()
                low = name.lower()
                if any(k in low for k in ("sword", "blade", "axe", "bow", "staff", "spear", "wand", "dagger", "weapon")):
                    gear_cats["weapon"].append({"id": iid, "name": name})
                elif any(k in low for k in ("armor", "robe", "shirt", "pants", "gloves", "boots", "spaulder")):
                    gear_cats["armor"].append({"id": iid, "name": name})
                elif any(k in low for k in ("helm", "hat", "crown", "cap", "mask")):
                    gear_cats["helm"].append({"id": iid, "name": name})
                elif "ring" in low or "cincin" in low:
                    gear_cats["ring"].append({"id": iid, "name": name})
                elif any(k in low for k in ("necklace", "amulet", "charm", "pendant", "belt", "wing", "cloak", "cape")):
                    gear_cats["accessory"].append({"id": iid, "name": name})
                elif any(k in low for k in ("pet", "mount", "egg", "horse", "dragon", "fox", "wolf")):
                    gear_cats["mount_pet"].append({"id": iid, "name": name})

    props = {
        "hud_frames": hud_fr,
        "pet_packs": pet_packs,
        "available_spr_ids": sorted(compiled_spr.keys(), key=lambda x: int(x) if x.isdigit() else 999999),
        "audio_list": [a["name"] for a in MANIFEST.get("audio", [])],
        "gear_catalog_counts": {k: len(v) for k, v in gear_cats.items()},
        "gear_samples": {k: v[:40] for k, v in gear_cats.items()},
    }
    (ASSETS / "data/apk_properties.json").write_text(
        json.dumps(props, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    print(f"[COMPILE v3 OK] .spr terkompilasi: {len(compiled_spr)} | Pet Packs: {len(pet_packs)} | Gear dict: {props['gear_catalog_counts']}")


if __name__ == "__main__":
    build()
