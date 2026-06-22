#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Builds dist/v1 from YAML bundles.

Outputs:
- dist/v1/index.json
- dist/v1/formulas.json (merged list)
- dist/v1/bundles/*.yaml (copied)
- dist/index.json (points to latest stable major v1)
"""

from __future__ import annotations
import json
import hashlib
from pathlib import Path
from typing import Dict, Any, List, Tuple
import yaml

ROOT = Path(__file__).resolve().parents[1]
BUNDLES_DIR = ROOT / "bundles"
DIST_DIR = ROOT / "dist"
DIST_V1 = DIST_DIR / "v1"

CATALOG_VERSION = "1.4.0"
ENGINE_MIN_VERSION = "0.2.0"
FORMAT_VERSION = 1

def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def load_yaml(path: Path) -> Dict[str, Any]:
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"Bundle {path} is not a YAML mapping")
    return data

def validate_bundle(bundle: Dict[str, Any], path: Path) -> None:
    required_top = ["format_version", "catalog_version", "bundle_version", "namespace", "min_engine_version", "formulas"]
    for k in required_top:
        if k not in bundle:
            raise ValueError(f"Missing '{k}' in {path}")
    if bundle["format_version"] != FORMAT_VERSION:
        raise ValueError(f"Unsupported format_version in {path}: {bundle['format_version']}")
    if bundle["catalog_version"] != CATALOG_VERSION:
        raise ValueError(f"catalog_version mismatch in {path}: {bundle['catalog_version']}")
    if bundle["min_engine_version"] != ENGINE_MIN_VERSION:
        raise ValueError(f"min_engine_version mismatch in {path}: {bundle['min_engine_version']}")
    if not isinstance(bundle["formulas"], list):
        raise ValueError(f"'formulas' must be list in {path}")
    for f in bundle["formulas"]:
        if not isinstance(f, dict) or "id" not in f or "forms" not in f or "variables" not in f:
            raise ValueError(f"Invalid formula entry in {path}: {f}")
        if not isinstance(f["forms"], dict) or len(f["forms"]) == 0:
            raise ValueError(f"Formula {f.get('id')} in {path} has invalid 'forms'")
        if not isinstance(f["variables"], dict) or len(f["variables"]) == 0:
            raise ValueError(f"Formula {f.get('id')} in {path} has invalid 'variables'")

def main() -> None:
    bundle_paths = sorted(BUNDLES_DIR.glob("**/*.yaml"))
    if not bundle_paths:
        raise SystemExit("No YAML bundles found in ./bundles")

    # Clean dist/v1
    if DIST_V1.exists():
        for p in DIST_V1.glob("**/*"):
            if p.is_file():
                p.unlink()
        # Keep dirs, then recreate bundles dir
    (DIST_V1 / "bundles").mkdir(parents=True, exist_ok=True)

    all_formulas: List[Dict[str, Any]] = []
    bundle_index: List[Dict[str, Any]] = []
    seen_ids = set()

    for bp in bundle_paths:
        b = load_yaml(bp)
        validate_bundle(b, bp)

        # copy bundle
        raw = bp.read_bytes()
        out_path = DIST_V1 / "bundles" / bp.name
        out_path.write_bytes(raw)

        # collect formulas
        formulas = b["formulas"]
        for f in formulas:
            fid = f["id"]
            if fid in seen_ids:
                raise ValueError(f"Duplicate formula id: {fid} (in {bp})")
            seen_ids.add(fid)
            all_formulas.append(f)

        bundle_index.append({
            "file": f"bundles/{bp.name}",
            "namespace": b["namespace"],
            "bundle_version": b["bundle_version"],
            "catalog_version": b["catalog_version"],
            "min_engine_version": b["min_engine_version"],
            "sha256": sha256_bytes(raw),
            "count": len(formulas),
        })

    # Write merged formulas.json
    formulas_path = DIST_V1 / "formulas.json"
    formulas_bytes = json.dumps(all_formulas, ensure_ascii=False, indent=2).encode("utf-8")
    formulas_path.write_bytes(formulas_bytes)

    # Write index.json
    index = {
        "format_version": FORMAT_VERSION,
        "catalog_version": CATALOG_VERSION,
        "engine_min_version": ENGINE_MIN_VERSION,
        "bundles": bundle_index,
        "total_formulas": len(all_formulas),
        "sha256_formulas": sha256_bytes(formulas_bytes),
    }
    (DIST_V1 / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")

    # dist/index.json as "latest"
    latest = {
        "latest_major": "v1",
        "latest_catalog_version": CATALOG_VERSION,
        "stable": {"major": "v1", "catalog_version": CATALOG_VERSION},
    }
    DIST_DIR.mkdir(exist_ok=True)
    (DIST_DIR / "index.json").write_text(json.dumps(latest, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Built dist/v1 with {len(all_formulas)} formulas in {len(bundle_index)} bundles.")

if __name__ == "__main__":
    main()
