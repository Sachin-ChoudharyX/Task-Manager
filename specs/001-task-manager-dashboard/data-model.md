# Data Model: React Task Manager

**Feature**: React Task Manager with Dashboard  
**Date**: 2026-11-30  
**Version**: 1.0

---

## Entity Definitions

### Task

**Purpose**: Represents a single task in the application.

**Fields**:

| Field | Type | Required | Validation | Notes |
|-------|------|----------|-----------|-------|
| `id` | UUID/GUID (string) | Yes | Unique, immutable | Generated on creation (e.g., `crypto.randomUUID()` or simple incrementing ID) |
| `title` | String | Yes | 1-200 characters | Cannot be empty; task identifier for user |
| `description` | String | No | 0-2000 characters | Optional detailed task information; plain text |
| `priority` | Enum | Yes | One of: "High", "Medium", "Low" | Defaults to "Medium" if not specified; used for sorting and filtering |
| `dueDate` | Date (ISO 8601 string or Date object) | No | Valid date, format: YYYY-MM-DD | Optional; used for "Due Soon" calculation (within 7 days). No time component; date only. |
| `status` | Enum | Yes | One of: "Pending", "Completed" | Defaults to "Pending" on creation; toggleable by user |
| `createdAt` | ISO 8601 timestamp (string) | Yes | Auto-generated, immutable | Timestamp when task was created (e.g., `new Date().toISOString()`) |
| `lastModifiedAt` | ISO 8601 timestamp (string) | No | Auto-generated, updated on edit | Timestamp when task was last edited |

**Example Task Object**:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Complete project documentation",
  "description": "Write README.md and API documentation for the task manager",
  "priority": "High",
  "dueDate": "2026-12-15",
  "status": "Pending",
  "createdAt": "2026-11-30T15:30:00Z",
  "lastModifiedAt": "2026-11-30T15:35:00Z"
}
```

**State Transitions**:

```
Pending  ←→  Completed
  ↑              ↓
  └──────────────┘
  (toggle status via checkbox)
```

**Validation Rules**:

1. **Title**: Required, non-empty, 1-200 characters
2. **Priority**: Must be one of "High", "Medium", "Low"; defaults to "Medium"
3. **Due Date**: Optional; if provided, must be a valid date (YYYY-MM-DD format). No validation on past/future dates (users can set any date).
4. **Status**: Must be "Pending" or "Completed"; defaults to "Pending"
5. **createdAt**: Auto-generated on creation; immutable
6. **lastModifiedAt**: Updated on every edit; set to current timestamp when any field changes
7. **id**: Must be unique; generated on creation; immutable

---

## Application State (Tasks Collection)

**Purpose**: Represents all tasks in the application, stored in localStorage.

**Structure**:

```json
{
  "version": "1.0.0",
  "lastSynced": "2026-11-30T15:35:00Z",
  "tasks": [
    { "id": "...", "title": "...", "priority": "...", ... },
    { "id": "...", "title": "...", "priority": "...", ... }
  ]
}
```

| Field | Type | Purpose |
|-------|------|---------|
| `version` | String (semver) | Schema version for future migrations; allows backwards-compatible upgrades |
| `lastSynced` | ISO 8601 timestamp | Timestamp of last localStorage write (for debugging/audit) |
| `tasks` | Array of Task objects | Collection of all tasks |

**localStorage Key**: `taskflow_tasks` (or similar application-specific prefix)

**Persistence Triggers**: Data written to localStorage on:
- Task creation (add new task)
- Task edit (update title, description, priority, dueDate, or status)
- Task deletion (remove task)
- Status toggle (Pending ↔ Completed)

**Loading**: On application startup (App.jsx mount), load from localStorage. If key doesn't exist or JSON is invalid, initialize empty state with `{ version: "1.0.0", lastSynced: null, tasks: [] }`.

---

## Filtering & Search Logic

### Filter State

Maintained in React Context or component state:

```javascript
{
  searchKeyword: "",       // User's search input (e.g., "project")
  statusFilter: "All",     // "All", "Pending", "Completed"
  priorityFilter: "All"    // "All", "High", "Medium", "Low"
}
```

### Filter Application (AND logic)

**Pseudo-code**:

```
filtered_tasks = all_tasks
  .filter(task => 
    // Search: keyword in title or description (case-insensitive)
    (searchKeyword === "" || 
     task.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
     task.description.toLowerCase().includes(searchKeyword.toLowerCase()))
  )
  .filter(task => 
    // Status filter
    (statusFilter === "All" || task.status === statusFilter)
  )
  .filter(task => 
    // Priority filter
    (priorityFilter === "All" || task.priority === priorityFilter)
  )
```

### Summary Calculations

**On filtered and unfiltered tasks**:

| Metric | Calculation | Notes |
|--------|-------------|-------|
| **Total Tasks** | `tasks.length` | Count of all tasks (unfiltered) |
| **Completed Tasks** | `tasks.filter(t => t.status === "Completed").length` | Count of completed tasks (unfiltered) |
| **Pending Tasks** | `tasks.filter(t => t.status === "Pending").length` | Count of pending tasks (unfiltered) |
| **Due Soon** | `tasks.filter(t => t.dueDate && isWithin7Days(t.dueDate, today)).length` | Count of tasks with due date within next 7 days (unfiltered) |
| **Completion %** | `(Completed / Total) * 100` or `0` if Total = 0 | Percentage for progress bar |

**Due Soon Logic**:

```
today = current date (00:00:00 local time)
dueDate_obj = parse task.dueDate
days_until = (dueDate_obj - today) / milliseconds_per_day

isWithin7Days = dueDate_obj >= today AND dueDate_obj <= (today + 7 days)
```

---

## Export/Import Format

### JSON Export

**Purpose**: User downloads task data as JSON file for backup/portability.

**File format**: JSON with `.json` extension  
**Filename**: `taskflow_export_<timestamp>.json` (e.g., `taskflow_export_2026-11-30T15:35:00Z.json`)

**Content**:

```json
{
  "exported": "2026-11-30T15:35:00Z",
  "version": "1.0.0",
  "tasks": [
    { "id": "...", "title": "...", "priority": "...", ... },
    { "id": "...", "title": "...", "priority": "...", ... }
  ]
}
```

### JSON Import

**Purpose**: User uploads previously exported JSON file to restore tasks.

**Validation on import**:
1. File is valid JSON
2. Contains `version` and `tasks` fields
3. Each task has required fields (id, title, priority, status, createdAt)
4. All task objects are valid (validation rules apply)

**On successful import**:
- Merge imported tasks with existing tasks
- If task ID already exists, skip (don't overwrite; prevent duplicates)
- Update lastSynced timestamp
- Persist to localStorage
- Reload UI to show imported tasks

**On import error**:
- Display user-friendly error message (e.g., "Invalid JSON file format")
- Preserve existing tasks (no data loss)
- Suggest user check file and try again

---

## Schema Versioning

**Version**: `1.0.0` (semver: MAJOR.MINOR.PATCH)

**Migration Example** (for future reference):

```
v1.0.0 → v2.0.0: Add "tags" field to Task
  On load, if stored version < 2.0.0:
    1. Load v1.0.0 tasks
    2. Add "tags": [] to each task
    3. Update version to "2.0.0"
    4. Persist updated state
```

---

## Relationships & Dependencies

| Entity | Related To | Relationship | Notes |
|--------|-----------|--------------|-------|
| Task | Dashboard | 1:Many (each Dashboard has many Tasks) | Tasks displayed on Dashboard; Summary Cards aggregate Task data |
| Task | Filters | M:1 (many Tasks can be filtered by same criteria) | Tasks filtered by status, priority, search keyword |
| Task | ProgressBar | M:1 (many Tasks contribute to 1 Progress) | Completion status of all Tasks determines progress % |

---

## UI State (Runtime, NOT persisted)

**Maintained in React Context or component state; not persisted to localStorage**:

```javascript
{
  isCreating: false,              // Modal/form for creating new task
  isEditing: false,               // Modal/form for editing existing task
  editingTaskId: null,            // ID of task being edited
  searchKeyword: "",              // Current search input
  statusFilter: "All",            // Current status filter
  priorityFilter: "All",          // Current priority filter
  sortBy: "createdAt_desc"        // Sort order (optional; v1 can skip)
}
```

**Persistence**: Filters DO NOT persist across page refreshes (acceptable for v1; filters reset to default). If needed in future, store in localStorage as separate key.

---

## Notes

- **Date handling**: All dates stored as ISO 8601 strings (YYYY-MM-DD for due dates, full ISO 8601 timestamps for createdAt/lastModifiedAt). JavaScript Date objects converted to strings on serialize, parsed back to objects on deserialize.
- **ID generation**: Simple UUID (using `crypto.randomUUID()`) or incrementing number (1, 2, 3, ...). UUIDs preferred for robustness.
- **Timezone**: All dates assumed in user's local timezone. No UTC conversion or timezone metadata stored. Browser handles conversion.
- **Null values**: Only `dueDate` and `lastModifiedAt` can be null/undefined. All other fields are required.
- **Future extensions**: Schema versioning allows adding fields (e.g., "tags", "assignee", "recurring", "subtasks") without breaking existing data.
