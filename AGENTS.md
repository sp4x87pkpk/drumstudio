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

## 6. Current Status & Next Actions (2026-12-14)
- **Confirmed Baseline (`0451aec`)**: SAMPO `AM-NF50DC` AC positioned on A1 (`15 cm` below ceiling, centered `y = 1.34–2.26 m`); A1 door panels aligned to Option B (`88.5 × 117.5 cm × 2`, top at `z = 2.35 m`); 15 regular `60 × 120 × 5 cm` panels (A1 left wall regular panel removed to preserve bare wall + corner trap); ceiling `N206-6` and walls `#4092` synced.
- **In Progress**: `acoustic-fabrication.html` (untracked local draft for acoustic panel fabrication specs).
- **Next Actions**:
  1. Extract shared room/panel dimensions into a single source-of-truth config module (following `../drumstudio-construction/construction-data.js` pattern) to stop duplicating specs across files.
  2. Finalize the acoustic panel fabrication spec page (`acoustic-fabrication.html`) and procurement dimensions, then cross-check with `../drumstudio-construction/`.
  3. Add a lightweight pre-push verification script (check relative links, gitignore compliance, and local server on port `8080`).
