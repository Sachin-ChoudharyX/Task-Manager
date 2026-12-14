# Taskflow — React Task Manager

A modern, beginner-friendly React Task Manager with a Dashboard, built with **React**, **Vite**, **CSS Modules**, and browser **`localStorage`**—with no backend, no database, and no automated test suite.

## Quick Start

### Prerequisites
- **Node.js 16+** and **npm**

### Run Locally

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

### Build and Preview Production Bundle

```bash
cd frontend
npm run build
npm run preview
```

---

## Features

- **Dashboard Hub:** Central workspace with summary cards, progress tracking, filters, and task actions.
- **Full Task CRUD:** Create, edit, toggle complete/pending status, and delete tasks.
- **Dashboard Metrics:** Summary counts for total, completed, pending, and due-soon tasks, plus a visual completion progress bar.
- **Search & Filtering:** Case-insensitive search across title and description, combined with status (`All`, `Pending`, `Completed`) and priority (`All`, `High`, `Medium`, `Low`) filters.
- **Due Dates & Priorities:** Set optional due dates (with overdue highlighting for pending tasks) and priority levels (`High`, `Medium`, `Low`).
- **Local Persistence & JSON Backup:** Automatic saving to browser `localStorage` under `taskflow_tasks`, plus JSON export and import (deduplicating matching task IDs on import).

---

## Project Structure

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskCard.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── FilterControls.jsx
│   │   ├── ProgressBar.jsx
│   │   └── *.module.css
│   ├── hooks/
│   │   ├── useTaskManager.js
│   │   └── useLocalStorage.js
│   ├── context/
│   │   └── TaskContext.jsx
│   ├── utils/
│   │   ├── taskHelpers.js
│   │   └── importExport.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---
## Spec Kit Workflow

1. **Initialize in Project Root (Terminal)**
   ```bash
   specify init --here --ai copilot
   ```

2. **Define Constitution (Copilot Chat)**
   ```text
   /speckit.constitution Create a beginner-friendly constitution for a React Task Manager with a Dashboard. Keep components small and modular, persist data locally in browser storage with JSON export/import, use no backend or database, and include no automated tests.
   ```

3. **Specify Requirements (Copilot Chat — No Code Yet)**
   ```text
   /speckit.specify Create a React Task Manager with a Dashboard view, summary cards, progress bar, search and status/priority filters, and full task CRUD (create, edit, complete/toggle, delete) with local persistence and no automated tests. Do not write code yet.
   ```

4. **Create Technical Plan (Copilot Chat)**
   ```text
   /speckit.plan Plan the React frontend inside frontend/ using CSS Modules, localStorage persistence, JSON export/import, no backend or database, and no automated tests.
   ```

5. **Generate Tasks (Copilot Chat)**
   ```text
   /speckit.tasks Break the approved plan into ordered implementation tasks for frontend/ with no automated tests.
   ```

6. **Implement App (Copilot Chat)**
   ```text
   /speckit.implement
   ```