# Phase 1 — Data Inspection & Preparation Notes

**Prepared:** 2026-12-31  
**Source Folder:** `F:\Courses\Data Analysis\Mock Data`  
**Output Portfolio Root:** `F:\Courses\Data Analysis\Portfolio Projects\Data Visualization Portfolio`

---

## 1. CRM Sales Opportunities (Power BI)
- **Source Files:** `CRM+Sales+Opportunities\sales_pipeline.csv` (8,800 rows, 8 cols), `accounts.csv` (85 rows, 7 cols), `products.csv` (7 rows, 3 cols), `sales_teams.csv` (35 rows, 3 cols), `data_dictionary.csv` (21 rows, 3 cols).
- **Date Coverage:** `engage_date`: `2016-10-20` to `2017-12-27`; `close_date`: `2017-03-01` to `2017-12-31`.
- **Verified Baseline KPIs:**
  - Total Opportunities: **8,800** unique `opportunity_id`s (Won: **4,238**; Lost: **2,473**; Engaging: **1,589**; Prospecting: **500**).
  - Closed Won Revenue (`SUM(close_value)` where `deal_stage = "Won"`): **10,005,534** (note: `data_dictionary.csv` specifies `accounts.revenue` is in millions of USD and `sales_pipeline.close_value` is "Revenue from the deal" — integer units matching `products.sales_price` USD list prices; label as USD per data dictionary).
  - Closed Win Rate (`Won / (Won + Lost)`): **63.15%** (`4,238 / 6,711`).
- **Key Limitations & Cleaning Decisions:**
  1. **Missing Close Dates & Close Values (2,089 rows):** Occur 100% on open pipeline stages (`Engaging`: 1,589; `Prospecting`: 500). **Decision:** Retain as `null` — NEVER replace with `0`, and strictly separate Closed Won Revenue from Open Pipeline Count.
  2. **Missing Account (1,425 rows):** Occurs on open pipeline rows (`Engaging`: 1,088; `Prospecting`: 337); zero missing accounts on Won/Lost rows. Retain as null/Unassigned.
  3. **Product Label Mismatch (`GTXPro` vs `GTX Pro`):** 1,480 pipeline rows use `GTXPro` whereas `products.csv` uses `GTX Pro`. **Decision:** Normalize `GTXPro` → `GTX Pro` in Power Query so the 1:* relationship to `products` joins cleanly (yielding $3,510,578 Won revenue for `GTX Pro`).
  4. **Sector Typo (`technolgy`):** 12 accounts in `accounts.csv` spell `"technolgy"`. **Decision:** Correct `"technolgy"` → `"technology"` (and Title Case sector display labels) in Power Query and document the fix.

---

## 2. Hollywood's Most Profitable Stories (Power BI)
- **Source File:** `HollywoodsMostProfitableStories.csv` (74 rows, 8 columns).
- **Date Coverage:** Release years `2007`–`2011` (2007: 11; 2008: 19; 2009: 12; 2010: 19; 2011: 13).
- **Verified Baseline KPIs:**
  - Total Films: **74**
  - Total Worldwide Gross: **10,090.05** (source values are in USD millions, e.g. *The Twilight Saga: New Moon* = `709.82`).
  - Average Profitability (71 non-null films): **4.74** (ratio/multiple as supplied; extreme outlier *Fireproof* = `66.934` on `33.467` gross).
- **Key Limitations & Cleaning Decisions:**
  1. **Null Values (5 films affected):** Missing `Profitability` (3 films: *Jane Eyre*, *Our Family Wedding*, *When in Rome*); missing `Lead Studio` (1 film: *No Reservations* → label `"Unspecified"` in visuals); missing `Audience score %` and `Rotten Tomatoes %` (1 film: *Something Borrowed*). **Decision:** Keep nulls as null (do not impute zeros) so averages exclude missing entries.
  2. **Studio Naming Split:** `Fox` (6 films) and `20th Century Fox` (2 films) appear separately; preserve source labels or document clearly.
  3. **Small Sample Size (`n = 74`):** Scope labels strictly to the 74 supplied 2007–2011 titles; do not claim industry-wide causality.

---

## 3. Mobile OS Usage (Power BI)
- **Source File:** `mobile_os_usage.csv` (1,898 rows, 3 columns: `Date`, `Mobile Operating System`, `Percent of Usage`).
- **Structure & Date Coverage:**
  - Exactly **73 sequential monthly periods × 26 OS categories = 1,898 rows**.
  - **CRITICAL DATA QUALITY FINDING:** Only the first **126 rows** carry explicit `Date` strings (`2008-12-01` through `2009-04-01`, ending mid-block at `Win7` of April 2009). The remaining **1,772 rows** have blank `Date` values, yet every 26-row block sums cleanly to **99.97%–100.02%** (`~100%`), confirming a continuous 73-period monthly series (Dec 2008 through Dec 2014 if monthly cadence holds).
- **Verified Baseline KPIs:**
  - Period 1 (`2008-12-01`): SymbianOS **42.02%**, iOS **32.56%**, Unknown **16.00%**, Android **0.00%**.
  - Last explicitly dated month (`2009-04-01`): iOS **41.91%**, SymbianOS **34.25%**, Unknown **10.20%**, BlackBerry OS **6.39%**, Android **2.02%**.
  - Final sequential block (Period 73, undated in source): Android **58.96%**, iOS **25.15%**, Series 40 **5.18%**, Unknown **2.48%**, Windows Phone **2.29%**, SymbianOS **1.63%**.
- **Key Limitations & Cleaning Decisions:**
  - **Decision:** Preserve the raw `Date` column unaltered; derive a transparent `Period Index (1–73)` (using integer division of 0-based row index by 26 in Power Query) AND clearly flag `Date Status` (`Explicitly Dated: Periods 1–5` vs `Undated Sequential Block: Periods 6–73`) so users can inspect both the explicitly dated window and the full 73-period structural shift without silently fabricating dates.

---

## 4. US Cats vs Dogs (Power BI)
- **Source File:** `catsvdogs.xlsx`, sheet `States` (49 state/district rows + 1 trailing blank row; 12 columns).
- **Geographic Coverage:** 48 contiguous US states + District of Columbia (**49 jurisdictions**). **Alaska and Hawaii are absent** from the source workbook.
- **Verified Baseline KPIs (units in thousands where applicable):**
  - Total Households: **117,791k** (~117.8M); Pet-Owning Households: **65,787k** (**55.9%** aggregate).
  - Dog-Owning Households: **42,942k**; Dog Population: **69,294k**.
  - Cat-Owning Households: **35,675k**; Cat Population: **73,147k** (fewer cat households, higher average cats per household → larger total cat population).
  - State Ownership Comparison: Dog % > Cat % in **39 states**; Cat % > Dog % in **9 states** (mostly Northeast/Pacific NW: VT, ME, MA, NH, CT, NY, OR, WA, PA); Equal in **1 state** (Delaware: 33.7% each).
- **Key Limitations & Cleaning Decisions:**
  1. Remove the 1 empty trailing row in Power Query.
  2. `Cat Owning Households` and `Cat Population` omit `(in 1000)` in headers, but arithmetic verification (`Households × % Cat Owners = Cat Owning Households`, `Cat Owning Households × Mean Cats = Cat Population`) confirms both are in **thousands (1000s)**. Label explicitly as `(thousands)` in the dashboard.
  3. Distinguish percentage rates (`%`) from population/household counts (`thousands`); never sum percentages.

---

## 5. Earthquakes 1900–2013 (Tableau)
- **Source File:** `Mag6PlusEarthquakes_1900-2013.xlsx`, sheet `query` (8,313 rows, 18 columns including 1 blank spacer column `D`).
- **Date Coverage:** `1900-01-05T19:00:00.000Z` through `2014-03-17T05:11:34.980Z` (extends into Q1 2014 despite filename).
- **Verified Baseline KPIs:**
  - Total Events (M ≥ 6.0): **8,313** unique event IDs (0 duplicate IDs; all `type = "earthquake"`).
  - Magnitude: min **6.0**, max **9.6** (1960-05-22 Araucania, Chile), mean **6.565**.
  - Depth (km): min **0.0**, max **720.0**, mean **76.86** (0 missing depths).
  - Coordinates: Latitude `-71.0` to `84.964`, Longitude `-179.99` to `180.0` (all valid geographic coordinates).
- **Key Limitations & Cleaning Decisions:**
  1. Mixed-case `magType` labels (`mw` vs `Mw`, `mww` vs `Mww`, `mwc` vs `Mwc`, `mwb` vs `Mwb`, 15 blank, 887 `uk`). Normalize case via a calculated field (`UPPER(TRIM([magType]))`) while preserving raw field.
  2. 9 rows have blank `place` strings; retain records and display `"Unspecified Location"` in tooltips.
  3. Blank spacer column `D` excluded from analysis.

---

## 6. TB Burden by Country (Tableau)
- **Source File:** `TB_Burden_Country.csv` (5,120 rows, 47 columns).
- **Coverage:** **219** unique countries/territories across **6 WHO regions** (`EUR`, `AFR`, `AMR`, `WPR`, `EMR`, `SEA`), spanning **1990–2013** (24 years; 217 countries reporting in 2013).
- **Verified Baseline KPIs (Latest Year = 2013, all values are WHO estimates):**
  - Est. Incident Cases (all forms): **8,963,725** (Top 5: India 2.10M, China 0.98M, Nigeria 0.59M, Pakistan 0.50M, Indonesia 0.46M).
  - Est. Prevalence (all forms): **11,403,547**.
  - Est. Deaths (excl. HIV): **1,072,931**; Est. Deaths (HIV-positive): **361,776**.
- **Key Limitations & Cleaning Decisions:**
  1. All metrics are **WHO statistical estimates** with `low bound` and `high bound` columns — label every measure precisely (`per 100,000 population` vs `estimated count` vs `percent`).
  2. Missingness: `Method to derive TBHIV estimates` is 100% blank (5,120 nulls); HIV-TB fields have 1,475–1,942 nulls; `Case detection rate` has 449 nulls. Never coerce nulls to zero.
  3. Aggregate rates properly (weighted by population `SUM(Cases) / SUM(Pop) * 100000`, never summing raw `per 100,000` rates across countries).

---

## 7. Pentagon 1033 Archive Distribution (Tableau)
- **Source File:** `program1033archiveappendedtocurrent.xlsx`, sheets `1033ArchiveAppendedtoCurrent` (105,869 rows, 6 columns) and `Metadata` (27 note rows).
- **Date Coverage:** `2011-10-01` to `2013-09-30` (Federal FY 2012–FY 2013, combining `CURRENT RECORDS` and `ARCHIVED RECORDS` per Metadata).
- **Verified Baseline KPIs:**
  - Total Transfer Records: **105,869** across **54** state/territory codes and **17,419** unique `Niin Item Name` strings.
  - Net Quantity: **1,948,886** units; Net Total Cost: **$902,061,676.43** (USD per DLA FOIA archive).
  - Top 5 States by Net Cost: **AL** ($105.58M), **TX** ($68.15M), **CA** ($65.22M), **GA** ($61.42M), **MI** ($57.44M).
  - Top 5 Items by Net Cost: `TRUCK,UTILITY` ($92.43M), `MINE RESISTANT VEHICLE` ($64.97M), `TRUCK TRACTOR` ($39.99M), `TRUCK,CARGO` ($32.35M), `TRUCK,DUMP` ($23.07M).
- **Key Limitations & Cleaning Decisions:**
  1. **Negative Quantities & Costs (6 rows):** Present in source data (likely returns/adjustments, e.g., `TX` `-24` units / `-$42,984`). **Decision:** Preserve in dataset, document clearly as net transfers (including 6 negative adjustment rows), and allow toggling or noting gross vs net.
  2. **Missing Cost (1 row):** `LUBRICATING GUN HAN` in TX has blank `Total Cost`; retain as null.
  3. **Neutral Framing:** State-level DLA transfer records only (no agency-level identifiers); describe neutrally without inferring operational use or outcomes.
