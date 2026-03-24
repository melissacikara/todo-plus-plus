# TODO++ Feature Roadmap Implementation

Completed March 24, 2026. All five database-powered features from the roadmap have been implemented.

---

## 1. PWA Setup

**Status:** Complete (Vercel deployment deferred — running on localhost)

- `public/manifest.json` — web app manifest with app name, icons, and Android share-target config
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

## 2. Floating Quick-Add + Inbox Section

**Status:** Complete

### Inbox Section
- New top-level section in the `SECTIONS` array (`id: 'inbox'`)
- Spans full width above the AI Course / Jana's Project columns
- Subsection: "Captured Items" — acts as a landing pad for quick thoughts
- Blue accent color to differentiate from the other sections

### Floating Action Button (FAB)
- Fixed-position "+" button in the bottom-right corner
- Opens a quick-capture overlay with a single text input
- Type a thought, hit **Enter** — task is saved to Inbox in Supabase instantly
- **Esc** or click the FAB again to close

### Move-to-Section
- Inbox tasks have a **➜** (move) button that appears on hover
- Click it to see a dropdown of all available sections/subsections
- Selecting one updates `section_id` and `subsection_id` in Supabase and re-renders

### Keyboard Shortcuts
- **N** — toggle the quick-add overlay from anywhere
- **Esc** — close quick-add or detail panel

### Share Target (PWA)
- When installed as a PWA on Android, the app can receive shared text/URLs
- Shared content lands in the Inbox automatically

---

## 3. Subtasks (Nested Checklists)

**Status:** Complete

### Database
- New `subtasks` table in Supabase:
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

## 4. Task Detail Panel

**Status:** Complete

### Database
- New `task_notes` table in Supabase:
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
  - **Subtasks section** — full checklist with add/toggle/delete (same as inline but in the panel context)
  - **Notes section** — timestamped list of attached notes with auto-linked URLs; delete button per note
  - **Add Note form** — "Add a note, link, or reference..." input
  - **Quick Edit** — text, date (with NLP), and priority fields with a Save button
- Click the overlay backdrop or the **Close ×** button to dismiss
- All changes persist to Supabase immediately

### Auto-Linked URLs
- The `linkify()` function is now applied to task descriptions, task notes, and section notes
- URLs become clickable links that open in a new tab

---

## 5. Natural Language Date Parsing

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

## File Changes Summary

| File | Change |
|---|---|
| `index.html` | All CSS, HTML, and JS for the five features |
| `public/manifest.json` | PWA web app manifest |
| `public/sw.js` | Service worker |
| `public/icon-192.png` | PWA icon (192×192) |
| `public/icon-512.png` | PWA icon (512×512) |
| `generate-icons.js` | Node script to regenerate icons |
| `vercel.json` | Vercel deployment config |
| `.gitignore` | Added `.vercel/` |

### Supabase Schema Changes
- `subtasks` table created with FK to `tasks`, RLS enabled
- `task_notes` table created with FK to `tasks`, RLS enabled
- Both tables cascade-delete when the parent task is removed

---

## Running Locally

```bash
cd ai-course-builds/todo-plus-plus
npm install
npx vite
```

App runs at `http://localhost:5173` (or next available port).
