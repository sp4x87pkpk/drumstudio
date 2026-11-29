# drumstudio — Acoustic & Lighting 3D Design Proposal

## Role & Scope
- Interactive 3D/2D spatial design planner for the 5.90 m x 3.60 m x 2.90 m (6.42 ping / 61.60 m³) multifunctional drum studio (V1 teaching/recording, V2 5-piece rehearsal).
- Owns acoustic & lighting theory synthesis, interior palette studies (`Emmet's Place` / Vintage studio), real drum kit catalog, and fabric swatch library.
- Public GitHub Pages repo (`sp4x87pkpk/drumstudio`, `main` branch). Preview locally before requesting user approval to push.

## Sibling Boundaries
- **`../drumstudio-construction/`**: Owns ALL contractor-facing 3D/2D construction blueprints, site point adjustments, and trade specs (01–06). **Do not** maintain contractor execution sheets here; keep this repo focused on design proposals and visualization.

## Key Files & Constraints
- `index.html` — Main 3D/2D interactive planner (6 view tabs: shell, palette, acoustic, v0, v1, v2).
- `PROJECT_HANDOFF.md` — Detailed design history, specs, and color codes (e.g., ceiling Morandi blue `N206-6` `#7896A3`, wall `#4092` `#F3EEE1`).
- `acoustic-lighting-master-plan.md` — Master specification document.
- `acoustic-and-lighting-research-synthesis-report.md` — Read-only acoustic/EN 12464-1 theory reference. Do not exaggerate physical performance beyond this report.
- `materials/fabrics/` & `equipment/drumkit/` — Real fabric and calibrated drum kit catalogs.
- Gitignored local-only files (do not commit): `harlem-living-room.html`, `beam-acoustic-detail.html`, `ikea-outdoor-layouts.html`, and local reference `.jpg` files.
- UI & annotation style: Light minimalist architectural aesthetic; **no emoji or exclamation marks** in UI or 3D/2D labels. Objective names, dimensions, and coordinates only.

## How to Run / Verify
```bash
python3 -m http.server 8080
# Open http://localhost:8080/index.html
```

## Current Status & Next Actions (2026-11-29)
- **Status**: Calibrated 3D drum kit and ceiling Morandi blue `N206-6 (#7896A3)` synced and committed locally. Working tree clean.
- **Next Actions**:
  1. Finalize A1 top-corner 45-degree angled panel thickness (5 cm vs. 10 cm) and measured width tolerance (e.g., 118 cm x 3).
  2. Sync finalized alternative layout (beam 3-side wrap + A1 45-degree corner + `x = 5.20 m` track light) into `acoustic-lighting-master-plan.md`.
  3. Generate the acoustic panel procurement list (standard + custom exact sizes and cost estimate) and cross-check dimensions with `drumstudio-construction`.
