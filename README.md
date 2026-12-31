# Data Visualization Portfolio — Power BI & Tableau

**By Rizvee** · 7 End-to-End Interactive Dashboards · Custom Three.js WebGL 3D Globe Visual (`.pbiviz`) · 100% QA-Reconciled Data

## Live Portfolio & Video Showcase

**[Explore the Interactive Dashboard Showcase](https://spore-heat-78185415.figma.site/)**

## Portfolio Video Showcase

### 1. Data Analyst Portfolio

[![Data Analyst Portfolio](Screenshots/00_Portfolio_Contact_Sheet.png)](videos/Data_Analyst_Portfolio_Promo_16x9_1080p.mp4)

### 2. Small Business BI Showcase

[![Small Business BI Showcase](Screenshots/Thumb2.png)](videos/Small_Business_BI_Showcase_91s_1080p.mp4)

---

## Executive Summary

This repository contains seven production-ready business intelligence and data journalism dashboards built natively in **Power BI Desktop** (`4 .pbix` models) and **Tableau Public 2026.3** (`3 .twbx` packaged workbooks with embedded `.hyper` extracts). Every project addresses a distinct analytical domain, pairs a tailored visual design system with strict data-accuracy controls (zero fabricated dates, preserved nulls, population-weighted epidemiology rates, and transparent net-adjustment disclosures), and demonstrates end-to-end BI engineering — including a **custom-compiled offline Three.js WebGL 3D Globe `.pbiviz`** with live clickable cross-filtering (`ISelectionManager`) and tooltips (`ITooltipService`).

### Core Technical Highlights
- **Power BI Desktop (`4 .pbix`):** Star-schema modeling, DAX KPI measures, Power Query entity normalization (`GTXPro` → `GTX Pro`, `technolgy` → `Technology`), transparent sequential-period provenance auditing, custom JSON design themes, and embedded interactive **Three.js 3D Globes**.
- **Tableau Desktop / Public (`3 .twbx`):** Native `.hyper` extracts, interactive Mapbox geospatial cross-filtering (dark & light cartography), population-weighted clinical calculations, and clean multi-sheet dashboard actions.
- **Custom Visual Engineering:** Full TypeScript + Three.js Power BI custom visual source & compiled `.pbiviz` package in [`Assets/pbiviz-3d-globe/`](Assets/pbiviz-3d-globe/).

---

## Dashboard Index

| # | Dashboard | Platform & File | Design Theme | Key Verified KPIs |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **CRM Sales Performance** | [01_CRM_Sales_Performance.pbix](Power%20BI/01_CRM_Sales_Performance.pbix) | Dark Glassmorphism + **Live 3D Globe** | `$10.01M` Closed Won · `63.2%` Win Rate · `4,238` Won · `2,089` Open |
| **02** | **Hollywood's Most Profitable Stories** | [02_Hollywood_Film_Performance.pbix](Power%20BI/02_Hollywood_Film_Performance.pbix) | Cinematic Editorial / Material Cards | `$10.09B` Worldwide Gross · `4.74x` Avg ROI · `64.1%` Audience · `74` Films |
| **03** | **Mobile OS Usage Shift** | [03_Mobile_OS_Usage.pbix](Power%20BI/03_Mobile_OS_Usage.pbix) | Neumorphism / Soft UI | `59.0%` Android P73 · `25.2%` iOS P73 · `-40.4%` Symbian · `73` Blocks |
| **04** | **US Cats vs Dogs Atlas** | [04_US_Cats_vs_Dogs.pbix](Power%20BI/04_US_Cats_vs_Dogs.pbix) | Warm Claymorphism + **Live 3D Globe** | `55.9%` Pet Share · `69.3M` Dogs · `73.1M` Cats · `49` US Jurisdictions |
| **05** | **Global Earthquake Explorer** | [05_Earthquake_Explorer.twbx](Tableau/05_Earthquake_Explorer.twbx) | Liquid Glass Dark Mapbox Command | `8,313` M6.0+ Events (`1900–2014 Q1`) · `9.6` Peak · `76.9 km` Mean Depth |
| **06** | **Global Tuberculosis Burden (WHO)** | [06_Global_TB_Burden.twbx](Tableau/06_Global_TB_Burden.twbx) | Light Scientific Material Design | `8.96M` Incidence · `11.40M` Prevalence · `1.07M` HIV-Neg · `362K` HIV+ |
| **07** | **DLA 1033 Equipment Transfer Archive** | [07_1033_Archive_Distribution.twbx](Tableau/07_1033_Archive_Distribution.twbx) | Light Archival Blueprint Ledger | `105,869` Transfers · `1.95M` Net Units · `$902.1M` Net Value · `54` States |

---

## Project Walkthroughs

### 01. CRM Sales Performance (Power BI + Live Three.js 3D Globe)
![01 CRM Overview](Screenshots/01_CRM_Overview.png)
- **Data Cleaning & Modeling:** Reconciled `1,480` pipeline rows (`GTXPro` → `GTX Pro`) and `12` account sector typos (`technolgy` → `Technology`) in Power Query; strictly preserved `2,089` null `close_date`/`close_value` records on open pipeline stages rather than imputing zero.
- **Interactive 3D Visual:** Custom Three.js WebGL globe plotting `15` global office hubs with 3D arcs; clicking the `Central` office slicer dynamically isolates `$3.35M` across `1,629` won deals and `8` hubs ([Interactive Detail](Screenshots/01_CRM_Detail.png)).
- **Key Findings:** `GTX Pro` drives `35.1%` (`$3.51M`) of closed-won revenue; top rep `Darcel Schlecht` leads at `$1.15M` (more than 2× the runner-up).

---

### 02. Hollywood's Most Profitable Stories (Power BI)
![02 Hollywood Overview](Screenshots/02_Hollywood_Overview.png)
- **Data Cleaning & Modeling:** Scaled supplied `$M` gross figures in DAX for clean `$10bn` / `$5.35B` formatting; retained missing `Profitability` (`3` titles) and score nulls (`1` title) without zero-imputation; mapped blank `Lead Studio` (*No Reservations*) to `"Unspecified"`.
- **Key Findings:** `Comedy` accounts for `41` of `74` curated releases and `$5.35B` (`53.0%`) of worldwide gross ([Interactive Detail](Screenshots/02_Hollywood_Detail.png)); low-budget outlier *Fireproof* (`66.93x` ROI) separates box-office scale from profitability multiple.

---

### 03. Mobile OS Usage Shift (Power BI)
![03 Mobile OS Overview](Screenshots/03_MobileOS_Overview.png)
- **Data Provenance Audit:** Only the first `126` rows (`2008-12-01` to `2009-04-01`) carry source dates; the remaining `1,772` rows are undated yet sum cleanly to `99.97%–100.02%` per 26-OS block. Preserved raw dates untouched, derived transparent `Period Index (1–73)`, and exposed a `Date Status` slicer ([Dated Periods 1–5 Detail](Screenshots/03_MobileOS_Detail.png)).
- **Key Findings:** `Android` climbed from `0.0%` (P1) to `59.0%` (P73) while `SymbianOS` fell `-40.4` percentage points (`42.0%` → `1.6%`).

---

### 04. US Cats vs Dogs Atlas (Power BI + Clickable 3D Globe)
![04 US Cats vs Dogs Overview](Screenshots/04_CatsVsDogs_Overview.png)
- **Interactive 3D Cross-Filtering:** Custom Three.js Warm Claymorphism 3D Globe renders all `49` contiguous US jurisdictions (`AK` & `HI` absent from source) with direct clickable 3D state pillars wired to Power BI's `ISelectionManager` — verified live by clicking California ([California 3D Cross-Filter Detail](Screenshots/04_CatsVsDogs_Detail.png)).
- **Key Findings:** Although dogs lead household ownership `%` in `39` of `49` jurisdictions (vs `9` Cat-Leading states and `1` Tie in Delaware), total **US cat population (`73.1M`) exceeds dog population (`69.3M`)** due to higher mean cats per cat-owning household.

---

### 05. Global Earthquake Explorer (Tableau)
![05 Earthquake Overview](Screenshots/05_Earthquake_Overview.png)
- **Data Engineering:** Covers `8,313` unique USGS `M ≥ 6.0` events (`1900-01-05` through `2014-03-17`, extending into Q1 2014); normalized mixed-case `magType` strings and retained `9` blank `place` rows as `"Unspecified Location"`.
- **Key Findings:** `6,536` events (`78.6%`) fall in the `M 6.0–6.9 Strong` tier ([Tier Cross-Filter Detail](Screenshots/05_Earthquake_Detail.png)); mega-quakes (`M ≥ 8.5`, peaking at `9.6` in 1960 Chile) cluster at shallow depths (`< 60 km`), while deepest quakes reach `720 km` along subduction trenches.

---

### 06. Global Tuberculosis Burden — WHO Estimates (Tableau)
![06 TB Burden Overview](Screenshots/06_TB_Overview.png)
- **Epidemiology Methodology:** Explicitly labels all metrics as WHO model estimates, retains missing HIV-TB fields as null, and computes regional incidence per 100k via **population-weighted aggregation** (`SUM(Cases) / SUM(Pop) * 100,000`).
- **Key Findings:** Five countries (`India`, `China`, `Nigeria`, `Pakistan`, `Indonesia`) account for `51.7%` of 2013 estimated incidence (`8.96M`); regional case detection spans `84.6%` (`EUR`) down to `59.7%` (`AFR`) ([Europe Region Map Zoom](Screenshots/06_TB_Detail.png)).

---

### 07. DLA 1033 Equipment Transfer Archive (Tableau)
![07 DLA 1033 Overview](Screenshots/07_1033_Overview.png)
- **Audit Transparency:** Neutral FY 2012–FY 2013 state-level logistics ledger (`105,869` records across `54` jurisdictions and `17,419` NIIN items) preserving and disclosing `6` negative adjustment/return rows (reported as Net Units & Net Value) and `1` blank cost row.
- **Key Findings:** `Alabama` leads net transfer value at `$105.6M` across `11,276` records ([Alabama State Zoom](Screenshots/07_1033_Detail.png)), ahead of `Texas` (`$68.1M`) and `California` (`$65.2M`); utility & mine-resistant vehicles lead equipment categories by value.

---

## Repository Structure

```text
├── Power BI/                    # 4 native .pbix dashboards (open directly in Power BI Desktop)
├── Tableau/                     # 3 native .twbx packaged workbooks with embedded .hyper extracts
├── Assets/
│   ├── pbiviz-3d-globe/         # Custom Three.js WebGL Power BI visual source + compiled .pbiviz
│   ├── theme_*.json             # Custom Power BI JSON design themes
│   └── bg_*.png                 # Custom 1920x1080 dashboard canvas backdrops
├── Screenshots/                 # 14 Full HD (1920x1080) Overview & Detail captures + Contact Sheet
├── Documentation/               # Phase 1 raw-data audit notes & final QA delivery checklist
└── LICENSE                      # MIT License
```

For full raw-data baseline reconciliations and caveats, see [`Documentation/Phase1_Data_Notes.md`](Documentation/Phase1_Data_Notes.md) and [`Documentation/Delivery_Checklist.md`](Documentation/Delivery_Checklist.md).
