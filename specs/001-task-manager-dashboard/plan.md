# Implementation Plan: React Task Manager with Dashboard

**Branch**: `001-task-manager-dashboard` | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-task-manager-dashboard/spec.md`

**Note**: This plan guides the implementation of a modern React Task Manager with local persistence, modular components, and no automated test requirements.

## Summary

**Primary Goal**: Build a beginner-friendly React Task Manager application with a Dashboard as the central hub, displaying task summaries, progress metrics, and full CRUD operations (create, read, edit, delete tasks). All data persists locally using browser localStorage; no backend or database required.

**Technical Approach**: 
- Modular React component architecture with small, readable components (≤150 LOC per component per constitution)
- React Hooks-based functional components and Context API for state management
- CSS Modules for component-scoped styling without global CSS
- Browser localStorage API for persistent local storage with JSON export/import capability
- Dashboard-first UI: dashboard is the primary interface showing all tasks and metrics at a glance
- Manual testing workflow; no automated test pipeline required

## Technical Context

**Language/Version**: JavaScript (ES6+), React 18+

**Primary Dependencies**: 
- React 18+ (Hooks: useState, useEffect, useContext, useCallback)
- CSS Modules or styled-components for component styling
- Native browser APIs: localStorage, Date API, FileReader/Blob for JSON export/import

**Storage**: Browser localStorage (JSON serialization) + optional IndexedDB for large datasets (>50MB)

**Testing**: Manual testing via UI; no automated test framework required (per constitution Principle III)

**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge) with ES6+ and localStorage support

**Project Type**: Single-page React web application (frontend-only, no backend)

**Performance Goals**:
- Dashboard render time: <1 second (even with 100+ tasks)
- Search/filter response: <500ms (perceived instant)
- Task creation/edit/delete actions: <500ms each
- localStorage I/O: <100ms per operation
- Component readability: reviewable by beginners in 2–3 minutes (per constitution Principle I)

**Constraints**:
- Offline-capable: 100% functionality without internet
- No server backend, no authentication, no database
- Local data only; no cross-device sync
- Max 100+ tasks supported efficiently
- All features built into single React application (no micro-frontends)

**Scale/Scope**:
- Single user, 1 application instance
- Up to 100+ tasks per user (practical limit)
- 7 user stories (P1–P3 prioritized)
- 17 functional requirements
- Est. 15–25 React components, 3–5 custom hooks, 1–2 utility modules

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Principle I: Component Modularity & Readability** ✅ PASS
- Plan enforces ≤150 LOC per component
- Single-responsibility components clearly scoped
- No nested function definitions; extract to separate components
- Naming convention clear (e.g., TaskCard, Dashboard, TaskInput)
- Aligns with beginner-friendly target

**Principle II: Local-First Data Persistence** ✅ PASS
- All data stored in localStorage (browser API)
- Persist on every create/edit/delete/status-change action
- JSON export/import feature included for backup/portability
- Schema versioning for future migrations
- No database, no server calls
- Aligns with tech stack specification

**Principle III: No Automated Test Requirements** ✅ PASS
- Tests not part of build pipeline or CI/CD gate
- Manual testing via UI is primary validation method
- No test framework dependency (pytest, Jest, etc.)
- Code review focuses on readability and logic clarity
- Aligns with testing specification

**Principle IV: Dashboard as Central Hub** ✅ PASS
- Dashboard is primary entry point (App.jsx → Dashboard)
- Summary cards show total/completed/pending/due-soon at a glance
- All task actions accessible from Dashboard (create, edit, delete, toggle)
- Filtering/sorting available on Dashboard
- Sub-components don't hide features behind multiple clicks
- Render performance <1 second (per constraint)

**Post-Phase 1 Re-evaluation**: Re-check these gates after data model and component contracts are finalized.

## Project Structure

### Documentation (this feature)

```text
specs/001-task-manager-dashboard/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (resolved all technical decisions)
├── data-model.md        # Phase 1 output (entity definitions, schema)
├── quickstart.md        # Phase 1 output (validation scenarios, setup guide)
├── contracts/           # Phase 1 output (UI component contracts)
│   ├── SummaryCards.md
│   ├── TaskCard.md
│   ├── TaskForm.md
│   ├── Dashboard.md
│   ├── TaskList.md
│   └── FilterControls.md
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Dashboard.module.css
│   │   ├── SummaryCards/
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── SummaryCard.module.css
│   │   │   ├── SummaryCards.jsx
│   │   │   └── SummaryCards.module.css
│   │   ├── ProgressBar/
│   │   │   ├── ProgressBar.jsx
│   │   │   └── ProgressBar.module.css
│   │   ├── FilterControls/
│   │   │   ├── FilterControls.jsx
│   │   │   └── FilterControls.module.css
│   │   ├── TaskForm/
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskForm.module.css
│   │   │   └── TaskModal.jsx
│   │   ├── TaskList/
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskList.module.css
│   │   ├── TaskCard/
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskCard.module.css
│   │   ├── SearchBox/
│   │   │   ├── SearchBox.jsx
│   │   │   └── SearchBox.module.css
│   │   └── EmptyState/
│   │       ├── EmptyState.jsx
│   │       └── EmptyState.module.css
│   ├── hooks/
│   │   ├── useTaskManager.js
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── taskHelpers.js
│   │   ├── dateHelpers.js
│   │   ├── storageHelpers.js
│   │   └── jsonImportExport.js
│   ├── context/
│   │   └── TaskContext.js
│   ├── App.jsx
│   ├── App.module.css
│   └── index.jsx
├── package.json
└── README.md
```

**Structure Decision**: Web application frontend structure with clear component hierarchy. All UI components isolated in `components/` with scoped CSS Modules. Custom hooks in `hooks/` for reusable logic (task CRUD, localStorage). Utility functions in `utils/` for helpers (date formatting, JSON export/import, storage). React Context in `context/` for global task state management. This structure aligns with constitution Principle I (modularity) and best practices for React applications.

## Complexity Tracking

> Constitution gates all PASSED. No violations requiring justification.

---

## Phase 0: Research & Technical Decisions

**All technical decisions resolved; no NEEDS CLARIFICATION markers in Technical Context.**

### Research Summary

**React & Hooks**: React 18+ with functional components is industry standard for modern React development. Hooks (useState, useEffect, useContext, useCallback) provide simplified state and lifecycle management without class components.

**State Management**: React Context API + custom hooks chosen over Redux/Zustand for simplicity. Context eliminates boilerplate for single-user, local-storage-based app. useTaskManager hook encapsulates all CRUD logic and localStorage synchronization.

**localStorage vs IndexedDB**: localStorage chosen as primary storage for <100 tasks. Simple JSON serialization, synchronous API, sufficient quota (~5-10MB per domain). IndexedDB deferred as future optimization if >50MB needed.

**CSS Styling**: CSS Modules chosen over global CSS for component encapsulation (aligns with Principle I). No CSS reset or framework-level styles required; components self-contained. Styled-components acceptable as alternative if team preference.

**Component Sizing**: Enforce ≤150 LOC per component (including JSX and styling imports). TaskCard, TaskForm, SummaryCard examples: 60-120 LOC each. Dashboard may reach 100-150 LOC if includes filtering logic (or extract to separate filter component).

**Testing**: Manual testing via UI. No Jest, Vitest, or Cypress in pipeline. If developers add tests locally, use testing-library/react and run with `npm test` (not in CI/CD gate).

**Performance**: React.memo on task list items for re-render optimization. useCallback for event handlers. Lazy loading deferred for future (Suspense, React.lazy) if needed beyond 100 tasks.

---

## Phase 1: Design & Contracts

### Generated Artifacts

**Phase 1 Output Completed** ✅

1. **[data-model.md](data-model.md)** — Complete data schema for Task entity
   - Task fields, validation rules, state transitions
   - Tasks collection structure with schema versioning
   - Filter/search logic with AND combination
   - localStorage key and persistence triggers
   - Export/import JSON format specifications
   - Future extension points (relationships, timezone handling)

2. **Component Contracts** (in `contracts/` directory)
   - [Dashboard.md](contracts/Dashboard.md) — Primary container, orchestrates all interactions
   - [SummaryCards.md](contracts/SummaryCards.md) — Four metric cards (Total, Completed, Pending, Due Soon)
   - [TaskCard.md](contracts/TaskCard.md) — Single task display with edit/delete/toggle actions
   - [TaskForm.md](contracts/TaskForm.md) — Task creation/edit form with validation
   - [FilterControls.md](contracts/FilterControls.md) — Status/priority filters, export/import, create button
   - **ProgressBar** (in FilterControls.md) — Completion progress display

3. **[quickstart.md](quickstart.md)** — End-to-end validation guide
   - Setup prerequisites and project structure
   - 8 validation scenarios covering all major features
   - Component contract validation checklist
   - localStorage verification procedures
   - Performance and accessibility checks
   - Completion criteria

---

## Constitution Check (Post-Phase 1)

**Re-evaluation after design phase**:

**Principle I: Component Modularity & Readability** ✅ PASS
- Component contracts enforce ≤150 LOC per component
- Component responsibilities clearly defined (single concern each)
- Example component sizes: SummaryCard (50-80 LOC), TaskCard (80-120 LOC), TaskForm (100-150 LOC)
- No implementation details yet, so readability assessment deferred to code review phase

**Principle II: Local-First Data Persistence** ✅ PASS
- data-model.md specifies localStorage as primary storage (see "Application State" section)
- Persistence triggered on every create/edit/delete/status-change (see "Persistence Triggers")
- JSON export/import feature designed in data-model.md for backup/portability
- Schema versioning included for future migrations
- No database, no server calls
- **No violations or simplifications needed**

**Principle III: No Automated Test Requirements** ✅ PASS
- quickstart.md defines manual testing scenarios (Scenario 1-8)
- Component contracts specify success criteria testable via UI (not via unit tests)
- No testing framework in Technical Context
- Validation approach: manual testing + visual inspection
- **No violations or simplifications needed**

**Principle IV: Dashboard as Central Hub** ✅ PASS
- Dashboard contract (contracts/Dashboard.md) defines it as root component and primary interface
- All task actions (create, edit, delete, toggle) orchestrated from Dashboard
- Summary cards, progress bar, filters all visible on Dashboard (no multiple clicks to access)
- Performance target: <1 second render with 100+ tasks (per Performance Goals)
- Sub-components (SummaryCards, TaskForm, FilterControls) are leaf nodes, not hidden features
- **No violations or simplifications needed**

**Final Status**: ✅ **ALL GATES PASS** — Design aligns with constitution. Ready for Phase 2 (task generation).

---

## Implementation Readiness

The design is complete and actionable. Phase 2 (task generation via `/speckit-tasks`) should produce:

- Detailed task breakdown with dependencies
- Component-by-component implementation tasks
- Custom hook implementation tasks (useTaskManager, useLocalStorage)
- Utility function tasks (dateHelpers, storageHelpers, jsonImportExport)
- Styling and responsive design tasks
- Manual testing task (validate against quickstart.md scenarios)

---

## Notes

- **Build tool**: No specific tool mandated. CRA, Vite, or manual webpack acceptable.
- **CSS approach**: CSS Modules chosen for component scope; styled-components acceptable alternative.
- **Styling details**: Not specified in this plan; deferred to implementation task.
- **Responsive design**: Not explicitly required in spec, but good practice for modern React apps.
- **Accessibility**: WCAG 2.1 AA recommended (best practice); specific a11y tasks may be added in Phase 2.
- **Browser support**: Modern browsers only (ES6+, localStorage, Fetch API); IE 11 not supported.
- **Future enhancements** (out of scope for v1):
  - Keyboard shortcuts
  - Task templates/duplication
  - Recurring tasks
  - Task descriptions with Markdown
  - Multi-user sync via backend
  - Mobile app versions (native iOS/Android)
  - Dark mode theme

