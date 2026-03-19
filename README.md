# TODO++

A personalized todo tracker and notes app for AI course work and projects. Built as a local-first single-page app with a neon cyber aesthetic.

## Sections

- **AI Course** — Questions, assignments, and notes for the AI course
- **Jana's System Project** — Questions for Jana and project notes

Tasks have checkboxes and count toward your progress bar. Notes are free-form entries for capturing book recommendations, things to remember, and reference material — they don't count toward progress.

## Features

- Section-based organization with side-by-side panels
- Todo items with checkboxes + free-form notes sections
- Hype coach toast messages on task completion
- Cursor-reactive neon glow effect
- Dark / light theme toggle (preference saved)
- All data persisted to `localStorage` — zero setup, no accounts
- Animated gradients, tilt hover effects, playful micro-interactions

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)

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

Static files are output to `dist/`. You can serve them with:

```bash
npm run preview
```

## Tech Stack

- Vanilla HTML / CSS / JavaScript (no framework)
- [Vite](https://vitejs.dev/) for dev server and builds
- Google Fonts (Outfit, Space Mono)

## Data Storage

All tasks and notes are stored in the browser's `localStorage` under the key `ai-course-todos-v2`. Theme preference is stored under `ai-todo-theme`. No data leaves your machine.
