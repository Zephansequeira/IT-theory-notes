# Implementation Plan: Chapter 12 & 13 Rebuild, Component Cleanup, and Guidelines Update

## Goal Description
Replace the existing content in [CHAPTER_12.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_12.html) and [CHAPTER_13.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_13.html) with the full, logically structured content from [9626 IT in Society.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/Notes/9626%20IT%20in%20Society.md) and [9626 New & Emerging Technology.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/Notes/9626%20New%20&%20Emerging%20Technology.md). Alongside this rebuild, standardize components and documentation across the site by:
1. Renaming `special-table` → `term-table` in CSS and across all chapters (`CHAPTER_2`, `CHAPTER_5`, `CHAPTER_6`, `CHAPTER_7`, `CHAPTER_9`, plus new `CHAPTER_12` and `CHAPTER_13`).
2. Removing `.highlight.beige` from CSS and converting misplaced `highlight` spans in `CHAPTER_1` and `CHAPTER_2` to `<strong>`.
3. Limiting `hover-box` usage in `CHAPTER_1` and `CHAPTER_2` to at most 1–2 rare inline jargon terms, converting lists of hover-boxes to `term-table`, and folding minor inline popovers into normal text.
4. Adding a new `process-steps` vertical timeline component for ordered sequences, and documenting all new and previously undocumented components in [Guidelines.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/agents/Guidelines.md).

## User Review Required

> [!IMPORTANT]
> **Agreed Scope & Design Decisions (confirmed during interview):**
> - **CSS only:** Edits are made directly to [main.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/css/main.css) and [queries.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/css/queries.css); `scss/` files are left untouched.
> - **Full Replacement:** Old content in `CHAPTER_12.html` and `CHAPTER_13.html` not present in your notes is dropped (including unused PNGs in `Imgs/Chp_13/`).
> - **Chapter Scope:** `hover-box` and `highlight` cleanup applies **only** to `CHAPTER_1.html`, `CHAPTER_2.html`, and the rebuilt `CHAPTER_12.html` & `CHAPTER_13.html`. Only the class-name replacement `special-table` → `term-table` touches `CHAPTER_5`, `CHAPTER_6`, `CHAPTER_7`, and `CHAPTER_9`.
> - **Notes Corrections:** Spelling/grammar typos and clear copy-paste slips are fixed while keeping your concise wording and `→` shorthand style; every content fix will be itemized in the walkthrough.

---

## Proposed Changes

### 1. Stylesheets (`css/main.css` & `css/queries.css`)

#### [MODIFY] [main.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/css/main.css)
- **Remove `.highlight.beige`** (lines 188–190) and update the header comment block (`Baby-pink` / `beige` cleanup).
- **Rename `.special-table` → `.term-table`** (lines 591–634), keeping `standard-table` as the shared base class (`class="standard-table term-table"`). Also add scoped bullet-list styling inside `.term-table td ul` / `li` so multi-point cells in Chapters 12 & 13 display proper indented bullets (overriding the global `ul li { list-style: none; }` rule cleanly without affecting nav or `s-b-s--list`).
- **Add `.process-steps` component** for ordered sequential processes (vertical numbered timeline with step badge, bold title, and nested bullet points).

```css
/* Term-table (renamed from special-table) */
.term-table {
  max-width: 90rem;
  margin: 4rem auto;
  padding: 2rem;
  font-family: "Nunito", sans-serif;
}

.term-table table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 1rem;
  overflow: hidden;
}

.term-table th,
.term-table td {
  padding: 1.6rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid #eee;
  border-right: 1px solid #eee;
}

.term-table th {
  font-size: 1.8rem;
}

.term-table td {
  font-size: 1.6rem;
}

.term-table th,
.term-table td.col-1 {
  background-color: #ede7f6;
  color: #4a148c;
  border: 1px solid #4a148c;
}

.term-table tr:hover td.col-1 {
  background-color: #ede7f6;
  color: #4a148c;
}

.term-table td ul {
  margin: 0.4rem 0;
  padding-left: 2rem;
}

.term-table td li {
  list-style: disc;
  font-size: 1.6rem;
  line-height: 2.6rem;
}

/* Process-steps: Ordered vertical timeline */
.process-steps {
  max-width: 85rem;
  margin: 3rem auto;
  padding: 1rem 2rem;
}

.process-steps > h3 {
  margin-top: 0;
  margin-bottom: 2rem;
}

.process-steps ol {
  list-style: none;
  position: relative;
  padding-left: 4.5rem;
}

.process-steps ol::before {
  content: "";
  position: absolute;
  left: 1.6rem;
  top: 1.6rem;
  bottom: 1.6rem;
  width: 3px;
  background: #c5cae9;
  border-radius: 2px;
}

.process-step {
  position: relative;
  background: #f9fafc;
  border: 1px solid #e2e5ea;
  border-left: 4px solid #4a90e2;
  border-radius: 1rem;
  padding: 1.6rem 2rem;
  margin-bottom: 1.8rem;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.process-step-num {
  position: absolute;
  left: -4.5rem;
  top: 1.4rem;
  width: 3.4rem;
  height: 3.4rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #1976d2, #64b5f6);
  color: #fff;
  font-size: 1.6rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(25, 118, 210, 0.25);
}

.process-step-title {
  display: block;
  font-size: 1.8rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 0.6rem;
}

.process-step ul {
  margin-top: 0.4rem;
  padding-left: 2rem;
}

.process-step li {
  list-style: disc;
  font-size: 1.6rem;
  line-height: 2.6rem;
  color: #444;
}
```

#### Example of `process-steps` (CRISP-DM Data Mining Process)
Below is the exact markup and rendered structure that will be used in `CHAPTER_12.html` for the 6 phases of CRISP-DM:

```html
<div class="process-steps">
  <h3>Mining Process (CRISP-DM — 6 Phases)</h3>
  <ol>
    <li class="process-step">
      <span class="process-step-num">1</span>
      <strong class="process-step-title">Business Understanding</strong>
      <ul>
        <li>Business goals are set &amp; required outcomes of data mining are determined.</li>
        <li>Factors potentially affecting data-mining goals are identified.</li>
        <li>Risks and constraints are assessed; costs and benefits to the company are checked.</li>
        <li>Success criteria are set and a detailed plan is created (tools &amp; techniques, raw datasets, time duration).</li>
      </ul>
    </li>
    <li class="process-step">
      <span class="process-step-num">2</span>
      <strong class="process-step-title">Data Understanding</strong>
      <ul>
        <li>Data is collected from available sources and checked for sufficient size &amp; quality.</li>
        <li>A description of data is produced (all fields, data types, number of records) and evaluated against criteria.</li>
        <li>Characteristics of <strong>High Quality</strong> data: Accurate, Consistent, Made for the purpose, Complete, Valid.</li>
        <li>Results are recorded in a <strong>data-quality report</strong>.</li>
      </ul>
    </li>
    <li class="process-step">
      <span class="process-step-num">3</span>
      <strong class="process-step-title">Data Preparation</strong>
      <ul>
        <li>Data is selected according to its relevance.</li>
        <li>Data is cleaned (removal of corrupt, invalid, and irrelevant data).</li>
        <li>New records can be constructed from existing ones; data is merged to combine common features across datasets.</li>
      </ul>
    </li>
    <li class="process-step">
      <span class="process-step-num">4</span>
      <strong class="process-step-title">Data Modelling</strong>
      <ul>
        <li>Tools selected during Business Understanding (Phase 1) are used with a combination of techniques.</li>
        <li>Relationships between datasets are mapped; data is grouped using Neural Networks, statistics &amp; AI, or clustered by similar characteristics.</li>
        <li><strong>Decision trees</strong> test model data under various conditions.</li>
        <li>A <strong>test procedure</strong> evaluates model performance using test data (if performance is poor → data structures can be changed); tests are documented for future use.</li>
      </ul>
    </li>
    <li class="process-step">
      <span class="process-step-num">5</span>
      <strong class="process-step-title">Evaluation</strong>
      <ul>
        <li>Model outcomes are evaluated against the business-success criteria and reports from previous phases are checked.</li>
        <li>If the model does not meet criteria → earlier phases are revisited and changes are made.</li>
        <li>If the model meets criteria → it is approved for deployment.</li>
      </ul>
    </li>
    <li class="process-step">
      <span class="process-step-num">6</span>
      <strong class="process-step-title">Deployment</strong>
      <ul>
        <li>The data-mining model is deployed once it meets business requirements.</li>
        <li>Documentation of the model's <strong>maintenance</strong> and <strong>use</strong> is created.</li>
        <li>Final results (identified trends and patterns) are delivered to the business in a useful format.</li>
      </ul>
    </li>
  </ol>
</div>
```

#### [MODIFY] [queries.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/css/queries.css)
- Rename `.special-table` selectors → `.term-table` (lines 38, 46, 59, 60, and commented legacy blocks if desired).
- Add mobile responsive adjustments (`max-width: 600px`) for `.process-steps` (tighter padding `padding-left: 3.6rem`, smaller `1.4rem` font sizes, and `2.8rem` step circle).

---

### 2. Documentation ([Guidelines.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/agents/Guidelines.md))

#### [MODIFY] [Guidelines.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/agents/Guidelines.md)
Update the components table to accurately cover every component used across the site:
- Fix the `two-grid-col simple-table` entry → split cleanly into:
  - `standard-table comparison-table`: Side-by-side comparison between 2 things (e.g., Compiler vs Interpreter in `CHAPTER_2`, AR vs VR in `CHAPTER_13`).
  - `two-grid-col`: 2-column CSS grid layout used to pair two `simple-table`s or a `simple-table` alongside a `picture-container`.
- Rename `standard-table special-table` → `standard-table term-table`: 2-column table where `col-1` (purple header/cell) names a term, category, stakeholder, or feature and `col-2` provides its explanation or bulleted points (e.g., WIMP elements, Utility Software, Types of Uses, Impact of IT).
- Add `process-steps`: Ordered vertical numbered timeline (`<div class="process-steps"><ol><li class="process-step">...`) used strictly for sequential multi-step processes (e.g., CRISP-DM 6 phases, Creating a Hologram, Email store-and-forward, 4 Generations of Optical Storage).
- Document `standard-table pros_cons-table` single-column variant: Use `<th class="col-1">` (teal) for advantages-only tables, or `<th class="col-2">` (pink) for disadvantages/consequences-only tables (e.g., Environmental Consequences).
- Add `s-b-s` / `s-b-s--box` (side-by-side topic boxes), `picture-container` (framed diagram/image wrapper), and `blank-row` (empty filler cell in multi-column tables).
- Mark `glass-box` and `definition-box-special` as **Legacy / Optional** (retained for existing pages, not required in new chapters).
- Keep `beige` marked as **Removed** (use `<strong>` instead).

---

### 3. Class Rename Across Existing Chapters (Class-Name Only)

#### [MODIFY] [CHAPTER_5.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_5.html), [CHAPTER_6.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_6.html), [CHAPTER_7.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_7.html), [CHAPTER_9.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_9.html)
- Replace `class="standard-table special-table"` → `class="standard-table term-table"` (and `class="special-table"` if standalone) in `CHAPTER_5` (16 occurrences), `CHAPTER_6` (1), `CHAPTER_7` (5), `CHAPTER_9` (3). No other edits to these 4 files.

---

### 4. Cleanup of `CHAPTER_1.html` and `CHAPTER_2.html`

#### [MODIFY] [CHAPTER_1.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_1.html)
- **Limit `hover-box` (currently 10 active + 1 comment template → keep 1):**
  - Keep `Weather` (line 134) as the single inline `hover-box` (explains indirect weather sensor data, using `green-yellow` highlight inside `h-b--content` per Guidelines).
  - Convert the 3 `simple-table`s composed entirely of `hover-box`es into `standard-table term-table`s:
    1. **Key** (`Public key`, `Private key`, `Algorithm`)
    2. **Protocols** (`SSL & TLS`, `IPSec`, `TCP/IP`) — inner `green-yellow` highlights converted to `<strong>`
    3. **Batch Files** (`Master File`, `Transaction File`, `Error File`) — inner `green-yellow` highlights converted to `<strong>`
- **Cleanup `highlight` outside Guidelines rules:**
  - `s-b-s--box` Symmetric/Asymmetric (`Same key`, `Public Key`, `Private Key`, `Algorithm` on lines 253–265) → `<strong>`.
  - `Digital Certificate` simple-table (`public key` on line 396) → `<strong>`.
  - `comparison-table` Asymmetric vs Symmetric (`highlight beige` × 4 on lines 325–337) → `<strong>`.
  - Keep `highlight blue-azure` inside `definition-box`es (`Data`, `Information`, `Encryption`, `Validation`, `Verification`, `Batch`, `Online`).

#### [MODIFY] [CHAPTER_2.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_2.html)
- **Rename `special-table` → `term-table`** (2 occurrences: Utility Software, WIMP).
- **Limit `hover-box` (currently 12 → keep 2):**
  - **Keep:** `Redundant` (line 136 — explicitly cited in `Guidelines.md`) and `Performance metrics` (`MFLOPS` / `FLOPS`, line 197 — useful jargon explanation).
  - **Fold into plain text** inside `pros_cons-table` (System Software):
    - Line 505 `Updated` → `System Software &RightArrow; kept <strong>updated</strong> (security, new features)`
    - Line 523 `system software` → `The range of <strong>system software</strong> (utility software, device drivers, themes) allows you to customise your device to your specific needs.`
  - **Convert lists of `hover-box`es into `standard-table term-table`s:**
    - `Types of Software` (`Custom-written`, `Off-the-shelf`, `Proprietary`, `Open-source` — lines 602–654)
    - `User Interfaces` (`Command Line`, `Graphical`, `Gesture`, `Dialogue` — lines 739–797)
- **Cleanup `highlight` outside Guidelines rules:**
  - `Volume` simple-table (`Parallel processing` `green-yellow` on line 177) → `<strong>`.
  - `Compiler` simple-table (`entire` `green-yellow` on line 372) → `<strong>`.
  - `pros_cons-table` (`High cost` `beige` on line 238) → `<strong>`.
  - Keep `highlight blue-azure` inside `definition-box`es and `highlight green-yellow` inside the 2 kept `hover-box`es.

---

### 5. Rebuild `CHAPTER_12.html` from [9626 IT in Society.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/Notes/9626%20IT%20in%20Society.md)

#### [MODIFY] [CHAPTER_12.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_12.html)
- **Header Nav (`p-c--content`):** Link to the 5 main sections: `#digital-currency`, `#data-mining`, `#social-networking`, `#impact-of-it`, `#technology-enhanced-learning`.
- **Section Layout & Component Mapping:**
  1. **12.1 Digital Currency (`#digital-currency`)**
     - `definition-box` for **Digital Currency** (`blue-azure` highlight on `electronic form`).
     - **Centralized Banking Systems:** `definition-box` / intro + `term-table` covering `Central Bank Digital Currency (CBDC)` (with nested Advantages/Disadvantages), `Credit Cards`, `Debit Cards` (including Offline vs Online comparison or structured list), `EPOS`, `Stored Value Cards`, and `Digital Wallets` (Online vs Mobile). Note: A `comparison-table` for `Offline Debit Card` vs `Online Debit Card` fits naturally here alongside the `term-table`.
     - **Decentralized Banking Systems:** `term-table` covering `Cryptocurrency` (with advantages/key risks; omitting the unfinished `Mining crypto -> not clear` stub), `Virtual Currency`, and `Characteristics` (plus `pros_cons-table` for Decentralized Digital Currencies).
     - **Impacts and Risks of Digital Currencies:** 4 `h3` subsections (`Individuals`, `Businesses`, `Governments`, `Global Economy`), each with its own `pros_cons-table`. *(Fix note slip: Global Economy's disadvantages in the notes duplicated the Decentralized Currency disadvantages table; verify and preserve the exact content cleanly without duplication errors or flag in walkthrough.)*
  2. **12.2 Data Mining (`#data-mining`)**
     - `definition-box` for **Data Mining** (`blue-azure` on `extracting useful knowledge`) + `simple-table` / intro points on how it analyzes datasets (AI/ML/neural networks, dataset contents, business/security uses).
     - `process-steps` for **Mining Process (CRISP-DM — 6 Phases)** (see full example above).
     - `term-table` for **Uses of Data Mining** (7 rows: National Security, Surveillance, Businesses, Financial Services, Scientific Research, Health Care, Social & Economic Trends — bulleted lists inside `col-2`).
     - `pros_cons-table` for **Advantages & Disadvantages of Data Mining**.
  3. **12.3 Social-Networking Platforms (`#social-networking`)**
     - `definition-box` for **Social-Networking Platforms** + key platform points.
     - For each of the 6 platforms (`Chat Rooms`, `Instant Messaging`, `Text Messages`, `Forums`, `Email`, `Blogs & Microblogs`, `Social Media` — keeping `Text Messages` as a sub-block or sibling under `Instant Messaging` per notes):
       - Platform overview / `definition-box` or `simple-table` of key characteristics.
       - **Email Store-and-Forward:** `process-steps` (4 steps: Sender → Email Server → Recipient Server via SMTP → Recipient access) + `term-table` for Email Protocols (`SMTP`, `MIME`, `POP3`, `IMAP`, `Webmail`).
       - `term-table` titled **Types of Uses** (`Individuals`, `Businesses`, `Governments`, plus `Education` & `Healthcare` for Social Media).
       - `pros_cons-table` for Advantages & Disadvantages of each platform (Chat Rooms, IM/Text Messages, Forums, Email, Blogs & Microblogs, Social Media).
  4. **12.4 The Impact of IT (`#impact-of-it`)**
     - Organized cleanly without inconsistent `12.4.x` numbering across all 11 areas (`Sport`, `Manufacturing`, `Health Care`, `Education`, `Finance`, `News Sources`, `Family and Home`, `Entertainment`, `Government`, `Politics`, `Monitoring and Surveillance in Society`).
     - Each area uses `h3` subheadings where present and `standard-table term-table` rows with bullet points in `col-2` (per your preference).
     - Under **Politics → Electronic Voting (E-Voting)**, include a `pros_cons-table` for E-Voting Advantages vs Disadvantages/Risks; under **Monitoring & Surveillance**, include a `comparison-table` for **Privacy vs. Security Debate** (`Proponents` vs `Civil-Liberty Groups`) alongside the `term-table` rows.
  5. **12.5 Technology-Enhanced Learning (`#technology-enhanced-learning`)**
     - Covers `Computer-Based Training (CBT)`, `Online Tutorials`, `Networked Courses`, `Massive Open Online Courses (MOOCs)`, `Video Conferencing`, and `Impact of Methods`.
     - For each method: `definition-box` or overview points, `term-table` for techniques/features (e.g., CBT Techniques: Optical Discs, Web-based, Networked LAN; CBT Features; Networked Linear vs Non-linear), and a `pros_cons-table`.
     - Final `pros_cons-table` for **Overall Impact of Methods**.

---

### 6. Rebuild `CHAPTER_13.html` from [9626 New & Emerging Technology.md](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/Notes/9626%20New%20&%20Emerging%20Technology.md)

#### [MODIFY] [CHAPTER_13.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage%20-%20Copy%20(2)/CHAPTER_13.html)
- **Header Nav (`p-c--content`):** Link to every `<section class="content" id="...">` matching the 14 topics from the notes:
  `#ai`, `#augmented-reality`, `#virtual-reality`, `#robotics`, `#cat`, `#holographic-imaging`, `#3d-printing`, `#vision-enhancement`, `#wearable-healthcare`, `#blockchain`, `#iot`, `#molecular-data-storage`, `#autonomous-transport`, `#impact-and-environment`.
- **Section Layout & Component Mapping:**
  1. **Artificial Intelligence (AI) (`#ai`):** `definition-box` (AI/ML + Chatbots), `pros_cons-table`.
  2. **Augmented Reality (AR) (`#augmented-reality`):** `definition-box`, `comparison-table` (**AR vs VR** — moving `"Replaces the real world with a simulation"` to the VR column and removing the pasted AI row), and `simple-table` (**Impacts of AR — Emergency Services**, with VR rows moved to the VR section).
  3. **Virtual Reality (VR) (`#virtual-reality`):** `definition-box`, `simple-table` (**VR Equipment & Feedback** + **Impacts & Uses of VR** moved from the mixed AR table).
  4. **Robotics (`#robotics`):** `definition-box`, `simple-table` (**3 Common Features & Control** + Autonomous robots), `pros_cons-table`.
  5. **Computer-Assisted Translation (CAT) (`#cat`):** `definition-box` + key concepts (`Alignment tools`, `source` & `target` language databases), `pros_cons-table`.
  6. **Holographic Imaging (`#holographic-imaging`):** `definition-box`, `pros_cons-table` (moving `"Difficult to copy and forge"` into the **Advantages** column under fraud protection, or noting the anti-counterfeit nuance), `process-steps` for **Creating a Hologram** (6 steps, fixing `"inference pattern"` → `"interference pattern"`), `process-steps` for **4 Generations of Holographic Data Storage** (`MiniDisc (1)` → `DVD (2)` → `BluDisc (3)` → `Optical Discs (4)`), and a single-column `pros_cons-table` (`<th class="col-1">Advantages of Fourth-Generation Storage</th>`).
  7. **3D Printing (`#3d-printing`):** `simple-table` / `term-table` (CAD software, 3D scanners, **Additive** vs **Subtractive Manufacturing** `comparison-table` or `term-table`), `pros_cons-table`.
  8. **Vision Enhancement (`#vision-enhancement`):** `definition-box`, single-column `pros_cons-table` (`<th class="col-1">Advantages</th>` covering Remote Assistance, Smart Glasses, Retinal Implants).
  9. **Wearable Healthcare Technology (`#wearable-healthcare`):** `simple-table` (core components & OS/backend flow), `term-table` for **Applications of Smart Glasses** (`AR & Navigation`, `Law Enforcement`, `Healthcare`).
  10. **Blockchain Technology (`#blockchain`):** `definition-box` (blocks with timestamp & record of transaction using cryptography) + cross-reference link `<a href="CHAPTER_12.html#digital-currency">See Chapter 12: Decentralized Banking Systems &amp; Blockchain</a>`.
  11. **Internet of Things (IoT) (`#iot`):** `definition-box`, `simple-table` (networks: WLAN, WAN, LAN, 4G/5G; embedded systems & smartphone control).
  12. **Molecular Data Storage (`#molecular-data-storage`):** `definition-box` + `simple-table` (DNA, polymer chains, chemical compounds; store/edit/delete/read).
  13. **Autonomous Transport Systems (`#autonomous-transport`):** `definition-box` + LiDAR/cameras 3D model note, single-column `pros_cons-table` (`<th class="col-1">Advantages</th>`).
  14. **Impact of New & Emerging Technologies & Environmental Effects (`#impact-and-environment`):**
      - `pros_cons-table` for **General Impact Summary** (AI, Image Enhancement, Robots, CAT).
      - `term-table` for key terms (`E-waste`, `Recycling`) + single-column `pros_cons-table` with `<th class="col-2">Environmental Consequences</th>` (pink header).
- *(Unused `Imgs/Chp_13/*.png` files remain untouched in `Imgs/Chp_13/` and are not embedded on the page.)*

---

## Verification Plan

### Automated Checks
- Run PowerShell checks across all `*.html` and `css/*.css` files to verify:
  - Zero remaining occurrences of `special-table` or `highlight beige`.
  - Zero `hover-box` counts > 2 in `CHAPTER_1.html` and `CHAPTER_2.html`, and 0 in `CHAPTER_12.html` / `CHAPTER_13.html`.
  - Zero `highlight blue-azure` outside `.definition-box` and zero `highlight green-yellow` outside `.h-b--content` in `CHAPTER_1`, `CHAPTER_2`, `CHAPTER_12`, `CHAPTER_13`.
  - All internal anchor links (`href="#..."`) in the nav dropdowns of `CHAPTER_12.html` and `CHAPTER_13.html` resolve to matching `id="..."` sections on their pages, and the Chapter 13 → Chapter 12 cross-link resolves properly.
  - Balanced HTML tags / valid structure check via Node/HTML parser check.

### Manual Verification
- Open `CHAPTER_1.html`, `CHAPTER_2.html`, `CHAPTER_12.html`, `CHAPTER_13.html`, and one renamed chapter (e.g. `CHAPTER_5.html` or `CHAPTER_7.html`) in a browser at both desktop (> 600px) and mobile (`<= 600px`) widths to verify:
  - `process-steps` numbered timeline alignment, connector line, and bullet readability.
  - `term-table` purple left column styling and bulleted `col-2` rows.
  - Single-column teal (`Advantages`) and pink (`Environmental Consequences`) `pros_cons-table` headers.
  - Kept `hover-box`es (`Weather` in Ch 1; `Redundant` & `Performance metrics` in Ch 2) still pop open on hover.
