# Component Contract: Dashboard

**Component**: Dashboard (Primary container/hub)  
**Location**: `frontend/src/components/Dashboard/Dashboard.jsx`  
**Max Size**: 100-150 LOC (including JSX, imports, inline styles)  
**Responsibility**: Display all tasks and summary metrics; orchestrate task lifecycle and filtering

---

## Interface

### Props

None (root component; receives data from Context or state)

### Rendered Output

```
<div className={styles.dashboard}>
  <header className={styles.header}>
    <h1>Task Manager</h1>
  </header>
  
  <SummaryCards 
    total={number}
    completed={number}
    pending={number}
    dueSoon={number}
  />
  
  <ProgressBar 
    completed={number}
    total={number}
  />
  
  <FilterControls
    onSearchChange={(keyword) => void}
    onStatusFilterChange={(status) => void}
    onPriorityFilterChange={(priority) => void}
    onExport={() => void}
    onImport={(file) => void}
  />
  
  <SearchBox
    value={string}
    onChange={(keyword) => void}
  />
  
  {tasks.length === 0 ? (
    <EmptyState onCreateClick={() => void} />
  ) : (
    <TaskList
      tasks={Task[]}
      onTaskClick={(id) => void}
      onEditClick={(id) => void}
      onDeleteClick={(id) => void}
      onToggleStatus={(id) => void}
    />
  )}
  
  {isCreating && (
    <TaskModal
      mode="create"
      onSave={(taskData) => void}
      onCancel={() => void}
    />
  )}
  
  {isEditing && (
    <TaskModal
      mode="edit"
      task={Task}
      onSave={(taskData) => void}
      onCancel={() => void}
    />
  )}
</div>
```

### State Managed in Dashboard

- `tasks`: Task[] (from Context or state)
- `filters`: { searchKeyword, statusFilter, priorityFilter }
- `isCreating`: boolean
- `isEditing`: boolean
- `editingTaskId`: string | null
- `filteredTasks`: Task[] (computed from tasks + filters)

---

## Behavior

1. **On mount**: Load tasks from context/state (or localStorage via custom hook)
2. **On create**: Show TaskModal; on save, add task to list, persist to localStorage, close modal
3. **On edit**: Show TaskModal with pre-filled data; on save, update task, persist, close modal
4. **On delete**: Show confirmation; on confirm, remove task, persist, close modal
5. **On status toggle**: Update task.status (Pending ↔ Completed), persist immediately
6. **On filter/search change**: Update filter state, recompute filteredTasks (computed property or re-render)
7. **On export**: Download tasks as JSON file
8. **On import**: Load JSON file, validate, merge with existing tasks, persist, reload UI

---

## Success Criteria (Testable)

- [ ] Dashboard renders with all summary cards visible
- [ ] Summary cards show correct counts (total, completed, pending, due soon)
- [ ] Progress bar displays correct completion percentage
- [ ] Creating a new task adds it to the list and persists to localStorage
- [ ] Editing an existing task updates all fields and persists changes
- [ ] Toggling task status updates immediately with visual feedback
- [ ] Deleting a task removes it after confirmation
- [ ] Search filters tasks by keyword in title/description (case-insensitive)
- [ ] Status and priority filters work independently and in combination
- [ ] Empty state displays when no tasks exist
- [ ] Dashboard renders in <1 second with 100+ tasks
- [ ] All changes persist across page refresh
