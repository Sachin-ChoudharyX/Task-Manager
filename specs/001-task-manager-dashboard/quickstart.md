# Quickstart & Validation Guide

**Feature**: React Task Manager with Dashboard  
**Date**: 2026-11-30

---

## Setup Prerequisites

- Node.js 16+ and npm installed
- Modern browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE for code review
- 5-10 minutes for setup and basic validation

---

## Project Setup

### Step 1: Create Frontend Directory

```bash
cd C:\Users\sachin.choudhary\Desktop\Taskflow
mkdir frontend
cd frontend
npm init -y
```

### Step 2: Install Dependencies

```bash
npm install react@18 react-dom@18
```

(No testing framework, no build tool constraints; can use Create React App, Vite, or manual webpack if preferred)

### Step 3: Create Basic Project Structure

```bash
mkdir -p src/components src/hooks src/utils src/context public
touch src/App.jsx src/index.jsx public/index.html
```

---

## End-to-End Validation Scenarios

### Scenario 1: Create a New Task

**Objective**: Verify task creation works and persists to localStorage

**Steps**:
1. Start the application (open in browser or run dev server)
2. Click "+ New Task" button on Dashboard
3. Enter:
   - Title: "Buy groceries"
   - Description: "Milk, eggs, bread"
   - Priority: "High"
   - Due Date: (select date 5 days from today)
4. Click "Save"

**Expected Outcome**:
- Form closes and returns to Dashboard
- New task appears in task list with correct title, priority, and due date
- Summary cards update: Total count increases by 1, Pending count increases by 1
- Task persists after page refresh (localStorage validation)

**How to verify persistence**:
- Open browser DevTools (F12) → Application → Local Storage
- Find key `taskflow_tasks` (or similar)
- Verify JSON contains the new task object with matching title, priority, dueDate

---

### Scenario 2: Toggle Task Completion Status

**Objective**: Verify status toggle and visual feedback

**Steps**:
1. Find the newly created task in the list
2. Click the checkbox next to the task title
3. Observe visual changes

**Expected Outcome**:
- Checkbox becomes checked
- Task title shows strikethrough styling
- Task card appears faded/lighter in color
- Summary cards update: Pending count decreases by 1, Completed count increases by 1
- Status persists after page refresh

---

### Scenario 3: Search and Filter Tasks

**Objective**: Verify search and filter functionality work correctly

**Prerequisite**: Create 3+ tasks with different priorities and statuses

**Steps**:
1. In search box, type "Buy" (partial keyword from "Buy groceries")
2. Verify only matching tasks appear
3. Clear search box
4. Select Status filter: "Completed"
5. Verify only completed tasks show
6. Select Priority filter: "High"
7. Verify only tasks matching BOTH completed status AND high priority show
8. Click "Clear Filters" or reset dropdowns to "All"

**Expected Outcome**:
- Search is case-insensitive and matches title + description
- Status and priority filters work independently and in combination (AND logic)
- Summary cards still show totals for ALL tasks (unfiltered counts)
- Filtered task list updates instantly

---

### Scenario 4: Edit a Task

**Objective**: Verify task editing and persistence

**Steps**:
1. Click "Edit" button on a task
2. Change:
   - Title: "Buy groceries" → "Buy fresh groceries"
   - Priority: "High" → "Medium"
3. Click "Save"

**Expected Outcome**:
- Form closes
- Task in list shows updated title and priority
- Changes persist after page refresh

---

### Scenario 5: Delete a Task

**Objective**: Verify deletion with confirmation

**Steps**:
1. Click "Delete" button on a task
2. Confirmation dialog appears: "Are you sure you want to delete this task?"
3. Click "Confirm"

**Expected Outcome**:
- Task disappears from list
- Summary cards update (Total and Pending/Completed counts decrease)
- Deletion persists after page refresh

---

### Scenario 6: Export and Import Tasks

**Objective**: Verify data portability

**Steps**:
1. Click "Export" button
2. Browser downloads a JSON file (e.g., `taskflow_export_2026-11-30T15:35:00Z.json`)
3. Create a new task (optional, to show merge behavior)
4. Click "Import" button
5. Select the downloaded JSON file
6. Confirm import

**Expected Outcome**:
- Export file contains valid JSON with all tasks
- Import merges tasks (doesn't overwrite existing ones)
- Duplicate IDs are skipped (no duplicate creation)
- UI reloads and shows all tasks

**File format validation** (open downloaded JSON in text editor):
```json
{
  "exported": "2026-11-30T15:35:00Z",
  "version": "1.0.0",
  "tasks": [
    { "id": "...", "title": "...", "priority": "...", ... }
  ]
}
```

---

### Scenario 7: Dashboard Performance with Multiple Tasks

**Objective**: Verify Dashboard renders efficiently with many tasks

**Steps**:
1. Import a JSON file with 50+ tasks (or manually create them)
2. Observe Dashboard render time
3. Try filtering/searching with 50+ tasks
4. Measure response time

**Expected Outcome**:
- Dashboard renders in under 1 second (even with 100+ tasks)
- Search/filter responds in under 500ms
- No visible lag or jank
- Scroll performance is smooth

---

### Scenario 8: Empty State

**Objective**: Verify empty state UX when no tasks exist

**Steps**:
1. Delete all tasks from the application
2. Observe Dashboard

**Expected Outcome**:
- Empty state message displays (e.g., "No tasks yet. Create one to get started!")
- Summary cards show 0 for all counts
- Progress bar shows 0%
- "+ New Task" button is prominent and clickable

---

## Component Contract Validation Checklist

Use this checklist to validate each component matches its contract (see `contracts/` directory):

### Dashboard Contract
- [ ] Renders all summary cards
- [ ] Renders progress bar
- [ ] Renders filter controls
- [ ] Renders search box
- [ ] Renders task list (or empty state if no tasks)
- [ ] Shows task creation modal when "New Task" clicked
- [ ] Shows task edit modal when "Edit" clicked
- [ ] Handles delete confirmation
- [ ] Toggles task status on checkbox change
- [ ] Applies search and filters

### SummaryCards Contract
- [ ] All four cards render (Total, Completed, Pending, Due Soon)
- [ ] Counts are correct and update on task changes
- [ ] Cards are responsive and visually distinct

### TaskCard Contract
- [ ] Displays task title, description, priority, due date, status
- [ ] Completed tasks show strikethrough and faded styling
- [ ] Checkbox toggles status
- [ ] Edit button opens edit modal
- [ ] Delete button triggers deletion

### TaskForm Contract
- [ ] Create mode: empty fields with defaults
- [ ] Edit mode: pre-filled with existing task data
- [ ] Title validation: shows error if empty on submit
- [ ] All fields (title, description, priority, dueDate) are writable
- [ ] Cancel button closes without saving
- [ ] Submit button saves and closes

### FilterControls Contract
- [ ] Status dropdown filters tasks correctly
- [ ] Priority dropdown filters tasks correctly
- [ ] Combined filters work (AND logic)
- [ ] New Task, Export, Import buttons function
- [ ] No data loss on filter changes

### ProgressBar Contract
- [ ] Displays 0% when no tasks or all pending
- [ ] Displays 100% when all tasks completed
- [ ] Updates dynamically as tasks change
- [ ] Shows completion ratio text

---

## localStorage Validation

**Key Check**: Open browser DevTools → Application → Local Storage

**Verify**:
- [ ] `taskflow_tasks` key exists
- [ ] Value is valid JSON (no parsing errors)
- [ ] JSON structure has `version`, `lastSynced`, `tasks` fields
- [ ] Each task has `id`, `title`, `priority`, `status`, `createdAt`
- [ ] Data updates after every create/edit/delete action
- [ ] Data persists across page refresh and browser restart

---

## Accessibility & UX Checks

- [ ] All buttons have clear labels or tooltips
- [ ] Form labels are associated with inputs
- [ ] Deleted items show confirmation (no silent deletion)
- [ ] Error messages are clear and actionable
- [ ] Color is not the only indicator (e.g., priority has text label too)
- [ ] Responsive design works on mobile (optional for v1, but good practice)

---

## Completion Criteria

✅ **Feature is complete when:**

1. All 7 scenarios above pass without errors
2. All component contracts validated
3. localStorage persists all data correctly
4. Performance meets <1 second dashboard render, <500ms search/filter
5. No console errors or warnings
6. Code follows constitution principles (Principle I-IV)

---

## Next Steps

After validation passes:
1. Proceed to `/speckit-tasks` to generate detailed task breakdown
2. Begin implementation following the task plan
3. Manual testing throughout development (per constitution Principle III)
4. Use browser DevTools to validate localStorage at each step
