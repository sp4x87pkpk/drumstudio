#!/usr/bin/env python3
"""Pre-push verification, config sync, and fixed-port (8080) local preview for drumstudio.

Usage:
  python3 scripts/verify.py                # Run all verification checks
  python3 scripts/verify.py --sync-config  # Regenerate room-config.js from studio-spec.json
  python3 scripts/verify.py --serve        # Reuse or start local HTTP server on port 8080
"""

from __future__ import annotations

import argparse
import ast
import json
import os
import re
import socket
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPEC_JSON_PATH = ROOT / "studio-spec.json"
CONFIG_JS_PATH = ROOT / "room-config.js"
INDEX_HTML_PATH = ROOT / "index.html"
GITIGNORE_PATH = ROOT / ".gitignore"
PREVIEW_PORT = 8080

FORBIDDEN_TRACKED_FILES = {
    "beam-acoustic-detail.html",
    "harlem-living-room.html",
    "ikea-outdoor-layouts.html",
    "morandi-acoustic-palettes.html",
    "morandi-masters-studio.html",
    "stage2-milan-studio.html",
    "6df28021ad519d07730b93f338149dee.jpg",
    "b72dee190d9d842daad843010ec51cd1.jpg",
    "f6ff8136782eb54c3913185156c940f8.jpg",
}

REQUIRED_GITIGNORE_ENTRIES = {
    "_archive/",
    "beam-acoustic-detail.html",
    "harlem-living-room.html",
    "ikea-outdoor-layouts.html",
    "morandi-acoustic-palettes.html",
    "morandi-masters-studio.html",
    "stage2-milan-studio.html",
}


def render_room_config_js(spec: dict) -> str:
    payload = json.dumps(spec, indent=2, ensure_ascii=False)
    return (
        "// Single source of truth ES module for Drum Studio (5.90m x 3.60m x 2.90m).\n"
        "// Synchronized with studio-spec.json (run `python3 scripts/verify.py --sync-config` after editing studio-spec.json).\n"
        "// Coordinate system (meters):\n"
        "//   X: 0.00 (A2 entrance wall) -> 5.90 (A1 rear sealed wall)\n"
        "//   Y: 0.00 (B1 left long wall) -> 3.60 (B2 right long wall / door hinge side)\n"
        "//   Z: 0.00 (floor) -> 2.90 (ceiling)\n\n"
        f"export const STUDIO_SPEC = {payload};\n\n"
        "export const META = STUDIO_SPEC.meta;\n"
        "export const STUDIO = STUDIO_SPEC.studio;\n"
        "export const AC_SPEC = STUDIO_SPEC.ac;\n"
        "export const PAINT_SPEC = STUDIO_SPEC.paint;\n"
        "export const LIGHTING_SPEC = STUDIO_SPEC.lighting;\n"
        "export const ELECTRICAL_SPEC = STUDIO_SPEC.electrical;\n"
        "export const CEILING_ACOUSTIC_SPEC = STUDIO_SPEC.ceilingAcoustic;\n"
        "export const WALL_ACOUSTIC_SPEC = STUDIO_SPEC.wallAcoustic;\n"
        "export const FLOOR_SPEC = STUDIO_SPEC.floor;\n"
    )


def sync_config() -> int:
    spec = json.loads(SPEC_JSON_PATH.read_text(encoding="utf-8"))
    CONFIG_JS_PATH.write_text(render_room_config_js(spec), encoding="utf-8")
    print(f"[OK] Regenerated {CONFIG_JS_PATH.relative_to(ROOT)} from {SPEC_JSON_PATH.relative_to(ROOT)}")
    return 0


def safe_eval_arith(expr: str) -> float:
    node = ast.parse(expr.strip(), mode="eval").body

    def _eval(n: ast.AST) -> float:
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)):
            return float(n.value)
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.UAdd, ast.USub)):
            val = _eval(n.operand)
            return val if isinstance(n.op, ast.UAdd) else -val
        if isinstance(n, ast.BinOp) and isinstance(n.op, (ast.Add, ast.Sub, ast.Mult, ast.Div)):
            left, right = _eval(n.left), _eval(n.right)
            if isinstance(n.op, ast.Add):
                return left + right
            if isinstance(n.op, ast.Sub):
                return left - right
            if isinstance(n.op, ast.Mult):
                return left * right
            return left / right
        raise ValueError(f"Unsupported expression: {expr}")

    return _eval(node)


def parse_index_room_constants(html_text: str) -> dict[str, float]:
    match = re.search(r"const\s+ROOM\s*=\s*\{(.*?)\n\s*\};", html_text, re.DOTALL)
    if not match:
        raise ValueError("Could not locate `const ROOM = { ... };` block in index.html")
    block = match.group(1)
    constants: dict[str, float] = {}
    for raw_line in block.splitlines():
        line = re.sub(r"//.*$", "", raw_line).strip()
        if not line:
            continue
        kv = re.match(r"^([A-Z0-9_]+)\s*:\s*(.+?)\s*,?$", line)
        if not kv:
            continue
        key, expr = kv.group(1), kv.group(2)
        constants[key] = safe_eval_arith(expr)
    return constants


def check_spec_and_parity(errors: list[str], warnings: list[str]) -> dict | None:
    if not SPEC_JSON_PATH.exists():
        errors.append("Missing studio-spec.json")
        return None
    if not CONFIG_JS_PATH.exists():
        errors.append("Missing room-config.js")
        return None

    spec = json.loads(SPEC_JSON_PATH.read_text(encoding="utf-8"))
    js_text = CONFIG_JS_PATH.read_text(encoding="utf-8")
    m = re.search(r"export const STUDIO_SPEC\s*=\s*(\{.*\});", js_text, re.DOTALL)
    if not m:
        errors.append("Could not parse `export const STUDIO_SPEC` in room-config.js")
        return spec

    try:
        js_spec = json.loads(m.group(1))
    except json.JSONDecodeError as exc:
        errors.append(f"Invalid JSON payload inside room-config.js: {exc}")
        return spec

    if js_spec != spec:
        errors.append(
            "studio-spec.json and room-config.js are out of sync (run `python3 scripts/verify.py --sync-config`)"
        )
    else:
        print("[OK] Spec parity: studio-spec.json and room-config.js match")

    # Internal invariants
    wa = spec["wallAcoustic"]
    ca = spec["ceilingAcoustic"]
    ac = spec["ac"]
    st = spec["studio"]
    lt = spec["lighting"]

    actual_wall_std = len(wa["standardPanels"])
    actual_clouds = len(ca["clouds"])
    if actual_wall_std != wa["standardWallPanelCount"]:
        errors.append(f"wallAcoustic.standardPanels length ({actual_wall_std}) != standardWallPanelCount ({wa['standardWallPanelCount']})")
    if actual_clouds != wa["standardCloudPanelCount"]:
        errors.append(f"ceilingAcoustic.clouds length ({actual_clouds}) != standardCloudPanelCount ({wa['standardCloudPanelCount']})")
    if actual_wall_std + actual_clouds != wa["standardPanelCountTotal"]:
        errors.append(f"Total standard panels ({actual_wall_std + actual_clouds}) != standardPanelCountTotal ({wa['standardPanelCountTotal']})")
    if any(p["wall"] == "A1" for p in wa["standardPanels"]):
        errors.append("A1 left solid wall must not have a regular 60x120 panel (preserve bare wall + corner trap)")

    if ac["zBottom"] >= ca["beamWrap"]["wrappedBottomZ"]:
        errors.append(f"AC bottom ({ac['zBottom']}) must sit below wrapped beam bottom ({ca['beamWrap']['wrappedBottomZ']})")
    if ac["zBottom"] <= wa["a1PanelTopAlignedZ"]:
        errors.append(f"AC bottom ({ac['zBottom']}) must clear A1 panel top ({wa['a1PanelTopAlignedZ']})")

    for spot_y in lt["recessTrack"]["spotYs"]:
        if ac["yStart"] <= spot_y <= ac["yEnd"]:
            errors.append(f"Recess track spot y={spot_y} overlaps SAMPO AC y={ac['yStart']}..{ac['yEnd']}")

    # 3-track vs 46-panel zero-collision checks
    half_t = lt.get("trackHalfWidthM", 0.016)
    cloud_hy = ca["cloudLenY"] / 2.0
    cloud_hx = ca["cloudLenX"] / 2.0
    for trk in lt["mainTracks"]:
        if trk["xEnd"] >= ca["beamWrap"]["wrappedXStart"]:
            errors.append(
                f"Main track {trk['id']} xEnd ({trk['xEnd']}) overlaps wrapped beam front ({ca['beamWrap']['wrappedXStart']})"
            )
        for cl in ca["clouds"]:
            x_overlap = not (trk["xEnd"] <= cl["cx"] - cloud_hx or trk["xStart"] >= cl["cx"] + cloud_hx)
            y_overlap = not (trk["y"] + half_t <= cl["cy"] - cloud_hy or trk["y"] - half_t >= cl["cy"] + cloud_hy)
            if x_overlap and y_overlap:
                errors.append(f"Main track {trk['id']} (y={trk['y']}) overlaps ceiling cloud {cl['id']} (y={cl['cy']})")

    t3_x = lt["recessTrack"]["x"]
    if t3_x - half_t <= ca["beamWrap"]["wrappedXEnd"]:
        errors.append(f"Recess track T3 x={t3_x} overlaps beam back wrap ({ca['beamWrap']['wrappedXEnd']})")
    if t3_x + half_t >= ca["slantCorner"]["frontMostX"]:
        errors.append(f"Recess track T3 x={t3_x} overlaps A1 top-corner 45-deg trap ({ca['slantCorner']['frontMostX']})")

    total_actual = (
        len(wa["standardPanels"])
        + len(ca["clouds"])
        + len(wa["cornerTraps"])
        + ca["slantCorner"]["count"]
        + len(wa["customPanels"])
        + ca["beamWrap"]["panelCount"]
    )
    if total_actual != wa["totalPanelsAllZones"]:
        errors.append(f"Total panel count ({total_actual}) != wallAcoustic.totalPanelsAllZones ({wa['totalPanelsAllZones']})")

    if not errors:
        print("[OK] Acoustic (46 panels), AC, and 3-track lighting zero-collision invariants verified")
    return spec


def check_index_drift(spec: dict, errors: list[str]) -> None:
    if not INDEX_HTML_PATH.exists():
        errors.append("Missing index.html")
        return

    html_text = INDEX_HTML_PATH.read_text(encoding="utf-8")
    if "from './room-config.js'" in html_text or 'from "./room-config.js"' in html_text:
        print("[OK] index.html drift check: imports single-source-of-truth ./room-config.js directly")
        return

    room_consts = parse_index_room_constants(html_text)
    st = spec["studio"]
    ac = spec["ac"]
    wa = spec["wallAcoustic"]

    expected_map = {
        "L": st["L"],
        "W": st["W"],
        "H": st["H"],
        "WALL_THICK": st["wallThickness"],
        "A2_BEAM_PROTRUSION": st["beamA2"]["width"],
        "A2_BEAM_DEPTH": st["beamA2"]["depth"],
        "DOOR_W": st["a2"]["doorW"],
        "DOOR_H": st["a2"]["doorH"],
        "DOOR_Y_START": st["a2"]["doorStartY"],
        "A2_TRANSOM_W": st["a2"]["transomW"],
        "A2_TRANSOM_H": st["a2"]["transomH"],
        "WIN_W": st["a2"]["winW"],
        "WIN_H": st["a2"]["winH"],
        "WIN_Y_START": st["a2"]["winStartY"],
        "WIN_Z_TOP": st["a2"]["winZTop"],
        "A1_DOOR_W": st["a1"]["doorW"],
        "A1_DOOR_Y_START": st["a1"]["doorStartY"],
        "A1_DOOR_EXPOSED_H": st["a1"]["doorExposedH"],
        "A1_DOOR_BOARD_H": st["a1"]["doorBoardH"],
        "A1_WIN_R_W": st["a1"]["winRightW"],
        "A1_WIN_L_W": st["a1"]["winLeftW"],
        "A1_WIN_H": st["a1"]["winH"],
        "A1_WIN_Z_BOTTOM": st["a1"]["winZBottom"],
        "A1_WIN_R_Y_START": st["a1"]["winRightStartY"],
        "A1_WIN_L_Y_START": st["a1"]["winLeftStartY"],
        "BEAM_CLEAR_FROM_A1": st["beamA1"]["gapToA1"],
        "BEAM_WIDTH": st["beamA1"]["width"],
        "BEAM_X_FROM_A1": st["beamA1"]["xFromA1Center"],
        "AC_W": ac["width"],
        "AC_H": ac["height"],
        "AC_D": ac["depth"],
        "AC_TOP_GAP": ac["topGap"],
        "AC_CENTER_Y": ac["centerY"],
        "AC_Z_TOP": ac["zTop"],
        "AC_Z_BOT": ac["zBottom"],
        "A1_WIN_AC_TOP_Z": wa["a1PanelTopAlignedZ"],
    }

    mismatches = []
    for key, expected in expected_map.items():
        if key not in room_consts:
            mismatches.append(f"Missing ROOM.{key} in index.html")
        elif abs(room_consts[key] - expected) > 1e-6:
            mismatches.append(f"ROOM.{key} drift: index.html={room_consts[key]} vs spec={expected}")

    if mismatches:
        errors.extend(mismatches)
    else:
        print(f"[OK] index.html drift check: all {len(expected_map)} ROOM constants match studio-spec.json")


def run_git(args: list[str]) -> list[str]:
    proc = subprocess.run(
        ["git", *args],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    )
    return [line for line in proc.stdout.splitlines() if line.strip()]


def check_relative_links(errors: list[str], warnings: list[str]) -> None:
    tracked = run_git(["ls-files"])
    targets_to_scan = [ROOT / p for p in tracked if p.endswith((".md", ".html"))]

    md_link_re = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
    html_attr_re = re.compile(r"""(?:href|src)\s*=\s*["']([^"']+)["']""")
    checked = 0

    for file_path in targets_to_scan:
        text = file_path.read_text(encoding="utf-8", errors="ignore")
        rel_file = file_path.relative_to(ROOT)

        if file_path.suffix == ".md":
            # Strip fenced code blocks so example snippets are not treated as links
            cleaned = re.sub(r"```.*?```", "", text, flags=re.DOTALL)
            raw_links = md_link_re.findall(cleaned)
        else:
            raw_links = html_attr_re.findall(text)

        for raw in raw_links:
            target = raw.strip().split()[0]
            if (
                not target
                or target.startswith(("#", "http://", "https://", "mailto:", "data:", "javascript:", "file://"))
                or "${" in target
                or target.startswith("three")
            ):
                continue
            target_no_hash = target.split("#", 1)[0].split("?", 1)[0]
            if not target_no_hash:
                continue
            checked += 1
            resolved = (file_path.parent / target_no_hash).resolve()
            if not resolved.exists():
                errors.append(f"Broken relative link in {rel_file}: `{target}`")

    print(f"[OK] Relative link scan completed ({checked} links checked across {len(targets_to_scan)} tracked files)")


def check_gitignore_hygiene(errors: list[str], warnings: list[str]) -> None:
    if not GITIGNORE_PATH.exists():
        errors.append("Missing .gitignore")
        return

    ignore_lines = {
        line.strip()
        for line in GITIGNORE_PATH.read_text(encoding="utf-8").splitlines()
        if line.strip() and not line.strip().startswith("#")
    }
    missing_rules = sorted(REQUIRED_GITIGNORE_ENTRIES - ignore_lines)
    if missing_rules:
        errors.append(f"Missing required .gitignore entries: {', '.join(missing_rules)}")

    tracked = set(run_git(["ls-files"]))
    staged = set(run_git(["diff", "--cached", "--name-only"]))
    bad_tracked = sorted((tracked | staged) & FORBIDDEN_TRACKED_FILES)
    if bad_tracked:
        errors.append(f"Forbidden local-only files are tracked or staged: {', '.join(bad_tracked)}")

    archive_tracked = sorted(p for p in (tracked | staged) if p.startswith("_archive/"))
    if archive_tracked:
        errors.append(f"Archived files must not be tracked or staged: {', '.join(archive_tracked)}")

    untracked = run_git(["ls-files", "--others", "--exclude-standard"])
    if untracked:
        warnings.append(f"Untracked non-ignored files present: {', '.join(untracked)}")

    if not missing_rules and not bad_tracked and not archive_tracked:
        print("[OK] .gitignore hygiene check passed")


def is_port_open(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(0.4)
        return sock.connect_ex(("127.0.0.1", port)) == 0


def serve_local() -> int:
    url = f"http://localhost:{PREVIEW_PORT}/index.html"
    if is_port_open(PREVIEW_PORT):
        print(f"[OK] Local preview server already listening on port {PREVIEW_PORT}: {url}")
        return 0
    print(f"[INFO] Starting local preview server on port {PREVIEW_PORT}: {url}")
    os.chdir(ROOT)
    return subprocess.call([sys.executable, "-m", "http.server", str(PREVIEW_PORT)])


def main() -> int:
    parser = argparse.ArgumentParser(description="Drum Studio verification and local preview utility")
    parser.add_argument("--sync-config", action="store_true", help="Regenerate room-config.js from studio-spec.json")
    parser.add_argument("--serve", action="store_true", help="Reuse or start local preview server on port 8080")
    args = parser.parse_args()

    if args.sync_config:
        return sync_config()
    if args.serve:
        return serve_local()

    errors: list[str] = []
    warnings: list[str] = []

    spec = check_spec_and_parity(errors, warnings)
    if spec is not None:
        check_index_drift(spec, errors)
    check_relative_links(errors, warnings)
    check_gitignore_hygiene(errors, warnings)

    if is_port_open(PREVIEW_PORT):
        print(f"[INFO] Local preview server active on http://localhost:{PREVIEW_PORT}/index.html")
    else:
        print(f"[INFO] Port {PREVIEW_PORT} is idle (run `python3 scripts/verify.py --serve` to start preview)")

    for w in warnings:
        print(f"[WARN] {w}")
    for e in errors:
        print(f"[FAIL] {e}")

    if errors:
        print(f"\nVerification FAILED with {len(errors)} error(s).")
        return 1

    print("\nVerification PASSED.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
