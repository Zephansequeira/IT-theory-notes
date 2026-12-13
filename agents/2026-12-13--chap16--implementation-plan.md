# Implementation Plan: Chapter 16 (System Life Cycle)

## Goal Description
Create [CHAPTER_16.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_16.html) from [9626 System Life Cycle.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/Notes/9626%20System%20Life%20Cycle.md) and link it from [index.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/index.html), using only the existing CSS/JS design system ([main.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/css/main.css), [queries.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/css/queries.css), [index.js](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/javascript/index.js)) and the four diagrams in [Imgs/Chp_16](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/Imgs/Chp_16).

Implementation is divided into **4 incremental parts** in this single plan so each part can be coded and reviewed cleanly.

---

## Global Conventions & Asset Mapping

### Files Touched
- **[NEW]** [CHAPTER_16.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_16.html)
- **[MODIFY]** [index.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/index.html) (add the Chapter 16 card to `.chapter-grid`, and close the currently unclosed `<main class="chapter-grid">` tag before `<footer>`)
- **Updated:** `css/main.css` (added `h4` typography rule: `1.9rem`, `font-weight: 600`, `margin: 2.5rem 0rem 1.2rem 0`, plus `.simple-table.three-quarter` and `.picture-container.full-width` modifiers) and `css/queries.css` (mobile `.simple-table.three-quarter` and `.picture-container.full-width`). `javascript/index.js` remains unchanged.

### Image Inventory (`Imgs/Chp_16/` Only — No External Images)
| Image File | Section & Subsection | Component Placement |
| :--- | :--- | :--- |
| `Imgs/Chp_16/test_plan.png` | Stage 3: Development & Testing → Test Plan | Inside `two-grid-col` → `picture-container` beside the Test Plan `simple-table` |
| `Imgs/Chp_16/Iterative method Software Dev.png` | Methods of Software Development → Iterative | Inside `two-grid-col` → `picture-container` beside an Iterative cycle summary `simple-table` |
| `Imgs/Chp_16/incremental method of software dev.png` | Methods of Software Development → Incremental | Inside `two-grid-col` → `picture-container` beside an Incremental builds summary `simple-table` |
| `Imgs/Chp_16/waterfall method.png` | Methods of Software Development → Waterfall Method | Inside `two-grid-col` → `picture-container` alongside the Waterfall stages (`simple-table` / `process-steps`) |

### Component Rules (per [Glossary.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/agents/Glossary.md) & Notes Legend)
- `definition-box`: In Chapter 16, keep `<strong>` on the term title and omit `<span class="highlight blue-azure">` inside the definition body text.
- `standard-table pros_cons-table`: `<th class="col-1">Advantages</th>` (teal) and `<th class="col-2">Disadvantages</th>` (pink) without method-name prefixes. Single-column Disadvantages tables use `<th class="col-2">Disadvantages</th>`; uneven rows use `<td class="blank-row"></td>`.
- `standard-table comparison-table`: `<th class="col-1">` (peach) vs `<th class="col-2">` (yellow).
- `standard-table multiple_pros_cons-table`: 3-column table (`col-1` purple, `col-2` teal Advantages with `&check;`, `col-3` pink Disadvantages with `&cross;`, separated by `<br />`).
- `standard-table term-table`: `col-1` purple term/category, `col-2` explanation or `<ul><li>...</li></ul>` (supports nested `<ul>`).
- `simple-table` & `two-grid-col`: Short characteristic lists, paired side-by-side or alongside a `picture-container`.
- `process-steps`: Ordered vertical numbered timeline for sequential stages (e.g., Waterfall's 5 stages).
- Headings: `h1`, `h2`, `h3`, and `h4` (plain sub-section headings such as numbered methods under an `h3`) are styled in `css/main.css`.

### Copy & Typo Cleanup (Preserving Concise Notes Wording)
- Fix plural apostrophes: `employee's` → `employees`, `camera's` → `cameras`, `scenario's` → `scenarios`, `error's` → `errors`, `audio's` → `audio`, `Prototype's` → `Prototypes`, `user's needs` → `users' needs`.
- Fix grammar/spelling slips: `A agreement` → `An agreement`, `clients computer environment` → `client's computer environment`, `flows flow of control` → `shows flow of control`, `at boundry` → `at boundary`, `Induce a final report` → `Produce a final report`, `due to different in system` → `due to differences in systems`, `New hardware is need` → `New hardware is needed`, `customer representee` → `customer representative`, `disregarded` → `discarded`, `Show's` → `Shows`, `Fix's` → `Fixes`, `in it's` → `in its`, `as it's being built` → `as it is being built`.

---

## Part 1: Scaffolding, `index.html`, Stage 1 (Analysis) & Stage 2 (Design)

### 1.1 Update [index.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/index.html)
- Add `<a href="CHAPTER_16.html" class="chapter-card">Chapter 16</a>` inside `<main class="chapter-grid">` after Chapter 13.
- Add the missing `</main>` closing tag before `<footer class="footer">`.

### 1.2 Create [CHAPTER_16.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_16.html) Shell & Navigation
- `<head>`: UTF-8 meta, viewport, `css/main.css`, `css/queries.css`, defer `javascript/index.js`, `<title>IT Theory Notes - Chapter 16</title>`.
- `<header><nav>`: Logo + `IT Theory Notes` link to `index.html`, plus `p-c--box` dropdown (`Chapter 16`, `active-link`) linking to all 8 sections:
  1. `#stage-1-analysis` — `Stage 1: Analysis`
  2. `#stage-2-design` — `Stage 2: Design`
  3. `#stage-3-development-testing` — `Stage 3: Development & Testing`
  4. `#stage-4-implementation` — `Stage 4: Implementation`
  5. `#stage-5-documentation` — `Stage 5: Documentation`
  6. `#stage-6-evaluation` — `Stage 6: Evaluation & Maintenance`
  7. `#methods-of-software-development` — `Methods of Software Development`
  8. `#prototyping` — `Prototyping`
- `<section class="content chapter-header" id="top">`: `<h1>CHAPTER 16: System Life Cycle</h1>`.
- `<footer class="footer"><p>&copy; 2025 IT Theory Notes</p></footer>` at the bottom of `<body>`.

### 1.3 Section 1 — Stage 1: Analysis (`#stage-1-analysis`)
- **Definition (`definition-box`):** `Analysis` — Process of `<span class="highlight blue-azure">researching a given situation</span>` and `<span class="highlight blue-azure">finding out requirements</span>`.
- **Subsection `<h3>Methods of Gathering Data</h3>`:**
  1. **Questionnaires:**
     - `<h4>1. Questionnaires</h4>` plain on the section + `simple-table` (without inner `<h3>`): Multiple-choice options or text space; required from a large number of users; online data immediately analysed by computing; **less expensive** than other forms; online follow-up questions can be customized from previous responses.
     - Single-column `standard-table pros_cons-table` (`<th class="col-2">Questionnaires — Disadvantages</th>`): All 8 disadvantages (anonymous → cannot follow up; incomplete/missing data; dishonest or biased if anonymous; questions cannot be customized; cannot read body language/visual cues; inaccessible for some physical disabilities; no proof of external help; inefficient for a **small sample size**).
  2. **Interviews:**
     - `<h4>2. Interviews</h4>` plain on the section + `simple-table` (without inner `<h3>`): Direct conversation between interviewee and interviewer; structured (list of questions) or unstructured; objective (yes/no) or descriptive questions.
     - 2-column `standard-table pros_cons-table` (`Advantages` vs `Disadvantages`): 5 advantages vs 6 disadvantages (+ 1 `<td class="blank-row"></td>` in Advantages).
  3. **Observation:**
     - `<h4>3. Observation</h4>` plain on the section + `simple-table` (without inner `<h3>`): Gathering information by observing employees; watching people work on the system; done using cameras or physically being there.
     - 2-column `standard-table pros_cons-table` (`Advantages` vs `Disadvantages`): 4 advantages vs 3 disadvantages (+ 1 `<td class="blank-row"></td>` in Disadvantages).
  4. **Document Analysis:**
     - `<h4>4. Document Analysis</h4>` plain on the section + `simple-table` (without inner `<h3>`): Understand how data moves through a system; understand the type of data at every step; limitation — data not present in documents is missed.
- **Subsection `<h3>Specifications</h3>`:**
  - `standard-table term-table` (`Specification` | `Details & Purpose`) with `<ul><li>...</li></ul>` rows for:
    1. **User Requirements Specification** (what new system will do; client–developer agreement & constraints; feeds into system specification & final evaluation; business fit; how it solves current problems)
    2. **System Specification** (functionality & behaviour; data used; developer reference; technical terms; system overview; hardware/software requirements; features & functions; security, authentication & UI)
    3. **Design Specification** (how system works, looks, and user interaction; developer reference; ensures compatibility with **client's computer environment**; data-flow diagrams and system flowcharts showing flow of control at each stage)

### 1.4 Section 2 — Stage 2: Design (`#stage-2-design`)
- `<section class="content" id="stage-2-design">` with `<div class="content-header"><h2>Stage 2: Design</h2></div>`.
- Include a clean `simple-table` placeholder (`Work in progress` — notes for Stage 2: Design to be added when completed) so the section anchor and stage numbering remain intact.

---

## Part 2: Stage 3 (Development & Testing)

### 2.1 Section 3 — Stage 3: Development & Testing (`#stage-3-development-testing`)
- **Definitions (`definition-box` × 2):**
  - `Development`: Software developers begin `<span class="highlight blue-azure">writing the code</span>` for the project and `<span class="highlight blue-azure">building the system components</span>`.
  - `Testing`: Run as software is developed to ensure the system works in various scenarios `<span class="highlight blue-azure">without errors and meets the requirements listed</span>`.
- **Subsection `<h3>Test Plan</h3>`:**
  - `simple-table three-quarter` (`max-width: 75%` on desktop, `100%` on mobile) covering all 10 points from the notes (developers know what to test; checks code runs without errors; ensures user requirements are met; tracks development progress; carries test instructions; sets success criteria; documents results for system changes; produces a final report; specifies hardware/software resources; includes test strategy).
  - Followed below by `picture-container full-width` displaying `<img src="Imgs/Chp_16/test_plan.png" alt="Test plan components diagram" />` scaled across the full column width while preserving aspect ratio.
- **Subsection `<h3>Test Data</h3>`:**
  - `two-grid-col` pairing two `simple-table`s:
    - Left (`<h3>Test Data</h3>`): Used when carrying out tests; confirms system works as expected; represents **expected data** in real scenarios.
    - Right (`<h3>Types of Test Data</h3>`): 1. Invalid Data (not accepted), 2. Normal Data (accepted & processed), 3. Abnormal Data (rejected), 4. Extreme Data (at boundary of limits), 5. Blank / no data; used to test how the system deals with each input type.
- **Subsection `<h3>Alpha and Beta Testing</h3>`:**
  - `standard-table comparison-table` (`Alpha Testing` vs `Beta Testing`): 8 comparison rows (who tests, location, security/reliability checks, duration, error-fixing workflow, order/real-world basis, completion scope, special environment requirement).
- **Subsection `<h3>White Box and Black Box Testing</h3>`:**
  - `standard-table comparison-table` (`White Box Testing` vs `Black Box Testing`): 5 comparison rows (knowledge of internal working, tester role, low-level vs high-level focus, programming knowledge, required access to design vs requirements specification).
  - `standard-table multiple_pros_cons-table` (`Testing Method` | `Advantages` | `Disadvantages`):
    - **White Box:** `&check;` In-depth code testing before release; can be automated to run quickly; errors fixed immediately; code improved for efficiency. `&cross;` Costly (skilled programmers required); does not find missing features.
    - **Black Box:** `&check;` Tested by real end-users (not developers); tests behaviour without touching system code. `&cross;` Can miss internal errors/bugs; not automated (manual user testing); errors must be reported back to developers.

---

## Part 3: Stage 4 (Implementation), Stage 5 (Documentation) & Stage 6 (Evaluation & Maintenance)

### 3.1 Section 4 — Stage 4: Implementation (`#stage-4-implementation`)
- **Definition (`definition-box`):** `Implementation` — System is `<span class="highlight blue-azure">deployed in its working environment</span>` and `<span class="highlight blue-azure">replaces the existing (old) system</span>`.
- **Subsection `<h3>Methods of Implementation</h3>`:**
  Present each of the 4 methods cleanly with an `<h4>` heading on the section, a brief `simple-table` description (without inner `<h3>`), and a `standard-table pros_cons-table`:
  1. **1. Parallel Running:** `simple-table` (both systems run together until the new system has no errors) + `pros_cons-table` (5 advantages vs 5 disadvantages).
  2. **2. Direct Changeover:** `simple-table` (old system is completely replaced by the new system) + `pros_cons-table` (3 advantages vs 4 disadvantages + 1 `blank-row`).
  3. **3. Pilot Implementation:** `simple-table` (old system in one part/branch of the company is replaced first; rolls out to next branch if successful) + `pros_cons-table` (5 advantages vs 3 disadvantages + 2 `blank-row`s).
  4. **4. Phased Implementation:** `simple-table` (parts of the current system are replaced gradually until the entire system is changed) + `pros_cons-table` (3 advantages vs 2 disadvantages + 1 `blank-row`).

### 3.2 Section 5 — Stage 5: Documentation (`#stage-5-documentation`)
- **Definition (`definition-box`):** `Documentation` — `<span class="highlight blue-azure">Describes how a system is created</span>` and `<span class="highlight blue-azure">how to use it</span>`.
- **Subsection `<h3>Types of Documentation</h3>`:**
  - `standard-table term-table` (`Documentation Type` | `Contents & Details`) with `<ul><li>...</li></ul>` rows for:
    1. **Requirements Documentation** (5 bullets)
    2. **Design Documentation** (4 bullets)
    3. **User Documentation** (12 bullets, noting benefit of reduced user training and drawback of time/skill required)
    4. **Technical Documentation** (8 bullets + nested **Advantages:** `<ul>` with 4 bullets covering troubleshooting reduction, disclaimer, compatible devices/software list, and safety/security warnings)

### 3.3 Section 6 — Stage 6: Evaluation & Maintenance (`#stage-6-evaluation`)
- **Definition (`definition-box`):** `Evaluation` — Determines whether the system has `<span class="highlight blue-azure">met its intended purpose</span>`, set by the user and developers.
- **Evaluating a New System (`simple-table three-quarter`):** `<h3>Evaluating a New System</h3>` with all 9 evaluation checks (compare against design & system specs; success criteria; regulations; efficiency/time/resource savings; ease of use; user feedback via questionnaires/interviews; requirements specification check; security/safety vs previous system & cyberattacks; identifying errors/limitations to restart the life cycle).
- **Subsection `<h3>Maintenance</h3>`:**
  - `simple-table` (`<h3>Maintenance Overview</h3>`): Ensure system functions smoothly throughout lifespan; replace/update defective components; specify who carries out maintenance checks.
  - `standard-table term-table` (`Maintenance Type` | `Description & Examples`):
    1. **Perfective Maintenance** (improving performance & new features from user feedback or technology changes)
    2. **Corrective Maintenance** (finding errors/problems to restore working condition: data corruption, design flaws, hardware failure)
    3. **Adaptive Maintenance** (changes due to environment changes: operating system, new hardware, third-party services, storage methods)
    4. **Preventive Maintenance** (**planned** maintenance to fix issues before they grow into system failure)

---

## Part 4: Methods of Software Development, Prototyping & Verification

### 4.1 Section 7 — Methods of Software Development (`#methods-of-software-development`)
- **Definition (`definition-box`):** `Methods of Software Development` — `<span class="highlight blue-azure">Methods used in the development stage</span>` to `<span class="highlight blue-azure">produce software</span>`.
- **Methods Overview (`standard-table term-table`):** `Method` | `Key Characteristics` with `<ul><li>...</li></ul>` for all 5 methods:
  1. **Agile** (9 bullets, including **customer representative / product owner**)
  2. **Iterative** (5 bullets, including comparison points vs Agile and working model per iteration)
  3. **Incremental** (6 bullets: multi-stage development, working model after each stage, shows functionality, client change requests, high-priority features first, stages run **parallel**)
  4. **Rapid Application Development (RAD)** (5 bullets: prototyping for fast delivery, less planning/design time, close client collaboration, strict deadlines, **reuses existing components**)
  5. **Waterfall Method** (sequential stages; relies on well-defined requirements; previous stages can be revisited from user feedback; cross-reference the 5 stages below)
- **Visual Models & Waterfall Stages (`<h3>Software Development Diagrams &amp; Waterfall Stages</h3>`):**
  - `two-grid-col` (Iterative): `simple-table` summarizing the Iterative feedback cycle + `picture-container` (`Imgs/Chp_16/Iterative method Software Dev.png`).
  - `two-grid-col` (Incremental): `simple-table` summarizing parallel Incremental builds + `picture-container` (`Imgs/Chp_16/incremental method of software dev.png`).
  - `process-steps` + `picture-container` (Waterfall): `process-steps` for the **5 Sequential Stages of Waterfall** (1. Requirement, 2. Design, 3. Implementation, 4. Verification, 5. Maintenance — using the exact `process-steps` timeline component) paired alongside `picture-container` (`Imgs/Chp_16/waterfall method.png`) inside a `two-grid-col` (or `picture-container` directly above/beside a Waterfall stages `simple-table` if width fits better — verify visually in Part 4 so `process-steps` doesn't cramp inside a narrow 50% grid column; if cramped, place `two-grid-col` for `Waterfall Summary` `simple-table` + `waterfall method.png`, followed by full-width `process-steps` for the 5 Waterfall stages).
- **Subsection `<h3>Advantages and Disadvantages of Software Development Methods</h3>`:**
  - `standard-table multiple_pros_cons-table` (`Method` | `Advantages` | `Disadvantages`) with `&check;` and `&cross;` rows for **Agile**, **Iterative**, **Incremental**, **Rapid application development (RAD)**, and **Waterfall**.

### 4.2 Section 8 — Prototyping (`#prototyping`)
- **Definition (`definition-box`):** `Prototype` — Early version of the software with `<span class="highlight blue-azure">limited functionality to demonstrate how it looks and works</span>`.
- **Overview (`simple-table`):** `<h3>Purpose of Prototyping</h3>` (gives client **a feel** of the application's functionality; allows comparison against **requirements specification**).
- **Subsection `<h3>Types of Prototyping</h3>`:**
  - `standard-table term-table` (`Prototype Type` | `How It Works & Uses`) covering:
    1. **Evolutionary Prototyping** (5 bullets)
    2. **Incremental Prototyping** (6 bullets)
    3. **Throwaway Prototyping** (5 bullets, including uses: exploring ideas/variations, testing functionalities, **simulating** processes, cost-effective fine-tuning)
    4. **Rapid Prototyping** (5 bullets)
- **Subsection `<h3>Advantages and Disadvantages of Each Type of Prototyping</h3>`:**
  - `standard-table multiple_pros_cons-table` (`Type of Prototyping` | `Advantages` | `Disadvantages`) with `&check;` and `&cross;` rows for **Evolutionary**, **Incremental**, **Throwaway**, and **Rapid**.

---

## Verification Plan (After Each Part & Final Check)
1. **Structural & Asset Integrity:** Verify all HTML tags close properly, all 8 `#id` anchors match the header `p-c--content` dropdown links, and all 4 `Imgs/Chp_16/*.png` image paths resolve with zero broken images and zero external images.
2. **Component & Guideline Compliance:** Verify `highlight blue-azure` appears only inside `definition-box`, `h4` is unused, and all `#simple`, `#terms`, `#comparison`, `#adv-dis`, `#adv-dis-many`, `#picture`, and `#definition` markers from [9626 System Life Cycle.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/Notes/9626%20System%20Life%20Cycle.md) are faithfully represented.
3. **Browser & Responsive Check:** Open `index.html` and `CHAPTER_16.html` via local HTTP server in the browser subagent at desktop and mobile (`<= 600px`) widths to verify navigation from `index.html`, header dropdown hover, `definition-box` hover expansion, table alignment, and image rendering.
