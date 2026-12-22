# Implementation Plan: `index.html` Redesign (Version B — Study Hub)

## Goal Description
Redesign [index.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/index.html) using **Version B** so students can immediately see what every chapter covers and jump directly to key topics—without any study-progress tracker or clutter.

![Version B — Study Hub Layout Reference](C:/Users/Zephan/.gemini/antigravity/brain/9258561d-dd7c-4969-a90c-a76ea2d59516/version_b_study_hub_1797931286133.jpg)

> [!NOTE]
> **Updated per your feedback:**
> - **Layout:** Version B grouped unit sections with left blue-accent white cards and clickable sub-topic links.
> - **Removed:** Study Progress bar and `"Revised"` / `"Mark Revised"` check toggles are completely excluded.
> - **Header:** Strictly **Logo**, **Title (`IT Theory Notes`)**, and **`Dashboard`** link. The search bar sits cleanly in the toolbar area below the header.
> - **Categories:** **`AS`** (Ch 1–9), **`A2 Theory`** (Ch 10–16), and **`A2 Prac`** (Ch 17–20; Ch 18 & 20 coming later).

---

## How the Search Bar Works (3 Levels — Choose One)

Because this site is pure static HTML/CSS/JS hosted on Netlify (no backend database), search runs **entirely in the browser** and works even if opened directly from disk (`file://`). Based on the actual site content (**12 chapters, 471.6 KB raw HTML, 65 `h2` sections, 174 `h3` subtopics, 69 `definition-box` terms**), here are the three search levels you can pick:

| Search Level | What It Searches | Index Size | Example Queries That Match | Trade-off |
| :--- | :--- | :--- | :--- | :--- |
| **Level 1: Chapter & Section Names** | 12 chapter numbers/titles + 65 `h2` section headings | ~3 KB (inline in `home.js`) | `"Ch 16"`, `"System Life Cycle"`, `"Pivot Tables"`, `"Malware"` | Simplest, but misses sub-topics like `"Waterfall"` or `"JPEG"` |
| **Level 2: Deep Topic & Term Index *(Recommended)*** | 12 chapters + 65 `h2` + 174 `h3` subtopics + 69 `definition-box` terms + `term-table` terms | ~20–30 KB (`javascript/search-index.js`) | Everything above **plus** `"Waterfall"`, `"Alpha testing"`, `"Bezier"`, `"Forward chaining"`, `"JPEG"`, `"Goal Seek"` | Best balance of speed, accuracy, and instant dropdown jump-links straight to the exact `#section` |
| **Level 3: Full-Text Content Search** | Every paragraph, bullet, and table cell across all 12 HTML files | ~100–160 KB (generated JS index) | Any phrase inside notes (e.g., `"cannot read body language"`, `"256 colours"`) | Highest recall, but requires re-running a small build script whenever a chapter is edited |

### What Typing in the Search Bar Will Do (Level 2 / 3)
1. **Live Filtering:** Cards on the page filter down in real time to chapters that match your query (matching chapter number, title, category, or any indexed topic/term).
2. **Dropdown Quick-Results (Level 2 / 3):** Right below the search bar, a clean dropdown lists matching **sub-topic jump links** (e.g., typing `"water"` shows `CH 16 · System Life Cycle → Methods of Software Development (Waterfall Method)`) so one click lands you directly on the right section.
3. **Keyboard Shortcut & Empty State:** Pressing `/` focuses the search bar; `Esc` clears it; non-matching queries show a crisp `"No chapters or topics match..."` message with a **Clear Search** button.

---

## Open Questions Before Coding

> [!IMPORTANT]
> **Please confirm these 2 quick choices so I can start implementing:**
> 1. **Search Level:** **Level 1** (chapter/section names only), **Level 2** *(Recommended — chapters + all `h2`/`h3`/definitions/key terms)*, or **Level 3** (full-text across every bullet/table cell)?
> 2. **Upcoming Chapters (`Ch 18` & `Ch 20`):** Under **`A2 Prac`**, should we show subtle dashed **`Coming soon`** placeholder cards for Ch 18 & Ch 20, or only display the 12 completed chapters?

---

## Categories & Exact Chapter Inventory

### Category 1: `AS` (Chapters 1–9 · 7 chapters)
| Card Badge | Title | Sub-Topic Links (Top 3 Shown on Card) | File |
| :--- | :--- | :--- | :--- |
| `CH 1` | Data Processing &amp; Information | Data &amp; Information · Encryption · Data Processing | [CHAPTER_1.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_1.html) |
| `CH 2` | Hardware &amp; Software | Mainframe &amp; Supercomputers · System Software · User Interfaces | [CHAPTER_2.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_2.html) |
| `CH 3` | Monitoring &amp; Control | Sensors · Actuators · Control Systems | [CHAPTER_3.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_3.html) |
| `CH 5` | eSecurity | Personal Data · Malware | [CHAPTER_5.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_5.html) |
| `CH 6` | The Digital Divide | Types of Digital Divide · Causes · Impacts &amp; Solutions | [CHAPTER_6.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_6.html) |
| `CH 7` | Expert Systems | Components · Forward &amp; Backward Chaining · AI in Social Media | [CHAPTER_7.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_7.html) |
| `CH 9` | Models, Simulations &amp; What-if Analysis | What-if &amp; Goal Seek · Computer Models · Simulations | [CHAPTER_9.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_9.html) |

### Category 2: `A2 Theory` (Chapters 10–16 · 3 chapters)
| Card Badge | Title | Sub-Topic Links (Top 3 Shown on Card) | File |
| :--- | :--- | :--- | :--- |
| `CH 12` | IT in Society | 12.1 Digital Currency · 12.2 Data Mining · 12.3 Social Networking | [CHAPTER_12.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_12.html) |
| `CH 13` | New &amp; Emerging Technology | AI · AR &amp; VR · Robotics &amp; IoT | [CHAPTER_13.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_13.html) |
| `CH 16` | System Life Cycle | Stage 1: Analysis · Development &amp; Testing · Prototyping | [CHAPTER_16.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_16.html) |

### Category 3: `A2 Prac` (Chapters 17–20 · 2 chapters ready, Ch 18 & 20 later)
| Card Badge | Title | Sub-Topic Links (Top 3 Shown on Card) | File |
| :--- | :--- | :--- | :--- |
| `CH 17` | Data Analysis and Visualisation | Data Transformation · Pivot Tables · Dashboards | [CHAPTER_17.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_17.html) |
| `CH 19` | Graphics Creation | Bitmap &amp; Vector · Image File Formats · Nodes | [CHAPTER_19.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_19.html) |

*(Optional: subtle `Coming soon` cards for Ch 18 & Ch 20 pending your confirmation.)*

---

## Proposed Changes

### 1. Homepage Structure
#### [MODIFY] [index.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/index.html)
- **Header:** Only Logo (`Imgs/icons/logo.png`), Title (`IT Theory Notes`), and `Dashboard` link (`active-link` pill pointing to `index.html`).
- **Search & Category Bar (below header):** Full-width centered search input (with instant clear button + dropdown results panel for Level 2/3) and quick category jump pills (`All`, `AS`, `A2 Theory`, `A2 Prac`).
- **Grouped Unit Sections:** `AS`, `A2 Theory`, and `A2 Prac` section headers with chapter counts, each containing a responsive 3-column grid of Version B white cards with left `#1976d2` accent borders, `CH X` badge, bold title, and clickable sub-topic rows that jump straight into the corresponding `#anchor`.
- Fix favicon path (`assets/logo.png` → `Imgs/icons/logo.png`) and footer copyright symbol (`Â©` → `&copy;`).
- Include `<script defer src="javascript/home.js"></script>` (plus `search-index.js` for Level 2/3).

---

### 2. Missing Section Anchor IDs (Minor Surgical Fix)
Currently, 7 `<section class="content">` blocks across older chapters lack an `id` attribute, so sub-topic deep links would fall back to the top of the file:
- [CHAPTER_1.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_1.html) (2 sections: `Data & Information`, `Quality Of Information`)
- [CHAPTER_2.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_2.html) (1 section: `Types of Software`)
- [CHAPTER_3.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_3.html) (2 sections, incl. `Control Systems`)
- [CHAPTER_7.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_7.html) (1 section: `Components of an Expert System`)
- [CHAPTER_9.html](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/CHAPTER_9.html) (1 section: `What-if Analysis and Goal Seek`)

Adding only `id="..."` attributes on those 7 `<section>` tags leaves all chapter content and styling completely untouched while making every sub-topic link exact.

---

### 3. Stylesheets
#### [MODIFY] [main.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/css/main.css)
- Scope all new styles strictly to `.index` so zero chapter-page styles change:
  - Minimal top header (`.header-inner`, `.dashboard-link`)
  - Search bar + dropdown results panel (`.home-search`, `.search-results`, `.search-result-item`)
  - Category filter pills (`.unit-filters`, `.unit-pill.active`)
  - Unit group headings (`.unit-section`, `.unit-heading`, `.unit-count`)
  - Version B cards (`.hub-card` with left blue border accent, `.hub-badge`, `.hub-title`, `.hub-subtopics a` rows with subtle chevron arrows)
  - Optional dashed `.hub-card.coming-soon` style if you want Ch 18 & Ch 20 placeholders

#### [MODIFY] [queries.css](file:///c:/Users/Zephan/OneDrive/Documents/IT_Theory_Webpage/css/queries.css)
- Responsive rules (`<= 960px` → 2 columns; `<= 600px` → 1 column), full-width search bar, wrapped filter pills, and single-line header logo/title scaling.

---

### 4. Client-Side Search & Filtering
#### [NEW] `javascript/home.js`
- Handles live search input, `/` shortcut to focus, `Esc` to clear, category filter pills (`All`, `AS`, `A2 Theory`, `A2 Prac`), empty-state reset, and clickable dropdown jump-results.

#### [NEW] `javascript/search-index.js` *(if Level 2 or Level 3 is chosen)*
- Auto-extracted from the 12 `CHAPTER_*.html` files using a PowerShell script so zero terms are misspelled or omitted, and can be regenerated anytime a new chapter (like Ch 18 or Ch 20) is added.

---

## Verification Plan
### Automated Checks
- Verify every `href` and `#anchor` on `index.html` and in `search-index.js` resolves to an existing file and real `id="..."` in the target chapter HTML.
- Verify HTML tag balance in `index.html` and the 5 chapters that receive missing section `id`s.

### Manual Verification
1. Open `index.html` on desktop (`1280×800`) and mobile (`390×844`) viewports.
2. Confirm the header contains only **Logo**, **IT Theory Notes**, and **Dashboard** on one line, with no study-progress elements anywhere.
3. Test category pills (`All`, `AS`, `A2 Theory`, `A2 Prac`) and search queries matching chapter names, `h2`/`h3` topics, and definitions (plus empty state & clear button).
4. Click sub-topic links from cards and search results to confirm smooth scrolling straight to the right section.
