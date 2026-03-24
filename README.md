# TODO++

A personal task and note manager for AI course work and projects. Single-page app with a neon cyber aesthetic, backed by a Supabase database.

## Sections

- **AI Course** — Questions, assignments, and notes
- **Jana's System Project** — Questions for Jana and project notes

Tasks have checkboxes and count toward the progress bar. Notes are free-form entries for capturing references, reminders, and ideas — they don't count toward progress.

## Features

- Side-by-side section panels with color-coded accents
- Due dates with natural language input (`tomorrow`, `friday`, `in 3 days`, `next week`)
- Priority levels (normal / urgent)
- Subtasks — nested checklists under any task
- Task detail panel — click a task to see subtasks, attached notes, and quick-edit controls
- Task notes — attach timestamped notes, links, and references to any task
- Auto-linked URLs in task descriptions and notes
- Google Calendar integration (optional, requires setup)
- Streak tracker and weekly schedule view
- Confetti + hype coach messages on task completion
- Dark / light theme toggle
- Cursor-reactive neon glow effect
- Installable as a PWA (manifest + service worker included)

## Tech Stack

- Vanilla HTML / CSS / JavaScript (single `index.html`)
- [Vite](https://vitejs.dev/) for dev server and builds
- [Supabase](https://supabase.com/) (Postgres) for persistent data storage
- Google Fonts (Outfit, Space Mono)

## Database

All data is stored in Supabase with three tables:

| Table | Purpose |
|---|---|
| `tasks` | Main tasks and section notes |
| `subtasks` | Nested checklist items (FK → tasks) |
| `task_notes` | Attached notes/references per task (FK → tasks) |

Row Level Security is enabled on all tables. Both `subtasks` and `task_notes` cascade-delete when the parent task is removed.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- A [Supabase](https://supabase.com/) project with the tables above

### Install & Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

Static files are output to `dist/`.

### Deploy (optional)

A `vercel.json` is included. To deploy:

```bash
npx vercel
```
