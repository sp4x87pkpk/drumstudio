# drumstudio — Acoustic & Lighting 3D Design Proposal

## 1. Role, Scope & Sibling Boundaries
- **Scope**: Interactive 3D/2D spatial design planner for the `5.90 m × 3.60 m × 2.90 m` (`6.42 ping` / `61.60 m³`) multifunctional drum studio (`V1` teaching/recording, `V2` 5-piece rehearsal). Owns acoustic & lighting theory synthesis, interior palette studies, calibrated drum kit catalog, and fabric swatch library.
- **Public Repo**: `sp4x87pkpk/drumstudio` (`main` branch, GitHub Pages).
- **Sibling Boundary (`../drumstudio-construction/`)**: Owns ALL contractor-facing 3D/2D construction blueprints, site point adjustments, and trade sheets (`01–06`). Do **not** maintain contractor execution pages here. When syncing specs to `drumstudio-construction`, provide objective dimensions, coordinates, and clearances only — never instruct professional contractors on *how* to perform their craft.

## 2. Hard Constraints (Non-Negotiable)
- **Acoustic Ground Truth**: `acoustic-and-lighting-research-synthesis-report.md` is read-only theoretical ground truth. Never fabricate acoustic claims or exaggerate low-frequency absorption beyond the report.
- **Bare Wall Reflection Rule**: Always preserve the required bare cement wall reflection ratio per the acoustic report. Never cover an entire wall with panels without verifying against the report first.
- **Lighting & AC Clearances**: Maintain EN 12464-1 track-lighting clearances with zero fixture/panel overlap. Main longitudinal tracks stop before the beam (`x <= 4.50 m`, `y = 0.85 / 2.75 m`); A1 recess short track sits at `x = 5.20 m` with spots at `y = 1.10 / 2.50 m` avoiding the SAMPO AC unit (`y = 1.34–2.26 m`).
- **UI & Annotation Style**: Light minimalist architectural aesthetic. **No emoji and no exclamation marks** in UI text or 3D/2D labels — use objective names, dimensions, and coordinates only.
- **Human Communication**: All user-facing replies, UI labels, and summaries must be in **Traditional Chinese (繁體中文)**.

## 3. Agent Workflow & Execution Discipline
Follow these rules to avoid context rot, rework, and wasted tool calls:
1. **One Decision / Deliverable per Session**: Keep each conversation scoped to one concrete phase. Once finalized, persist the confirmed spec into the canonical project file and start a **fresh session** for the next phase instead of stretching one thread across unrelated topics.
2. **Converge Before 3D Modeling (High-Entropy Tasks)**: For subjective or high-entropy tasks (interior style, color palettes, furniture vibe), align direction first via concise Q&A, real reference photos/videos, or lightweight 2D swatches. Do **not** build large 3D HTML prototypes until the user confirms the direction.
3. **Subagent Discipline**:
   - Do **not** spawn research subagents or swarms during open-ended exploration or unconverged design discussions; keep discovery and synthesis in the main thread.
   - Use subagents only **after** a spec is locked, to split off genuinely independent, parallelizable implementation threads (e.g., generating separate trade sheets or independent asset catalogs).
4. **Avoid Growing the `index.html` Monolith**: `index.html` is already ~4,000 lines. Do not append new experimental views into `index.html`. Prefer extracting shared room geometry and confirmed dimensions into a single source-of-truth data module (e.g., `room-config.js` / `studio-spec.json`) rather than duplicating numbers across multiple Markdown and HTML files. Archive or delete discarded experimental HTML files promptly.

## 4. Local Preview, Verification & Git Discipline
- **Fixed Local Port**: Preview locally on port `8080` (`python3 -m http.server 8080`, reuse if already running; do not spin up random ports per check).
- **Batch Browser Verification**: Do **not** invoke the browser subagent after every minor CSS, color, or copy edit. Run browser visual verification only at milestone completion (new page, major 3D geometry change, or pre-push audit).
- **Explicit Push Gate**: Always verify locally first. Never run `git push` without explicit user approval.
- **Gitignore Hygiene**: Keep local-only prototypes and raw reference photos untracked (never commit `harlem-living-room.html`, `beam-acoustic-detail.html`, `ikea-outdoor-layouts.html`, or local `.jpg`/`.HEIC` files unless explicitly requested).

## 5. Key Files
- `index.html` — Main 3D/2D interactive planner (6 tabs: `shell`, `palette`, `acoustic`, `v0`, `v1`, `v2`).
- `PROJECT_HANDOFF.md` — Confirmed room measurements, AC clearance, panel layout, and paint codes (ceiling Morandi blue `N206-6` `#7896A3`, wall `#4092` `#F3EEE1`).
- `acoustic-lighting-master-plan.md` — Master specification document.
- `acoustic-and-lighting-research-synthesis-report.md` — Read-only acoustic/EN 12464-1 theory reference.
- `materials/fabrics/` & `equipment/drumkit/` — Calibrated fabric swatch library and real drum kit catalog.

## 6. Current Status & Next Actions (2026-12-15)
- **Confirmed Baseline (`0451aec`, unpushed)** + **Stage 1 Locked (2026-12-15, recorded in `PROJECT_HANDOFF.md` §7)**:
  - **Architectural Shell**: Ceiling/beams Morandi Blue `N206-6` (`#7896A3`), walls Lily White `#4092` (`#F3EEE1`), SAMPO `AM-NF50DC` AC on A1 (`15 cm` below ceiling, `y = 1.34–2.26 m`).
  - **DIY Floor (Locked)**: `508 原木茶白` (`1222 × 185 × 5 mm` SPC click plank, sampled `#CEC0A2` / fine straight grain `#BFAE8F`, recommended `101–104 pcs` for `21.24 m²` laid along `5.90 m`).
  - **Corner Bass Traps (Locked)**: DIY `60 × 120 × 10 cm` (60K rockwool, breathable dust cloth only) straddled at `45°` (`2` stacked at `A1-B1` and `A2-B1`, plus `2` `60 × 118 × 10 cm` top-corner traps at A1 flanking AC).
  - **A1/A2 Sealed-Opening Panels (Zone D, Locked Classic Palette)**: Tate 1960 Giorgio Morandi *Still Life* (`Ref. T13636`) 3-tone recipe (`D0 #CFCFD0`, `D1 #AC7C66`, `D2 #6B6567`) mapped to Taiwan plain-weave linen/cotton-linen (no manual per-zone color picker).
  - **A1/A2 Geometry Shortlist (Approach A Bare Cement Wall Compliance)**: `morandi` (Geometry 1: A1 `9` pcs `67.9%` / A2 `9` pcs `42.9%`) and `modulor` (Geometry 4: A1 `9` pcs `68.0%` / A2 `8` pcs `44.4%`).
  - **Unassigned Removable Panels (Deferred to Stage 2)**: Zones A (B1/B2 regular `8` pcs), B (ceiling clouds `6` pcs), C (`45°` corner traps `6` pcs), E (central beam wraps `9` pcs) — intentionally kept neutral grey in Stage 1 (`morandi-masters-studio.html`).
- **In Progress**: `acoustic-fabrication.html` (untracked draft for fabrication team; BOM to be locked after Stage 2 finalizes geometry 1 vs 4 and removable panel fabrics).
- **Next Actions (Stage 2 — Contemporary Reinterpretation)**:
  1. On top of the locked Stage 1 envelope (`#7896A3` ceiling + `#F3EEE1` walls + `508` `#CEC0A2` floor + Tate 1960 A1/A2), converge on contemporary reinterpretation ("當代轉譯") directions for the removable acoustic panels (Zones A/B/C/E), drum rug, and Taiwan IKEA furniture (converge via Q&A/references before building a new 3D workbench).
  2. Lock final geometry (Geometry 1 vs Geometry 4) + full-room fabric BOM into `acoustic-fabrication.html`, verify locally on port `8080`, and request explicit user approval before pushing to GitHub Pages.
  3. Extract shared room/panel dimensions into a single source-of-truth config module to avoid duplicating numbers across HTML/Markdown files.
