# Component Contract: FilterControls & ProgressBar

**Component 1**: FilterControls  
**Location**: `frontend/src/components/FilterControls/FilterControls.jsx`  
**Max Size**: 100-150 LOC  
**Responsibility**: Provide filter UI (status, priority dropdowns) and action buttons (export, import, create)

---

## Interface (FilterControls)

### Props

```javascript
{
  statusFilter: "All" | "Pending" | "Completed",
  priorityFilter: "All" | "High" | "Medium" | "Low",
  onStatusChange: (status) => void,
  onPriorityChange: (priority) => void,
  onExport: () => void,
  onImport: (file) => void,
  onCreateClick: () => void
}
```

### Rendered Output

```
<div className={styles.filterControls}>
  <div className={styles.filters}>
    <select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)}>
      <option value="All">All Statuses</option>
      <option value="Pending">Pending</option>
      <option value="Completed">Completed</option>
    </select>
    
    <select value={priorityFilter} onChange={(e) => onPriorityChange(e.target.value)}>
      <option value="All">All Priorities</option>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>
  </div>
  
  <div className={styles.actions}>
    <button onClick={onCreateClick} className={styles.createBtn}>
      + New Task
    </button>
    <button onClick={onExport} className={styles.exportBtn}>
      Export
    </button>
    <label className={styles.importLabel}>
      Import
      <input 
        type="file" 
        accept=".json"
        onChange={(e) => onImport(e.target.files[0])}
        hidden
      />
    </label>
  </div>
</div>
```

---

## Behavior

- **Status filter**: Change shows only "Pending", "Completed", or "All" tasks
- **Priority filter**: Change shows only High/Medium/Low priority, or "All"
- **New Task**: Opens task creation modal/form
- **Export**: Downloads current tasks as JSON file (see data-model.md for format)
- **Import**: Opens file picker; loads JSON file and merges with existing tasks

---

## Success Criteria

- [ ] All filter dropdowns render and are functional
- [ ] Changing filters updates task display
- [ ] New Task button opens creation modal
- [ ] Export button downloads JSON file
- [ ] Import button opens file picker and processes JSON
- [ ] UI is clean and compact; buttons are clearly labeled

---

---

# Component Contract: ProgressBar

**Component**: ProgressBar  
**Location**: `frontend/src/components/ProgressBar/ProgressBar.jsx`  
**Max Size**: 50-80 LOC  
**Responsibility**: Display completion progress as bar or circular gauge

---

## Interface (ProgressBar)

### Props

```javascript
{
  completed: number,  // Count of completed tasks
  total: number       // Total task count
}
```

### Rendered Output (Option A: Horizontal Bar)

```
<div className={styles.progressBar}>
  <div className={styles.label}>
    Progress: {completed}/{total} tasks completed ({percentage}%)
  </div>
  <div className={styles.bar}>
    <div 
      className={styles.fill} 
      style={{ width: `${percentage}%` }}
    />
  </div>
</div>
```

### Rendered Output (Option B: Circular Gauge)

```
<div className={styles.progressGauge}>
  <svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="40" className={styles.background} />
    <circle 
      cx="50" cy="50" r="40" 
      className={styles.progress}
      style={{ 
        strokeDashoffset: calculateOffset(percentage)
      }}
    />
  </svg>
  <div className={styles.text}>{percentage}%</div>
</div>
```

---

## Calculation

```javascript
percentage = total === 0 ? 0 : Math.round((completed / total) * 100)
```

---

## Success Criteria

- [ ] Progress displays correctly (0% when no tasks, 100% when all completed)
- [ ] Percentage updates in real-time as tasks change
- [ ] Visual design is clean and unobtrusive
- [ ] Responsive on mobile and desktop
- [ ] Label clearly shows completion ratio (e.g., "3/5 completed (60%)")
