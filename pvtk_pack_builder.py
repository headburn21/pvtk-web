#!/usr/bin/env python3
"""PVTK Web Asset Pack Builder (.pvpk) — Zero-Dependency, Cloudflare Safe (<8 MB/pack)"""
import hashlib
import json
import mimetypes
import struct
from pathlib import Path

ROOT = Path.home() / "pvtk_web"
ASSETS = ROOT / "assets"
PACK_DIR = ASSETS / "packs"
PACK_DIR.mkdir(parents=True, exist_ok=True)
MAX_CHUNK = 8 * 1024 * 1024  # 8 MB per file paket

EXCLUDE_NAMES = {
    "accounts.json",
    "security_audit_log.json",
    "sqlite_sequence.json",
    "structure_audit.json",
    "dict_entries.json",
    "dict_translations.json",
    "patch_manifest.json",
}

GROUPS = [
    ("ui", ["common", "logo", "res"]),
    ("tiles", ["tiles"]),
    ("sprites", ["ani", "ani_packs"]),
    ("data", ["data", "meta"]),
    ("audio", ["audio"]),
]

MIME_MAP = {
    ".png": "image/png",
    ".json": "application/json",
    ".ogg": "audio/ogg",
    ".txt": "text/plain; charset=utf-8",
    ".ini": "text/plain; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".xml": "application/xml",
}


def get_mime(p: Path) -> str:
    return MIME_MAP.get(p.suffix.lower()) or mimetypes.guess_type(str(p))[0] or "application/octet-stream"


def write_pack(name: str, entries: list) -> dict:
    index = []
    body = bytearray()
    for rel, raw, mime in entries:
        index.append({"p": rel, "o": len(body), "l": len(raw), "m": mime})
        body.extend(raw)
    hdr = json.dumps(index, separators=(",", ":")).encode("utf-8")
    blob = b"PVPK" + struct.pack(">I", len(hdr)) + hdr + bytes(body)
    out_file = PACK_DIR / f"{name}.pvpk"
    out_file.write_bytes(blob)
    sha = hashlib.sha256(blob).hexdigest()[:16]
    return {
        "name": name,
        "url": f"assets/packs/{name}.pvpk",
        "files": len(entries),
        "bytes": len(blob),
        "sha": sha,
    }


def build():
    for old in PACK_DIR.glob("*.pvpk"):
        old.unlink()

    packs = []
    total_files = 0
    total_bytes = 0
    ver_hash = hashlib.sha256()

    for gname, subdirs in GROUPS:
        bucket, bucket_size, part = [], 0, 1
        for sub in subdirs:
            base = ASSETS / sub
            if not base.is_dir():
                continue
            for p in sorted(base.rglob("*")):
                if not p.is_file() or p.name in EXCLUDE_NAMES:
                    continue
                if "packs" in p.parts:
                    continue
                raw = p.read_bytes()
                rel = str(p.relative_to(ROOT)).replace("\\", "/")
                mime = get_mime(p)
                if bucket and bucket_size + len(raw) > MAX_CHUNK:
                    meta = write_pack(f"{gname}_p{part}", bucket)
                    packs.append(meta)
                    ver_hash.update(meta["sha"].encode())
                    total_files += meta["files"]
                    total_bytes += meta["bytes"]
                    bucket, bucket_size, part = [], 0, part + 1
                bucket.append((rel, raw, mime))
                bucket_size += len(raw)
        if bucket:
            label = gname if part == 1 else f"{gname}_p{part}"
            meta = write_pack(label, bucket)
            packs.append(meta)
            ver_hash.update(meta["sha"].encode())
            total_files += meta["files"]
            total_bytes += meta["bytes"]

    manifest = {
        "version": ver_hash.hexdigest()[:12],
        "total_packs": len(packs),
        "total_files": total_files,
        "total_bytes": total_bytes,
        "packs": packs,
    }
    (ASSETS / "data" / "patch_manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"[PACK OK] Versi {manifest['version']} | {len(packs)} paket | {total_files} file | {total_bytes/1024/1024:.2f} MB")
    for pk in packs:
        print(f"  - {pk['name']}.pvpk: {pk['files']} file ({pk['bytes']/1024/1024:.2f} MB)")


if __name__ == "__main__":
    build()
