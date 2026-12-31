# Portfolio Delivery Checklist

**Project:** Data Visualization Portfolio — 7 Dashboards (4 Power BI + 3 Tableau)  
**Portfolio Root:** `F:\Courses\Data Analysis\Portfolio Projects\Data Visualization Portfolio\`  
**Completion Date:** 2026-12-31

---

## 1. Core Native Project Deliverables
- [x] `Power BI\01_CRM_Sales_Performance.pbix` — Glassmorphism dark cockpit + live Three.js WebGL 3D Globe (`.pbiviz`)
- [x] `Power BI\02_Hollywood_Film_Performance.pbix` — Cinematic editorial dark material cards
- [x] `Power BI\03_Mobile_OS_Usage.pbix` — Neumorphism soft UI + transparent Date Status audit slicer
- [x] `Power BI\04_US_Cats_vs_Dogs.pbix` — Warm Claymorphism + live Three.js WebGL 3D Globe (`.pbiviz`) with direct clickable 3D pillar cross-filtering
- [x] `Tableau\05_Earthquake_Explorer.twbx` — Liquid Glass dark Mapbox command view (native `.hyper` extract, never published publicly)
- [x] `Tableau\06_Global_TB_Burden.twbx` — **Light-themed** Scientific Material Design WHO atlas (native `.hyper` extract, Light Mapbox basemap)
- [x] `Tableau\07_1033_Archive_Distribution.twbx` — **Light-themed** Archival Blueprint logistics ledger (native `.hyper` extract, Light Mapbox basemap)

## 2. Custom Interactive 3D Visual & Refinements
- [x] Compiled custom **Three.js WebGL 3D Globe `.pbiviz`** (`Assets\pbiviz-3d-globe\dist\portfolio3DGlobeB84F2A19E7C3.1.0.0.0.pbiviz`) with `preserveDrawingBuffer: true`, drag-to-orbit, zoom, `ITooltipService`, and `ISelectionManager` clickable cross-filtering
- [x] Replaced static 3D PNG placeholders with live Three.js 3D Globes in Power BI (`#01 CRM`, `#04 US Cats vs Dogs`) and removed static PNG accents from Tableau (`#05`, `#07`)
- [x] Verified clickable cross-filtering maps across all 5 geographic dashboards (`#01`, `#04`, `#05`, `#06`, `#07`)
- [x] Verified light themes on `#06 Global TB Burden` and `#07 DLA 1033 Archive`

## 3. Data Accuracy & QA Verification
- [x] Every headline KPI reconciled against raw dataset baselines documented in `Documentation\Phase1_Data_Notes.md`
- [x] Zero fabricated dates (`#03 Mobile OS Usage` preserves raw `Date` and exposes `Date Status` filter)
- [x] Nulls preserved without zero-imputation (`#01` open pipeline, `#02` missing film fields, `#06` WHO nulls, `#07` blank cost row)
- [x] Population-weighted WHO TB rate aggregation (`#06`) and transparent net-transfer adjustment disclosure (`#07`)
- [x] Clean currency/unit formatting across all 7 dashboards (zero `$10.1KM`, `69Kk`, or raw floating-point labels)
- [x] Unslop UI discipline applied throughout (quiet chrome, clean contrast, sentence-case headers, zero clipped/overlapping labels)

## 4. Visual Captures & Showcase Video
- [x] 14 clean Full HD (`1920×1080`) Overview + Interactive Detail screenshots (`Screenshots\01_CRM_Overview.png` .. `07_1033_Detail.png`)
- [x] Portfolio overview contact sheet (`Screenshots\00_Portfolio_Contact_Sheet.png`)
- [x] Editable HyperFrames project (`Video\portfolio-showcase-project\`) passing `hyperframes check --json` (0 lint/runtime/layout/contrast/audio errors)
- [x] Rendered 105-second `1920×1080` MP4 showcase video with subtle ambient stereo soundtrack (`Video\Data_Visualization_Portfolio_Showcase_1080p.mp4`)

## 5. Documentation & Local Privacy
- [x] `Documentation\Phase1_Data_Notes.md`
- [x] `Documentation\README.md`
- [x] `Documentation\Delivery_Checklist.md`
- [x] All files saved strictly locally (zero accidental publication to Tableau Public cloud or Power BI Service)
