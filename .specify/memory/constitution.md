<!-- 
SYNC IMPACT REPORT (Draft)
Version: 1.0.0 (NEW - Initial Constitution)
Date: 2026-11-30
Changes:
- Initial constitution created for React Task Manager project
- 4 Core Principles established focusing on beginner-friendly development
- Architecture section defining component modularity
- Local storage approach (no database requirement)
- Governance section with amendment procedures
- Explicit NO automated tests policy per project requirements
-->

# Taskflow Constitution

A governance document for the Taskflow React Task Manager project, emphasizing beginner-friendly development with small, modular, and readable components.

## Core Principles

### I. Component Modularity & Readability

Every component MUST be small and focused on a single responsibility. Components MUST be readable by developers new to the codebase within 2–3 minutes of review.

**Non-negotiable rules:**
- Max 100–150 lines per component (including JSX and styling)
- Clear, descriptive component names (e.g., `TaskCard`, `TaskInput`, not `Item` or `Form`)
- Props documented with inline comments if non-obvious
- No nested function definitions within render; extract to separate components if complexity arises
- One feature/concern per file

**Rationale:** Beginner developers learn faster with small, focused code. Readability reduces cognitive load and onboarding friction. Small components are easier to test, reuse, and maintain.

### II. Local-First Data Persistence

Tasks MUST persist locally using browser APIs (localStorage, IndexedDB) with no server or database dependency.

**Non-negotiable rules:**
- Persist task state to localStorage or IndexedDB on every meaningful change
- Include a data export/import feature for backup and portability
- Implement basic data schema versioning for future migrations
- No authentication, server calls, or external database integrations without explicit amendment

**Rationale:** Local storage removes deployment friction for beginners. No backend complexity means faster learning curve and simpler architecture. Users own their data fully.

### III. No Automated Test Requirements

Automated tests are optional. Code quality relies on manual review, simplicity, and component isolation.

**Non-negotiable rules:**
- Tests MUST NOT be part of the build pipeline or CI/CD gate
- Manual testing via the UI is the primary validation method
- If a developer chooses to write tests, they MUST be runnable locally but never enforced
- Code review focuses on readability, logic clarity, and adherence to principle I (modularity)

**Rationale:** Beginner projects benefit from rapid iteration without test overhead. Principle I (small, readable components) makes manual verification feasible. Tests can be added later without architectural rework.

### IV. Dashboard as Central Hub

The Dashboard component MUST be the primary entry point and display the application state at a glance.

**Non-negotiable rules:**
- Dashboard shows all active tasks, counts, and quick-action buttons
- No Dashboard sub-features hidden behind multiple clicks; show summary stats within 1 click
- Dashboard MUST render in under 1 second even with 100+ tasks (optimize with React.memo or list virtualization if needed)
- Task filtering/sorting available directly on Dashboard

**Rationale:** Beginners need visible feedback. A well-organized dashboard makes the app intuitive and reinforces correct usage patterns.

## Architecture & Technical Constraints

**Technology Stack:**
- React 18+ (Hooks-based)
- CSS Modules or styled-components for component styles (no global CSS)
- localStorage (or IndexedDB for large datasets >50MB)
- No build tool constraints; CRA, Vite, or manual webpack acceptable

**Folder Structure Recommendation (not enforced, guidance only):**
```
src/
├── components/
│   ├── Dashboard/
│   │   ├── Dashboard.jsx
│   │   └── Dashboard.module.css
│   ├── TaskCard/
│   ├── TaskInput/
│   └── ...
├── hooks/
│   ├── useTaskManager.js
│   └── useLocalStorage.js
├── utils/
│   └── taskHelpers.js
└── App.jsx
```

**State Management:**
- React Context API or simple useState sufficient; no Redux/Zustand unless added by explicit amendment
- Custom hook (`useTaskManager`) recommended to encapsulate task CRUD and persistence logic

**Styling:**
- CSS Modules or inline styled-components preferred for component encapsulation
- No CSS reset or framework-level styles enforced; components self-contained

## Development Workflow

**Code Review Focus:**
1. Does the component adhere to Principle I (modularity, ≤150 LOC, readable)?
2. Does the feature persist correctly to localStorage?
3. Is the Dashboard updated to reflect changes?
4. Are prop names and function names self-documenting?

**Manual Testing Checklist (per PR):**
- Reload page; task state persists ✓
- Add, edit, delete tasks; Dashboard updates ✓
- Export/import tasks works ✓
- Component renders in reasonable time ✓

**Documentation:**
- README MUST include: "How to run," "How to persist tasks," "How to extend a component"
- Each component file MUST have a 1–2 line JSDoc explaining purpose
- No other documentation required unless explicitly requested

## Governance

**Amendments:**
- Constitution amendments MUST be reviewed and approved via PR discussion
- All project maintainers MUST agree on major changes (Principles I–IV)
- Amendments to this constitution MUST update `constitution.md` and reference the rationale in the PR description

**Compliance Review:**
- Weekly review during standups: "Are PRs adhering to Principles I–IV?"
- Failed compliance triggers discussion, not automated gate

**Principle Deprecation:**
- If a principle becomes obsolete (e.g., migrating to a backend), explicit amendment MUST remove it
- Deprecation rationale and migration plan REQUIRED

**Version Semantics:**
- MAJOR: Principle removed or fundamentally redefined (e.g., moving to a database)
- MINOR: New principle or guidance added
- PATCH: Clarifications, examples, or wording improvements

---

**Version**: 1.0.0 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-11-30
