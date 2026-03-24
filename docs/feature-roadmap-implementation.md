# TODO++ Feature Roadmap Implementation

Completed March 24, 2026.

---

## 1. PWA Setup

**Status:** Complete (Vercel deployment deferred — running on localhost)

- `public/manifest.json` — web app manifest with app name and icons
- `public/sw.js` — service worker with network-first caching (falls back to cache when offline)
- `public/icon-192.png` and `public/icon-512.png` — generated app icons
- `generate-icons.js` — Node script using the `canvas` package to regenerate icons
- `vercel.json` — ready for deployment when needed (`npx vercel` to deploy)
- PWA meta tags added to `index.html`: theme-color, apple-mobile-web-app-capable, apple-touch-icon

**To deploy later:**
```bash
npx vercel
```

---

## 2. Subtasks (Nested Checklists)

**Status:** Complete

### Database
- `subtasks` table in Supabase:
  - `id` (TEXT, PK)
  - `task_id` (TEXT, FK → tasks.id, CASCADE delete)
  - `text` (TEXT)
  - `done` (BOOLEAN)
  - `position` (INTEGER)
  - `created_at` (BIGINT)
- Row Level Security enabled with full-access policy
- Index on `task_id` for fast lookups

### Data Layer
- `subtasksCache` — in-memory map of `task_id → subtask[]`
- `dbLoadSubtasks()` — loads all subtasks on app init
- `dbInsertSubtask()`, `dbUpdateSubtask()`, `dbDeleteSubtask()` — CRUD operations

### UI
- Each task shows a collapsible **"X/Y steps"** toggle below the task text
- Expanding reveals a nested checklist with:
  - Mini checkboxes for each subtask
  - Delete (×) button on hover
  - Inline "Add step..." form at the bottom
- Subtask completion updates Supabase in real time

---

## 3. Task Detail Panel

**Status:** Complete

### Database
- `task_notes` table in Supabase:
  - `id` (TEXT, PK)
  - `task_id` (TEXT, FK → tasks.id, CASCADE delete)
  - `content` (TEXT)
  - `created_at` (BIGINT)
- Row Level Security enabled with full-access policy
- Index on `task_id` for fast lookups

### Data Layer
- `taskNotesCache` — in-memory map of `task_id → note[]`
- `dbLoadTaskNotes()` — loads all notes on app init
- `dbInsertTaskNote()`, `dbDeleteTaskNote()` — CRUD operations

### UI
- **Click any task text** to open a slide-out panel from the right edge
- Panel contents:
  - **Title** — task text with auto-linked URLs
  - **Meta pills** — section, priority (urgent), due date, time, done status
  - **Subtasks section** — full checklist with add/toggle/delete
  - **Notes section** — timestamped list of attached notes with auto-linked URLs; delete button per note
  - **Add Note form** — "Add a note, link, or reference..." input
  - **Quick Edit** — text, date (with NLP), and priority fields with a Save button
- Click the overlay backdrop or the **Close ×** button to dismiss
- All changes persist to Supabase immediately

### Auto-Linked URLs
- The `linkify()` function is applied to task descriptions, task notes, and section notes
- URLs become clickable links that open in a new tab

---

## 4. Natural Language Date Parsing

**Status:** Complete

### Supported Formats
| Input | Resolves To |
|---|---|
| `today` | Current date |
| `tomorrow`, `tmr`, `tmrw` | Next day |
| `yesterday` | Previous day |
| `monday`, `tue`, `fri`, etc. | Next occurrence of that weekday |
| `next monday`, `next fri`, etc. | Same as above |
| `next week` | Next Monday |
| `in 3 days` | 3 days from now |
| `in 2 weeks` | 14 days from now |
| `2026-04-01` | Passed through as-is |

### Implementation
- `parseNaturalDate(input)` function handles all parsing and returns a `YYYY-MM-DD` string
- Applied to:
  - **Inline add forms** — the date field placeholder says "Date: today, fri..."
  - **Edit forms** — when editing an existing task inline
  - **Detail panel** — the quick-edit date field
- On blur, resolved dates display in a friendly format (e.g., "Fri, Mar 28") and the input border turns green

---

## Supabase Schema

Three tables, all with Row Level Security enabled:

| Table | Purpose | Cascade |
|---|---|---|
| `tasks` | Main tasks and section notes | — |
| `subtasks` | Nested checklist items per task | Deletes when parent task is removed |
| `task_notes` | Attached notes/references per task | Deletes when parent task is removed |

---

## Running Locally

```bash
cd ai-course-builds/todo-plus-plus
npm install
npm run dev
```

App runs at `http://localhost:5173` (or next available port).
