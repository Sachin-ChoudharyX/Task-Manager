# Tasks: React Task Manager with Dashboard

**Input**: Design documents from `/specs/001-task-manager-dashboard/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/

**Tests**: Manual testing only - no automated test framework. Per constitution Principle III, tests MUST NOT be part of the build pipeline. Manual validation via quickstart.md scenarios.

**Organization**: Tasks are grouped by user story (US1-US7) to enable independent implementation and testing of each story. Each story is independently testable and deployable.

---

## Format: `- [ ] [ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, etc.)
- Exact file paths included in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic React structure

**Checkpoint**: Project structure ready; can begin foundational tasks

- [ ] T001 Create `frontend/` directory structure per implementation plan
- [ ] T002 Initialize `frontend/package.json` with React 18+, React-DOM, CSS-in-JS (CSS Modules or styled-components)
- [ ] T003 [P] Create folder structure: `frontend/src/components/`, `frontend/src/hooks/`, `frontend/src/utils/`, `frontend/src/context/`, `frontend/public/`
- [ ] T004 Create `frontend/public/index.html` with root div for React mounting
- [ ] T005 [P] Create `frontend/src/index.jsx` as entry point (ReactDOM.createRoot)
- [ ] T006 Create `.gitignore` for `frontend/node_modules/`, `frontend/dist/`, `frontend/build/`, `.DS_Store`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure and utilities that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

**Checkpoint**: Foundation ready - all user stories can begin in parallel

- [ ] T007 Create `frontend/src/context/TaskContext.js` with React Context to hold task state (tasks array, dispatch methods)
- [ ] T008 Create `frontend/src/hooks/useLocalStorage.js` custom hook for reading/writing to browser localStorage with error handling
- [ ] T009 Create `frontend/src/hooks/useTaskManager.js` custom hook for task CRUD operations (create, read, update, delete, filter) using data-model.md Task entity structure
- [ ] T010 [P] Create `frontend/src/utils/storageHelpers.js` with functions to load/save tasks from localStorage (key: `taskflow_tasks`, schema per data-model.md)
- [ ] T011 [P] Create `frontend/src/utils/taskHelpers.js` with utility functions: generateTaskId(), calculateDueSoon(task, days=7), filterAndSearchTasks(tasks, filters)
- [ ] T012 [P] Create `frontend/src/utils/dateHelpers.js` with date formatting functions: formatDate(isoDate), parseDate(dateString), daysUntilDue(dueDate)
- [ ] T013 [P] Create `frontend/src/utils/jsonImportExport.js` with functions to export tasks as JSON file and validate+import JSON files
- [ ] T014 Create `frontend/src/App.jsx` as root component, integrating TaskContext provider and rendering Dashboard component
- [ ] T015 Create base CSS Module: `frontend/src/App.module.css` with global app styling (layout, colors, typography)
- [ ] T016 Create `frontend/README.md` with project overview, setup instructions ("npm install"), and manual test command

---

## Phase 3: User Story 1 - View Dashboard Summary (Priority: P1) 🎯 MVP

**Goal**: Users see dashboard with task summary cards and can view empty state on first load.

**Independent Test**: Launch app with zero tasks → empty state displays. Add task via browser console (manual) → summary counts update. Refresh page → data persists.

**Validation Scenarios from quickstart.md**: Scenario 1 (create task) + Scenario 7 (empty state)

### Implementation for User Story 1 (Dashboard + Summary Cards)

- [ ] T017 [P] [US1] Create `frontend/src/components/EmptyState/EmptyState.jsx` component displaying "No tasks yet" message with prompt to create first task (per spec empty state edge case)
- [ ] T018 [P] [US1] Create `frontend/src/components/EmptyState/EmptyState.module.css` with centered empty state styling
- [ ] T019 [P] [US1] Create `frontend/src/components/SummaryCards/SummaryCard.jsx` child component for single metric card (props: label, value, icon) - cite data-model.md for counts calculation logic
- [ ] T020 [P] [US1] Create `frontend/src/components/SummaryCards/SummaryCard.module.css` with card styling (grid, colors, typography)
- [ ] T021 [P] [US1] Create `frontend/src/components/SummaryCards/SummaryCards.jsx` parent component displaying 4 cards: Total, Completed, Pending, Due Soon (cite data-model.md filter logic for "Due Soon" = within 7 days)
- [ ] T022 [P] [US1] Create `frontend/src/components/SummaryCards/SummaryCards.module.css` with grid layout for 4 cards
- [ ] T023 [P] [US1] Create `frontend/src/components/ProgressBar/ProgressBar.jsx` displaying completion percentage as horizontal bar or circular gauge (props: completed count, total count)
- [ ] T024 [P] [US1] Create `frontend/src/components/ProgressBar/ProgressBar.module.css` with progress bar styling
- [ ] T025 [US1] Create `frontend/src/components/Dashboard/Dashboard.jsx` main component - orchestrate SummaryCards, ProgressBar, EmptyState; load tasks from TaskContext; manage local filter/search state (initially all filters "All")
- [ ] T026 [US1] Create `frontend/src/components/Dashboard/Dashboard.module.css` with dashboard layout (header, summary section, progress, main content area)
- [ ] T027 [US1] Integrate Dashboard into `frontend/src/App.jsx` and verify renders with empty state on first load
- [ ] T028 [US1] Manual test: Open app in browser → verify empty state displays → check localStorage for `taskflow_tasks` key (should exist with empty tasks array)

**Checkpoint**: User Story 1 complete. Dashboard renders empty state, persists to localStorage. Ready for Story 2.

---

## Phase 4: User Story 2 - Create a New Task (Priority: P1)

**Goal**: Users can create tasks via modal form and see them appear on Dashboard. All task fields from data-model.md Task entity are supported: title (required), description (optional), priority (required, default "Medium"), dueDate (optional).

**Independent Test**: Click "New Task" → form appears → enter title + priority → save → task appears on Dashboard with all data → refresh page → task persists in localStorage.

**Validation Scenarios from quickstart.md**: Scenario 1 (create task with all fields)

### Implementation for User Story 2 (Task Creation Form + Modal)

- [ ] T029 [P] [US2] Create `frontend/src/components/TaskForm/TaskForm.jsx` form component handling create/edit modes with fields per data-model.md Task entity: title (text input, required), description (textarea, optional), priority (select: High/Medium/Low), dueDate (date input, optional) - cite data-model.md field validation rules
- [ ] T030 [P] [US2] Create `frontend/src/components/TaskForm/TaskForm.module.css` with form styling (inputs, labels, buttons, error messages)
- [ ] T031 [P] [US2] Create `frontend/src/components/TaskForm/TaskModal.jsx` wrapper component displaying TaskForm in modal with overlay (dismiss on cancel or submit)
- [ ] T032 [P] [US2] Create `frontend/src/components/TaskForm/TaskModal.module.css` with modal and overlay styling
- [ ] T033 [US2] Create `frontend/src/components/FilterControls/FilterControls.jsx` component with "+ New Task" button, Status filter (dropdown: All/Pending/Completed), Priority filter (dropdown: All/High/Medium/Low), Export button, Import file input
- [ ] T034 [P] [US2] Create `frontend/src/components/FilterControls/FilterControls.module.css` with filter control styling
- [ ] T035 [US2] Update `frontend/src/components/Dashboard/Dashboard.jsx` to: manage isCreating modal state, render TaskModal on create button click, integrate FilterControls component, handle onSave by creating task via useTaskManager hook and persisting to localStorage (via useLocalStorage hook)
- [ ] T036 [US2] Create `frontend/src/components/SearchBox/SearchBox.jsx` component with search input field (props: value, onChange callback)
- [ ] T037 [P] [US2] Create `frontend/src/components/SearchBox/SearchBox.module.css` with search input styling
- [ ] T038 [US2] Update `frontend/src/components/Dashboard/Dashboard.jsx` to integrate SearchBox component and manage searchKeyword state
- [ ] T039 [US2] Manual test: Click "+ New Task" → modal appears with form fields → enter title "Buy groceries", description "Milk, eggs", priority "High", due date → save → task appears on Dashboard with correct data → verify in localStorage → refresh page → task persists

**Checkpoint**: User Story 2 complete. Can create tasks with full data. Summary cards update on create. Ready for Story 4 (toggle status) or Story 3 (edit).

---

## Phase 5: User Story 4 - Toggle Task Completion Status (Priority: P1)

**Goal**: Users can mark tasks as Completed/Pending via checkbox. Visual feedback immediate. Dashboard summary updates. Data persists.

**Independent Test**: Create task → click checkbox → task shows strikethrough + completed styling → summary counts update (Pending -1, Completed +1) → refresh → state persists.

**Validation Scenarios from quickstart.md**: Scenario 2 (toggle task completion)

### Implementation for User Story 4 (Task Card + Status Toggle)

- [ ] T040 [P] [US4] Create `frontend/src/components/TaskCard/TaskCard.jsx` component displaying single task with: title (cite data-model.md Task.title 1-200 chars), description (optional), priority badge (cite data-model.md Task.priority: High/Medium/Low), due date (formatted), status checkbox, Edit button, Delete button
- [ ] T041 [P] [US4] Create `frontend/src/components/TaskCard/TaskCard.module.css` with task card styling: completed state (strikethrough, faded color), priority badge colors (High=red, Medium=orange, Low=green), checkbox styling
- [ ] T042 [P] [US4] Create `frontend/src/components/TaskList/TaskList.jsx` component displaying list of tasks via TaskCard children (props: tasks array, onToggle, onEdit, onDelete callbacks)
- [ ] T043 [P] [US4] Create `frontend/src/components/TaskList/TaskList.module.css` with task list layout (vertical stack, padding, spacing)
- [ ] T044 [US4] Update `frontend/src/components/Dashboard/Dashboard.jsx` to: integrate TaskList component, manage isEditing state, handle onToggle callback to update task status (Pending ↔ Completed) via useTaskManager hook and persist to localStorage
- [ ] T045 [US4] Update `frontend/src/components/TaskCard/TaskCard.jsx` to call onToggle on checkbox change and apply visual styling for completed state (strikethrough, faded)
- [ ] T046 [US4] Manual test: Create task → click checkbox → verify task shows strikethrough + completed styling immediately → verify "Completed" count in summary cards increases by 1 → verify "Pending" count decreases by 1 → refresh page → task status persists

**Checkpoint**: User Story 4 complete. Can toggle task status with visual feedback. Summary updates. Ready for Story 3 (edit).

---

## Phase 6: User Story 3 - Edit Existing Task (Priority: P2)

**Goal**: Users can edit any task field (title, description, priority, dueDate, status) and changes persist immediately.

**Independent Test**: Create task → click Edit → change title → save → Dashboard updates → refresh → changes persist in localStorage.

**Validation Scenarios from quickstart.md**: Scenario 4 (edit task)

### Implementation for User Story 3 (Edit Task Flow)

- [ ] T047 [US3] Update `frontend/src/components/TaskForm/TaskForm.jsx` to support edit mode: pre-fill form with existing task data when task prop provided; handle both create and edit submissions via onSave callback
- [ ] T048 [US3] Update `frontend/src/components/Dashboard/Dashboard.jsx` to: manage editingTaskId state, render TaskModal in edit mode when Edit button clicked on task, populate TaskModal with existing task data, handle onSave by updating task via useTaskManager hook and persisting to localStorage
- [ ] T049 [P] [US3] Update `frontend/src/components/TaskCard/TaskCard.jsx` to call onEdit callback (passing task.id) when Edit button clicked
- [ ] T050 [US3] Manual test: Create task → click Edit on task card → form pre-fills with current data → change title "Buy groceries" → "Buy fresh groceries", change priority "High" → "Medium" → save → Dashboard updates to show new title and priority → refresh page → edited values persist in localStorage

**Checkpoint**: User Story 3 complete. Can edit tasks. Changes persist. Ready for Story 5 (delete).

---

## Phase 7: User Story 5 - Delete a Task (Priority: P2)

**Goal**: Users can delete tasks with confirmation dialog. Dashboard and summary update. Data persists deletion.

**Independent Test**: Create task → click Delete → confirmation appears → confirm → task disappears → summary counts update → refresh → task gone.

**Validation Scenarios from quickstart.md**: Scenario 5 (delete task)

### Implementation for User Story 5 (Delete Task Flow)

- [ ] T051 [P] [US5] Create `frontend/src/components/ConfirmDialog/ConfirmDialog.jsx` component displaying confirmation modal with message, Confirm button, Cancel button (props: message, onConfirm, onCancel)
- [ ] T052 [P] [US5] Create `frontend/src/components/ConfirmDialog/ConfirmDialog.module.css` with dialog styling (centered overlay, buttons)
- [ ] T053 [US5] Update `frontend/src/components/Dashboard/Dashboard.jsx` to: manage isConfirmingDelete state, render ConfirmDialog when Delete button clicked, handle onConfirm by deleting task via useTaskManager hook and persisting to localStorage
- [ ] T054 [US5] Update `frontend/src/components/TaskCard/TaskCard.jsx` to call onDelete callback (passing task.id) when Delete button clicked
- [ ] T055 [US5] Manual test: Create task → click Delete on task card → confirmation dialog appears with "Are you sure?" message → click Confirm → task disappears from Dashboard → summary counts decrease (Total -1, Pending or Completed -1) → refresh page → task deletion persists in localStorage

**Checkpoint**: User Story 5 complete. Can delete tasks with confirmation. Ready for Story 6 (search/filter).

---

## Phase 8: User Story 6 - Search and Filter Tasks (Priority: P2)

**Goal**: Users can search by keyword (title/description) and filter by Status/Priority. Filters work independently and in combination (AND logic). Summary cards show totals for ALL tasks (unfiltered).

**Independent Test**: Create 3+ tasks with different priorities/statuses → type keyword in search → results filter correctly → select status filter → results filter by status AND keyword → select priority filter → results filter by all three criteria. Refresh page → filters reset to default.

**Validation Scenarios from quickstart.md**: Scenario 3 (search and filter)

### Implementation for User Story 6 (Search + Filters)

- [ ] T056 [US6] Update `frontend/src/components/SearchBox/SearchBox.jsx` to accept searchKeyword prop and onChange callback; update Dashboard to manage searchKeyword state and pass to filter logic
- [ ] T057 [US6] Update `frontend/src/components/FilterControls/FilterControls.jsx` to manage statusFilter and priorityFilter state; pass onStatusChange and onPriorityChange callbacks to Dashboard
- [ ] T058 [US6] Update `frontend/src/components/Dashboard/Dashboard.jsx` to: apply combined filters (search + status + priority) using AND logic per data-model.md filter logic; compute filteredTasks for TaskList display; note that summary cards show UNFILTERED counts (total, completed, pending, due soon always reflect all tasks)
- [ ] T059 [US6] Update `frontend/src/utils/taskHelpers.js` filterAndSearchTasks function to implement AND logic: search filters first, then status, then priority (cite data-model.md filtering section)
- [ ] T060 [US6] Manual test: Create 3 tasks with different priorities (High, Medium, Low) and statuses (Pending, Completed) → type "Buy" in search → only tasks with "Buy" in title/description show → select Status "Pending" → only pending tasks matching search show → select Priority "High" → only high-priority, pending, matching-search tasks show → verify summary cards still show totals for all tasks (not filtered) → clear all filters → all tasks show again → refresh page → verify filters reset to default

**Checkpoint**: User Story 6 complete. Search and filters work independently and in combination. Summary cards show correct unfiltered totals. Ready for Story 7 (view details).

---

## Phase 9: User Story 7 - View Task Details (Priority: P3)

**Goal**: Users can view full task details without editing. Details modal/view shows all fields (title, description, priority, dueDate, status, createdAt). Can close details and return to Dashboard, or switch to Edit mode from details.

**Independent Test**: Create task with all fields → click task title/View button → details modal shows all fields with correct values → close modal → back to Dashboard → click Edit from details → edit form opens with pre-filled data.

**Validation Scenarios from quickstart.md**: Scenario 7 (view task details)

### Implementation for User Story 7 (Task Details View)

- [ ] T061 [P] [US7] Create `frontend/src/components/TaskDetails/TaskDetails.jsx` component displaying read-only task details (title, description, priority, dueDate, status, createdAt) with Close button and Edit button
- [ ] T062 [P] [US7] Create `frontend/src/components/TaskDetails/TaskDetails.module.css` with details view styling (centered modal, formatted fields, buttons)
- [ ] T063 [US7] Update `frontend/src/components/Dashboard/Dashboard.jsx` to: manage selectedTaskId state, render TaskDetails modal when task clicked, handle onEdit from TaskDetails to open TaskForm in edit mode, handle onClose to dismiss details
- [ ] T064 [US7] Update `frontend/src/components/TaskCard/TaskCard.jsx` to call onTaskClick callback (passing task.id) when task title clicked
- [ ] T065 [US7] Manual test: Create task with title "Project report", description "Complete quarterly review", priority "High", due date "2026-12-15" → click task title → details modal shows all fields with correct values including creation date → close modal → back to Dashboard → click task again → details show again → click Edit button → edit form opens with same pre-filled data

**Checkpoint**: User Story 7 complete. Can view task details. All features now implemented.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and validation across all stories

**Checkpoint**: MVP complete and tested

- [ ] T066 [P] Create `frontend/src/components/ExportImport/ExportImport.jsx` component or integrate export/import functions into FilterControls: export button → downloads tasks as JSON file (cite data-model.md JSON export format), import input → validates JSON, merges with existing tasks (cite data-model.md import validation rules), prevents duplicates by ID
- [ ] T067 [P] Update `frontend/src/utils/jsonImportExport.js` to handle file download (exportTasksToJson function) and file upload + validation (importTasksFromJson function) per data-model.md format
- [ ] T068 [US6] Update `frontend/src/components/FilterControls/FilterControls.jsx` to integrate Export and Import buttons; add error handling and user-friendly messages on import success/failure
- [ ] T069 [P] Add localStorage error handling: if localStorage is disabled or full, display warning message to user via toast/banner component; allow in-session use but warn data won't persist (per spec edge case)
- [ ] T070 [P] Create `frontend/src/components/Toast/Toast.jsx` component for displaying error/success/warning messages (used for storage errors, import feedback)
- [ ] T071 [P] Create `frontend/src/components/Toast/Toast.module.css` with toast styling (bottom-right, fade-in/out)
- [ ] T072 Manual test Scenario 1 (create task): Launch app → no tasks → create "Buy groceries" → verify on Dashboard → refresh → persists ✓
- [ ] T073 Manual test Scenario 2 (toggle status): Create task → click checkbox → strikethrough + completed styling → summary updates → refresh → persists ✓
- [ ] T074 Manual test Scenario 3 (search & filter): Create 3 tasks → search "Buy" → results filter → status filter → priority filter → all work independently and combined ✓
- [ ] T075 Manual test Scenario 4 (edit task): Create task → Edit → change title → verify change on Dashboard → refresh → persists ✓
- [ ] T076 Manual test Scenario 5 (delete task): Create task → Delete → confirm → task gone → refresh → persists deletion ✓
- [ ] T077 Manual test Scenario 6 (export/import): Export tasks → download JSON → create new task → import JSON → verify merge (no duplicates) ✓
- [ ] T078 Manual test Scenario 7 (empty state): Delete all tasks → empty state message shows with "Create first task" prompt → create task → empty state disappears ✓
- [ ] T079 Manual test Scenario 8 (performance with 50+ tasks): Import JSON with 50+ tasks → verify Dashboard renders in <1 second → search/filter responds in <500ms ✓
- [ ] T080 Code review for constitution compliance: Verify all components ≤150 LOC per constitution Principle I → verify components are single-responsibility and readable in 2–3 minutes
- [ ] T081 Verify localStorage key `taskflow_tasks` persists all data across browser refresh/restart
- [ ] T082 Verify all manual test scenarios from quickstart.md pass ✓
- [ ] T083 Final manual test: Run through complete user journey (empty → create → edit → toggle → search → filter → delete → export) end-to-end

**Checkpoint**: All manual tests pass. MVP complete and production-ready.

---

## Dependencies & Execution Order

### Phase Dependencies

| Phase | Depends On | Can Start After |
|-------|-----------|-----------------|
| Phase 1 (Setup) | None | Immediately |
| Phase 2 (Foundational) | Phase 1 ✅ | Setup complete |
| Phase 3 (US1 Dashboard) | Phase 2 ✅ | Foundational complete |
| Phase 4 (US2 Create) | Phase 2 ✅ | Foundational complete (US1 optional) |
| Phase 5 (US4 Toggle) | Phase 2 ✅ | Foundational complete (US1 optional) |
| Phase 6 (US3 Edit) | Phase 2 ✅ | Foundational complete (US1 optional) |
| Phase 7 (US5 Delete) | Phase 2 ✅ | Foundational complete (US1 optional) |
| Phase 8 (US6 Filter) | Phase 2 ✅ | Foundational complete (US1 optional) |
| Phase 9 (US7 Details) | Phase 2 ✅ | Foundational complete (US1 optional) |
| Phase 10 (Polish) | All prior phases ✅ | All user stories complete |

### User Story Dependencies

**All user stories are INDEPENDENT after Foundational phase completes**:
- **US1** (Dashboard): Foundational only → can start immediately after Phase 2
- **US2** (Create): Foundational only → can start immediately after Phase 2
- **US3** (Edit): Foundational + US2 (requires create to exist) → start after Phase 2, integrate with US2 component
- **US4** (Toggle): Foundational + US2 (requires create to exist) → start after Phase 2, integrate with US2 component
- **US5** (Delete): Foundational + US2 (requires create to exist) → start after Phase 2, integrate with US2 component
- **US6** (Filter): Foundational + US1 (Dashboard) + US2 (Create) → start after Phase 2, integrate search with US1 component
- **US7** (Details): Foundational + US2 (Create) + US1 (Dashboard) → start after Phase 2, integrate details click with US1 component

**Recommended order for single developer**:
1. Phase 1 (Setup) → Phase 2 (Foundational)
2. Phase 3 (US1 Dashboard) → provides UI foundation for other stories
3. Phase 4 (US2 Create) → enables creation for all other stories
4. Phase 5 (US4 Toggle) + Phase 6 (US3 Edit) + Phase 7 (US5 Delete) → can interleave
5. Phase 8 (US6 Filter) → builds on US1 Dashboard
6. Phase 9 (US7 Details) → polish feature
7. Phase 10 (Polish) → validation and cross-cutting concerns

**Recommended order for team (3+ developers)**:
1. All work: Phase 1 + Phase 2 together
2. Developer A: Phase 3 (US1 Dashboard) → Phase 8 (US6 Filter, extends US1)
3. Developer B: Phase 4 (US2 Create) → Phase 6 (US3 Edit, extends US2)
4. Developer C: Phase 5 (US4 Toggle) → Phase 7 (US5 Delete, extends US2)
5. Developer D: Phase 9 (US7 Details, extends US1 + US2)
6. All: Phase 10 (Polish + validation)

---

## Parallel Execution Examples

### Setup Phase (T001-T006)
Can all run in parallel (different directories, no dependencies):
```
T003, T004, T005, T006 all independent after T001-T002 set project structure
```

### Foundational Phase (T007-T015)
Can run in parallel (different files, utilities independent):
```
T007 (Context) can start immediately
T008 (useLocalStorage) can run parallel with T007
T009 (useTaskManager) can run parallel, depends on T008 concept
T010-T013 (utility modules) can all run in parallel
T014-T015 (App.jsx) must wait until most utilities ready
```

### User Story 1 (T017-T028)
Can parallelize components (different files):
```
T017-T024 (EmptyState, SummaryCards, ProgressBar) all run in parallel
T025-T026 (Dashboard component, CSS) can start once child components drafted
T027-T028 (Integration, manual test) must follow
```

### User Story 2 (T029-T039)
Can parallelize components:
```
T029-T034 (TaskForm, TaskModal, FilterControls with CSS) all run in parallel
T035-T038 (SearchBox, integrate into Dashboard) can run in parallel
T039 (manual test) follows after integration
```

---

## Implementation Strategy

### MVP First (Minimum Viable Product)

**Stop after Phase 5** to have a minimum viable product:
- Phase 1: Setup ✓
- Phase 2: Foundational ✓
- Phase 3: US1 Dashboard ✓
- Phase 4: US2 Create Task ✓
- Phase 5: US4 Toggle Status ✓

**MVP capabilities**: Users can see empty dashboard, create tasks, toggle completion, see summary updates, data persists. This alone is usable and deployable.

### Incremental Delivery

Each phase adds independent value:
1. **After Phase 3+4+5**: MVP ready (create + toggle + dashboard) → can demo/deploy
2. **After Phase 6**: Editing enabled → can demo/deploy
3. **After Phase 7**: Delete enabled → can demo/deploy
4. **After Phase 8**: Search/filter enabled → can demo/deploy
5. **After Phase 9**: Details view enabled → can demo/deploy
6. **After Phase 10**: Fully polished → production ready

### Parallel Team Strategy

If multiple developers:
1. Dev 1 + 2 + 3: Phases 1-2 together (setup + foundational)
2. Once foundational ready, split:
   - Dev 1: Phase 3 (Dashboard)
   - Dev 2: Phase 4 (Create) → Phase 6 (Edit)
   - Dev 3: Phase 5 (Toggle) → Phase 7 (Delete)
3. Once Phase 3+4 ready:
   - Dev 4: Phase 8 (Filter, integrates Dashboard)
4. Once Phase 3+4 ready:
   - Dev 5: Phase 9 (Details)
5. All: Phase 10 (Polish + validation)

---

## Notes

- **[P] marker**: Indicates task can run in parallel with other [P] tasks in the same phase
- **Data model citations**: All tasks cite data-model.md for entity structure and validation rules (e.g., Task.title 1-200 chars, Task.priority: High/Medium/Low, etc.)
- **Constitution compliance**: All component tasks designed to stay ≤150 LOC per constitution Principle I; single responsibility per component
- **No automated tests**: Per constitution Principle III, all validation is manual via quickstart.md scenarios. No Jest, Vitest, or test framework in pipeline.
- **localStorage only**: Per constitution Principle II, all persistence is local via browser localStorage. No backend or database.
- **Manual testing**: Each phase/story includes manual test tasks (T028, T039, T046, T050, T055, T060, T065, T072-T083) validating functionality end-to-end.

