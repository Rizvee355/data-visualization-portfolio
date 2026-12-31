# Data Visualization Portfolio — 7 Dashboards (Power BI + Tableau)

A complete seven-dashboard business intelligence and data journalism portfolio built natively in **Power BI Desktop** (4 `.pbix` models) and **Tableau Public 2026.3** (3 `.twbx` workbooks with embedded `.hyper` extracts). Each dashboard pairs a distinct real-world dataset with a tailored visual language, reconciled KPIs, clickable geographic/category cross-filtering, and custom interactive **Three.js WebGL 3D Globe** visuals (`.pbiviz`) embedded natively inside Power BI.

![Portfolio Contact Sheet](../Screenshots/00_Portfolio_Contact_Sheet.png)

---

## Deliverables Overview

| # | Dashboard | Platform & File | Design System & Theme | Interactive Highlights |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **CRM Sales Performance** | [01_CRM_Sales_Performance.pbix](../Power%20BI/01_CRM_Sales_Performance.pbix) | Dark Glassmorphism Executive Cockpit (`#0F1722` / `#55D6F5`) | **Live Three.js WebGL 3D Globe** (15 global hubs + arcs), regional office tile slicer, cross-filtering across all charts |
| **02** | **Hollywood's Most Profitable Stories** | [02_Hollywood_Film_Performance.pbix](../Power%20BI/02_Hollywood_Film_Performance.pbix) | Cinematic Editorial / Material Cards (`#15171C` / `#D9B77E`) | Interactive genre & studio cross-highlighting, profitability vs audience score scatter, film catalog detail table |
| **03** | **Mobile OS Usage Shift** | [03_Mobile_OS_Usage.pbix](../Power%20BI/03_Mobile_OS_Usage.pbix) | Neumorphism / Soft UI (`#202A31` / `#72C9C0`) | Transparent `Date Status` tile filter (`Dated Periods 1–5` vs `Undated Periods 6–73`), multi-series trajectory & market-share matrix |
| **04** | **US Cats vs Dogs Atlas** | [04_US_Cats_vs_Dogs.pbix](../Power%20BI/04_US_Cats_vs_Dogs.pbix) | Warm Claymorphism (`#F3EBDD` / `#C9785B` / `#788B68`) | **Live Three.js WebGL 3D Globe** (49 contiguous US states + DC) with **direct clickable 3D pillar cross-filtering** (`ISelectionManager`) |
| **05** | **Global Earthquake Explorer** | [05_Earthquake_Explorer.twbx](../Tableau/05_Earthquake_Explorer.twbx) | Liquid Glass Dark Mapbox Command View (`#071D2B` / `#7EDCE5`) | Clickable global Mapbox seismic map + clickable magnitude tier cross-filtering across depth scatter and century timeline |
| **06** | **Global Tuberculosis Burden (WHO)** | [06_Global_TB_Burden.twbx](../Tableau/06_Global_TB_Burden.twbx) | **Light** Scientific Material Design (`#F5F7F6` / `#24564B` / `#C95D4E`) | Light Mapbox world choropleth, clickable WHO region bar & map cross-filtering, population-weighted rate calculations |
| **07** | **DLA 1033 Equipment Transfer Archive** | [07_1033_Archive_Distribution.twbx](../Tableau/07_1033_Archive_Distribution.twbx) | **Light** Archival Blueprint / Logistics Ledger (`#F4F2EC` / `#5A6542` / `#C46D2E`) | Light Mapbox US choropleth with clickable state zoom, top states/equipment ranking, monthly FY12–FY13 transfer timeline |

### Supporting Assets & Media
- **Custom Interactive 3D Globe Visual (`.pbiviz`):** [portfolio3DGlobeB84F2A19E7C3.1.0.0.0.pbiviz](../Assets/pbiviz-3d-globe/dist/portfolio3DGlobeB84F2A19E7C3.1.0.0.0.pbiviz) (full TypeScript + Three.js source in `Assets/pbiviz-3d-globe/`). Supports 100% offline WebGL rendering inside Power BI Desktop with drag-to-orbit, scroll-to-zoom, hover tooltips (`ITooltipService`), and live clickable cross-filtering (`ISelectionManager`), automatically adapting between a **Midnight Aerospace Global Globe** (`#01 CRM`) and a **Warm Claymorphism US Focus Globe** (`#04 US Cats vs Dogs`).
- **Showcase Video (105s, 1920×1080 @ 30fps, stereo ambient audio):** [Data_Visualization_Portfolio_Showcase_1080p.mp4](../Video/Data_Visualization_Portfolio_Showcase_1080p.mp4) (editable HyperFrames project in `Video/portfolio-showcase-project/`).
- **High-Resolution Captures:** 14 Full HD `1920×1080` Overview & Interactive Detail screenshots + Contact Sheet in `Screenshots/`.
- **Data Audit & Verification:** [Phase1_Data_Notes.md](Phase1_Data_Notes.md) and [Delivery_Checklist.md](Delivery_Checklist.md).

---

## Dashboard-by-Dashboard Documentation

### 01. CRM Sales Performance (Power BI)
- **Purpose:** Executive revenue cockpit separating realized closed-won sales from open pipeline volume across global accounts, products, sales agents, and industry sectors.
- **Source Dataset:** `CRM+Sales+Opportunities` (`sales_pipeline.csv` 8,800 rows, `accounts.csv` 85 rows, `products.csv` 7 rows, `sales_teams.csv` 35 rows; Oct 2016 – Dec 2017).
- **Design Style & Palette:** Dark Glassmorphism (`#0F1722` canvas, `#182334` translucent cards, `#55D6F5` cyan accent, `#1DD1A1` emerald positive cue).
- **Transformations & Data Caveats:**
  - Normalized `GTXPro` → `GTX Pro` across 1,480 pipeline rows so the `1:*` join to `products.csv` resolves cleanly.
  - Corrected `"technolgy"` → `"Technology"` across 12 rows in `accounts.csv`.
  - Preserved `2,089` null `close_date` / `close_value` records on open pipeline stages (`Engaging`: 1,589; `Prospecting`: 500) rather than imputing zero.
- **Verified KPIs:** Closed Won Revenue **$10,005,534** (`$10M`) · Closed Win Rate **63.2%** (`4,238 / 6,711`) · Won Deals **4,238** · Open Pipeline Deals **2,089**.
- **Key Insights:**
  1. `GTX Pro` leads revenue at **$3.51M** (35.1% of total closed-won revenue), followed by `GTX Plus Pro` ($2.63M) and `MG Advanced` ($2.22M).
  2. Top sales agent `Darcel Schlecht` generated **$1.15M** in closed-won revenue — more than double the runner-up (`Vicki Laflamme`, $0.48M).
  3. Filtering to the `Central` regional office isolates **$3.35M** across **1,629** won deals (62.6% win rate) spanning 8 of the 15 global office hubs on the live 3D Globe.
- **Screenshots:** [Overview](../Screenshots/01_CRM_Overview.png) · [Interactive Detail (`Central`)](../Screenshots/01_CRM_Detail.png)

---

### 02. Hollywood's Most Profitable Stories (Power BI)
- **Purpose:** Curated editorial analysis of 74 commercial film releases (2007–2011), contrasting box-office scale against profitability multiples and audience reception.
- **Source Dataset:** `HollywoodsMostProfitableStories.csv` (74 films, 8 columns, release years 2007–2011).
- **Design Style & Palette:** Cinematic Editorial / Material Cards (`#15171C` velvet charcoal, `#1F222A` card surfaces, `#D9B77E` champagne gold, `#C46D5E` muted cinema crimson).
- **Transformations & Data Caveats:**
  - Scaled supplied `$M` gross values (`× 1,000,000`) in DAX so Power BI currency formatting renders cleanly (`$10bn` / `$5.35B`) without awkward `$10.1KM` suffixes.
  - Retained missing `Profitability` (3 films), `Audience score %` / `Rotten Tomatoes %` (1 film), and mapped blank `Lead Studio` (1 film: *No Reservations*) to `"Unspecified"`.
  - Small curated sample (`n = 74`); insights are scoped strictly to the supplied titles.
- **Verified KPIs:** Total Worldwide Gross **$10.09B** (`$10,090,046,440`) · Avg Profitability **4.74x** (71 non-null films) · Avg Audience Score **64.1%** · Curated Films **74**.
- **Key Insights:**
  1. `Comedy` accounts for **41 of 74 titles** and **$5.35B** (53.0%) of total worldwide gross across the dataset.
  2. Extreme low-budget profitability outlier *Fireproof* achieved a **66.93x** profitability multiple on **$33.47M** gross, heavily lifting the arithmetic mean above the median.
  3. High worldwide gross (*The Twilight Saga: New Moon* at **$709.82M**) does not require the highest profitability ratio, highlighting the divergence between blockbuster volume and ROI multiple.
- **Screenshots:** [Overview](../Screenshots/02_Hollywood_Overview.png) · [Interactive Detail (`Comedy`)](../Screenshots/02_Hollywood_Detail.png)

---

### 03. Mobile OS Usage Shift (Power BI)
- **Purpose:** Structural evolution of mobile operating system market share across 26 platforms and 73 sequential reporting periods, with explicit date-provenance auditing.
- **Source Dataset:** `mobile_os_usage.csv` (1,898 rows = 73 sequential 26-row blocks; explicit dates present only on rows 1–126 covering `2008-12-01` to `2009-04-01`).
- **Design Style & Palette:** Neumorphism / Soft UI (`#202A31` soft slate, `#28343D` elevated cards, `#72C9C0` seafoam teal, `#E0A96D` warm amber).
- **Transformations & Data Caveats:**
  - **Zero fabricated dates:** Kept raw `Date` unmodified, derived sequential `Period Index (1–73)` via integer division of row index by 26 (each block sums to `99.97%–100.02%`), and exposed a `Date Status` slicer (`Dated (Dec 2008–Apr 2009)` vs `Undated (Periods 6–73)`).
- **Verified KPIs:** Android Period 73 **59.0%** (`58.96%`) · iOS Period 73 **25.2%** (`25.15%`) · SymbianOS Shift (P1 → P73) **-40.4%** (`42.02% → 1.63%`) · Sequential Series **73 Blocks**.
- **Key Insights:**
  1. In Period 1 (`Dec 2008`), `SymbianOS` (42.0%) and `iOS` (32.6%) dominated while `Android` stood at 0.0%.
  2. By the final sequential block (Period 73), `Android` reached **59.0%** share while `SymbianOS` collapsed by **-40.4 percentage points** to **1.6%**.
  3. Filtering via the `Dated (Dec 2008–Apr 2009)` tile isolates the 5 explicitly dated periods where `iOS` climbed from 32.6% to 41.9% and `Android` emerged at 2.0%.
- **Screenshots:** [Overview](../Screenshots/03_MobileOS_Overview.png) · [Interactive Detail (`Dated Periods 1–5`)](../Screenshots/03_MobileOS_Detail.png)

---

### 04. US Cats vs Dogs Atlas (Power BI)
- **Purpose:** State-by-state comparison of US pet ownership rates versus total pet populations across 48 contiguous states and the District of Columbia.
- **Source Dataset:** `catsvdogs.xlsx`, sheet `States` (49 jurisdictions + 1 removed blank row; Alaska and Hawaii absent from source).
- **Design Style & Palette:** Warm Claymorphism (`#F3EBDD` cream clay, `#FCF9F2` tactile cards, `#C9785B` terracotta for Dog-Leading, `#788B68` sage for Cat-Leading, `#D4A359` ochre for Tied).
- **Transformations & Data Caveats:**
  - Verified mathematically that `Cat Owning Households` and `Cat Population` are in thousands (`1000s`) despite omitted header labels; scaled `(k)` columns (`× 1,000`) in DAX for crisp `69M / 73M / 118M` display.
  - Strictly separated household ownership percentages (`%`, never summed) from total population counts.
  - Replaced sign-in-gated Azure Maps with our offline **Three.js WebGL Interactive 3D Globe** `.pbiviz` supporting live hover tooltips and direct 3D state-pillar clickable cross-filtering.
- **Verified KPIs:** Pet-Owning Households Share **55.9%** (`65,787k / 117,791k`) · Total Dog Population **69.3M** (`69,294k`) · Total Cat Population **73.1M** (`73,147k`) · Total Households **117.8M** (`117,791k`).
- **Key Insights:**
  1. Despite dogs leading ownership percentage in **39 of 49 jurisdictions** (vs 9 Cat-Leading Northeast/Pacific NW states and 1 Tie in Delaware at 33.7%), total **US cat population (73.1M) exceeds dog population (69.3M)** due to higher mean cats per cat-owning household.
  2. Clicking California's terracotta pillar directly on the 3D Globe cross-filters the entire report live (`12.97M` households, `52.9%` pet ownership, `~7M` dogs, `~7M` cats).
  3. High-population states (`California`, `Texas`, `Florida`, `New York`) dominate absolute pet counts even when rural states (`Vermont`, `Wyoming`, `Idaho`, `Arkansas`) exhibit much higher household ownership percentages.
- **Screenshots:** [Overview](../Screenshots/04_CatsVsDogs_Overview.png) · [Interactive Detail (3D Globe Click: `California`)](../Screenshots/04_CatsVsDogs_Detail.png)

---

### 05. Global Earthquake Explorer (Tableau)
- **Purpose:** Century-scale geospatial and depth-magnitude analysis of significant global earthquakes (`M ≥ 6.0`).
- **Source Dataset:** `Mag6PlusEarthquakes_1900-2013.xlsx`, sheet `query` (8,313 unique seismic events, `1900-01-05` through `2014-03-17` — includes Q1 2014 despite filename).
- **Design Style & Palette:** Liquid Glass Dark Mapbox Command View (`#071D2B` abyssal navy, `#0F2D40` translucent panels, `#7EDCE5` bioluminescent cyan, `#F2994A` / `#EB5757` magnitude severity ramp).
- **Transformations & Data Caveats:**
  - Excluded blank spacer column `D`; normalized mixed-case `magType` labels (`UPPER(TRIM([magType]))`); preserved 9 events with blank `place` text as `"Unspecified Location"`.
  - Enabled clickable dashboard filter actions on both the global Mapbox scatter map and the Magnitude Tier breakdown.
- **Verified KPIs:** Total M6.0+ Events **8,313** · Peak Magnitude **9.6** (1960 Araucania, Chile) · Mean Depth **76.9 km** · Great Quakes (`M ≥ 8.0`) **86**.
- **Key Insights:**
  1. Seismic activity concentrates sharply along the Pacific Ring of Fire and Alpine–Himalayan tectonic belts, with **6,536** events (78.6%) falling in the `M 6.0–6.9 Strong` tier.
  2. The deepest earthquakes (`> 500 km`, max `720 km`) occur in subduction zones, while the rarest mega-earthquakes (`M ≥ 8.5`, peaking at `M 9.6`) are overwhelmingly shallow (`< 60 km`).
  3. Clicking `M 6.0–6.9 Strong` cross-filters the entire view cleanly (`6,536` events, `6.9` max magnitude, `74.7 km` mean depth, `0` Great Quakes).
- **Screenshots:** [Overview](../Screenshots/05_Earthquake_Overview.png) · [Interactive Detail (`M 6.0–6.9 Strong`)](../Screenshots/05_Earthquake_Detail.png)

---

### 06. Global Tuberculosis Burden (Tableau)
- **Purpose:** Clinical epidemiology atlas tracking global TB incidence, prevalence, mortality (HIV-negative vs HIV-positive), and case detection rates across 219 jurisdictions and 6 WHO regions (1990–2013).
- **Source Dataset:** `TB_Burden_Country.csv` (5,120 country-year rows across 47 WHO statistical estimate fields).
- **Design Style & Palette:** **Light** Scientific Material Design (`#F5F7F6` clinical alabaster, `#FFFFFF` elevated cards, `#102A27` deep ink, `#24564B` WHO slate-teal, `#C95D4E` clinical coral, Light Mapbox basemap).
- **Transformations & Data Caveats:**
  - All figures explicitly labeled as **WHO statistical model estimates** (never raw clinical counts); missing HIV-TB and case detection rows retained as null.
  - Incidence per 100k calculated via proper **population-weighted aggregation** (`SUM(Incident Cases) / SUM(Population) * 100,000`), never summing country-level rates.
- **Verified KPIs (2013):** Est. Incident Cases **8.96M** (`8,963,725`) · Est. TB Prevalence **11.40M** (`11,403,547`) · Est. Deaths excl. HIV **1.07M** (`1,072,931`) · Est. HIV+ TB Deaths **362K** (`361,776`).
- **Key Insights:**
  1. Five high-burden nations — **India (2.10M)**, **China (0.98M)**, **Nigeria (0.59M)**, **Pakistan (0.50M)**, and **Indonesia (0.46M)** — account for **51.7%** of global 2013 estimated TB incidence.
  2. Case detection varies sharply by WHO region, from **84.6%** in Europe (`EUR`) and **82.0%** in the Western Pacific (`WPR`) down to **59.7%** in Africa (`AFR`).
  3. Clicking `EUR` dynamically zooms the light world choropleth onto Europe/Eurasia and recalculates regional 2013 totals (`0.36M` incident cases, `0.46M` prevalence, `0.04M` HIV-negative deaths, `4K` HIV+ deaths).
- **Screenshots:** [Overview](../Screenshots/06_TB_Overview.png) · [Interactive Detail (`EUR` Region Zoom)](../Screenshots/06_TB_Detail.png)

---

### 07. DLA 1033 Equipment Transfer Archive (Tableau)
- **Purpose:** Neutral archival logistics ledger summarizing Defense Logistics Agency (DLA) 1033 Program state-level equipment transfers across Federal FY 2012–FY 2013.
- **Source Dataset:** `program1033archiveappendedtocurrent.xlsx` (`1033ArchiveAppendedtoCurrent` sheet: 105,869 rows across 54 state/territory codes and 17,419 unique NIIN item names; Oct 2011 – Sep 2013).
- **Design Style & Palette:** **Light** Archival Blueprint / Logistics Ledger (`#F4F2EC` archival parchment, `#FCFBF8` ledger cards, `#202522` charcoal ink, `#5A6542` archival olive, `#C46D2E` rust amber, Light Mapbox basemap).
- **Transformations & Data Caveats:**
  - Preserved and disclosed **6 negative adjustment/return rows** (reported as **Net Units** and **Net Value**) plus **1 blank cost row** (`LUBRICATING GUN HAN` in TX).
  - Strictly neutral state-level framing (source file contains state codes only, without local agency identifiers or operational usage outcomes).
- **Verified KPIs:** Transfer Records **105,869** · Net Units **1.95M** (`1,948,886`) · Net Acquisition Value **$902.1M** (`$902,061,676`) · Jurisdictions **54**.
- **Key Insights:**
  1. **Alabama (`AL`)** leads all jurisdictions at **$105.6M** across **11,276** transfers (`0.15M` units), ahead of **Texas ($68.1M)**, **California ($65.2M)**, **Georgia ($61.4M)**, and **Michigan ($57.4M)**.
  2. High-value vehicle categories dominate dollar value: `TRUCK,UTILITY` (**$92.4M**), `MINE RESISTANT VEHICLE` (**$65.0M**), `TRUCK TRACTOR` (**$40.0M**), `TRUCK,CARGO` (**$32.4M**), and `TRUCK,DUMP` (**$23.1M**).
  3. Clicking `AL` on the light US state choropleth zooms the map directly onto Alabama and isolates its transfer composition and monthly cadence cleanly.
- **Screenshots:** [Overview](../Screenshots/07_1033_Overview.png) · [Interactive Detail (`Alabama` State Zoom)](../Screenshots/07_1033_Detail.png)
