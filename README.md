# ClueClinic — Daily Symptom Mystery

**ClueClinic** is a standalone, zero-backend daily medical symptom-guessing puzzle game designed for a broad audience—from younger students (~10+) aspiring to go into medicine to high school/college learners and medical students.

Players receive a progressive set of clinical clues and have up to **6 guesses** to identify the underlying condition. Each guess unlocks the next clue and returns attribute-guided differential feedback across **Body System**, **Cause Type**, **Contagious?**, and **Shared Symptoms**, followed by a post-case **Doctor's Note** debrief.

---

## Key Features

- **Three Progressive Difficulty Tiers (162 Curated Conditions):**
  - **Easy · Younger Students (36 conditions):** Plain-language, age-appropriate cases with inline term explanations.
  - **Medium · High School & College (54 conditions):** Biology and primary-care conditions with richer symptom profiles.
  - **Hard · Medical Students (72 conditions):** Board-style clinical vignettes with exam findings, labs/imaging, and pathophysiology.
- **Zero-Backend, Standalone Playability:** Classic `<script defer>` UMD modules—works directly over `file://` or any static HTTP server with no build step or external CDN dependencies.
- **Independent Daily & Practice Modes:** Separate deterministic daily puzzles and isolated stats/streaks per difficulty tier, plus a Practice mode for unlimited replay.
- **Junior Clinic Lab Theme:** Soft, tactile medical clipboard aesthetic with responsive desktop (`>= 900px`) and mobile (`390x844`) layouts, custom inline SVGs, and WCAG AA contrast.

---

## Quick Start

### Option 1: Open Directly in Your Browser
Open `index.html` directly via `file://`, or from Terminal on macOS:
```sh
open "/Users/shylayadav/med game/index.html"
```

### Option 2: Run a Local Static Server
```sh
python3 -m http.server 8000 --directory "/Users/shylayadav/med game"
```
Then visit [http://localhost:8000](http://localhost:8000).

### Useful URL Parameters
- `?date=YYYY-MM-DD` — Load a specific day's daily puzzle (e.g., `?date=2026-12-20`).
- `?case=<id>` — Launch a specific condition directly in **Practice** mode.

---

## System Design

### Architectural Goals
1. **Offline-First & Zero Dependencies:** Every runtime script, style, icon, and dataset ships locally so the app runs reliably without a backend, bundler, or network access.
2. **Pure Engine Separation:** Game rules, deterministic daily selection, search ranking, and attribute comparison live in pure UMD modules (`src/engine/`) with zero DOM coupling, enabling fast Node unit testing.
3. **Strict Tier Isolation:** Condition banks, daily rotation seeds, saved rounds, and player statistics are isolated per difficulty (`easy`, `medium`, `hard`).

### High-Level Architecture

```mermaid
flowchart TD
    subgraph UI["Presentation & UI Layer"]
        HTML["index.html"]
        CSS["styles/main.css"]
        APP["src/ui/app.js"]
        STORE["src/ui/storage.js"]
    end

    subgraph Engine["Pure Game Engine (UMD)"]
        DAILY["src/engine/daily.js"]
        GAME["src/engine/game.js"]
    end

    subgraph Data["Curated Condition Banks"]
        EASY["src/data/conditions.js (36 Easy)"]
        MED["src/data/conditions-medium.js (54 Medium)"]
        HARD["src/data/conditions-hard.js (72 Hard)"]
    end

    HTML --> CSS
    HTML --> Data
    HTML --> Engine
    HTML --> APP
    APP --> GAME
    APP --> DAILY
    APP --> STORE
    GAME --> Data
    DAILY --> Data
    STORE --> LS["Browser localStorage"]
```

### Core Game Loop & Data Flow

```mermaid
sequenceDiagram
    participant U as Player
    participant A as app.js (UI Controller)
    participant D as daily.js (Scheduler)
    participant G as game.js (Engine)
    participant S as storage.js (localStorage)

    U->>A: Open app / switch difficulty
    A->>D: getDailyCase(dateKey, difficulty)
    D-->>A: Deterministic target condition
    A->>S: Load saved round & stats for tier
    S-->>A: Round state (or new round with Clue 1)

    loop Up to 6 attempts while playing
        U->>A: Type query / select condition
        A->>G: searchConditions(query, difficulty, guessedIds)
        G-->>A: Ranked candidate matches
        U->>A: Submit guess (or Unlock Next Clue)
        A->>G: submitGuess(state, target, guessId)
        G-->>A: Updated state + differential feedback + next clue
        A->>S: Persist daily round state
        A-->>U: Render clue & feedback pills
    end

    Note over A,S: On Win or Loss (6 guesses used)
    A->>G: updateStatsAfterRound() + buildShareText()
    A->>S: Save per-difficulty stats & streak
    A-->>U: Render Doctor's Note debrief & outcome actions
```

### Module Responsibilities

| Layer | File | Responsibility |
| --- | --- | --- |
| **Data** | `src/data/conditions.js` | Shared taxonomies (`BODY_SYSTEMS`, `CAUSE_TYPES`, `SYMPTOM_TAGS`), Easy bank (36 conditions), and dataset validation helpers. |
| **Data** | `src/data/conditions-medium.js` | Medium bank (54 high-school/college conditions). |
| **Data** | `src/data/conditions-hard.js` | Hard bank (72 medical-school/clerkship conditions). |
| **Engine** | `src/engine/daily.js` | Deterministic local-date key parsing, daily case rotation seeded per difficulty, and Practice case lookup. |
| **Engine** | `src/engine/game.js` | Round initialization, `submitGuess`, `skipForClue`, `compareConditionAttributes`, `searchConditions`, `updateStatsAfterRound`, and `buildShareText`. |
| **UI** | `src/ui/storage.js` | Safe `localStorage` persistence with graceful fallback for restricted browsing contexts; keeps v2 per-difficulty state isolated. |
| **UI** | `src/ui/app.js` | DOM controller managing difficulty tabs, Daily/Practice switching, combobox autocomplete, body-system browse drawer, modals, and rendering. |
| **Shell** | `index.html`, `styles/main.css` | Accessible markup (`data-testid` hooks, ARIA roles), inline SVGs, and responsive design tokens. |

### Data Model & Condition Schema

Each tier strictly increases in bank size (`36 < 54 < 72`) and clinical complexity. Every condition entry includes:
- `id` — unique slug identifier
- `name` / `aliases` — canonical diagnosis name and searchable alternate names
- `bodySystem` — one of 7 `BODY_SYSTEMS`
- `causeType` — one of 6 `CAUSE_TYPES`
- `contagious` — boolean
- `symptomTags` — normalized tags from `SYMPTOM_TAGS` for differential matching
- `patientContext` — opening scenario framing
- `clues` — 5 progressive clues revealed from turn 1 through turn 5
- `explanation`, `takeawayFact`, `careNote` — post-case Doctor's Note debrief content

### Client-Side Persistence Schema

State is stored in `localStorage` under versioned, per-difficulty keys:
- `clueclinic_difficulty_v1` — last selected difficulty (`easy`, `medium`, or `hard`).
- `clueclinic_daily_rounds_v2` — daily round progress keyed by difficulty and `YYYY-MM-DD` date.
- `clueclinic_stats_v2` — independent stats (played, wins, current/max streak, guess distribution) per difficulty.

---

## Testing & Verification

Run the full automated suite from `/Users/shylayadav/med game` (see `package.json`):

```sh
# Run unit, dataset, and headless browser E2E tests
npm test

# Unit & dataset integrity tests only (Node test runner)
npm run test:unit

# Headless Chromium E2E test only (file:// desktop 1440x900 & mobile 390x844)
npm run test:e2e
```

- `tests/dataset.test.js` — Validates schema completeness, strict bank size progression (`36 < 54 < 72`), taxonomy coverage, and self-spoiler checks.
- `tests/engine.test.js` — Verifies deterministic daily selection, attribute matching, clue progression, search ranking, and isolated stats/streak updates.
- `tests/e2e.test.js` — Drives the standalone `file://` app in headless Chromium across all three difficulties and desktop/mobile viewports with zero console/page/network errors.

---

## Project Structure

```text
/Users/shylayadav/med game
├── index.html                  # App shell, modals, and classic script loader
├── package.json                # Test scripts & playwright-core devDependency
├── styles/
│   └── main.css                # Junior Clinic Lab design tokens & responsive layout
├── src/
│   ├── data/
│   │   ├── conditions.js       # Taxonomies + Easy bank (36)
│   │   ├── conditions-medium.js# Medium bank (54)
│   │   └── conditions-hard.js  # Hard bank (72)
│   ├── engine/
│   │   ├── daily.js            # Deterministic daily & practice case selection
│   │   └── game.js             # Pure game rules, search, matching, stats, share text
│   └── ui/
│       ├── app.js              # DOM controller & event wiring
│       └── storage.js          # Versioned per-difficulty localStorage adapter
├── tests/
│   ├── dataset.test.js
│   ├── engine.test.js
│   └── e2e.test.js
└── docs/
    └── RESEARCH.md             # Game-style & educational mechanics research notes
```
