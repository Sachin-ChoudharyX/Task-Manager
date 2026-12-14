# Component Contract: TaskForm

**Component**: TaskForm (Modal or inline form)  
**Location**: `frontend/src/components/TaskForm/TaskForm.jsx` and `TaskModal.jsx`  
**Max Size**: 100-150 LOC (form component), 60-100 LOC (modal wrapper)  
**Responsibility**: Collect task input (title, description, priority, due date); validate and submit

---

## Interface

### Props

```javascript
{
  mode: "create" | "edit",     // Form mode
  task?: Task,                 // Task object (only for edit mode)
  onSave: (taskData) => void,  // Callback when form is submitted
  onCancel: () => void         // Callback when form is cancelled
}
```

### Rendered Output (Form)

```
<form className={styles.form}>
  <div>
    <label>Title *</label>
    <input 
      type="text" 
      name="title" 
      placeholder="Enter task title"
      value={title}
      onChange={handleChange}
      required
    />
    {errors.title && <span className={styles.error}>{errors.title}</span>}
  </div>
  
  <div>
    <label>Description</label>
    <textarea 
      name="description" 
      placeholder="Enter task description (optional)"
      value={description}
      onChange={handleChange}
    />
  </div>
  
  <div>
    <label>Priority *</label>
    <select name="priority" value={priority} onChange={handleChange}>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>
  </div>
  
  <div>
    <label>Due Date</label>
    <input 
      type="date" 
      name="dueDate" 
      value={dueDate}
      onChange={handleChange}
    />
  </div>
  
  <div className={styles.buttons}>
    <button type="submit">Save</button>
    <button type="button" onClick={onCancel}>Cancel</button>
  </div>
</form>
```

### Rendered Output (Modal Wrapper)

```
<div className={styles.modal}>
  <div className={styles.overlay} onClick={onCancel} />
  <div className={styles.content}>
    <h2>{mode === "create" ? "New Task" : "Edit Task"}</h2>
    <TaskForm mode={mode} task={task} onSave={onSave} onCancel={onCancel} />
  </div>
</div>
```

---

## Behavior

1. **On render (create mode)**: Initialize form with empty fields; default priority = "Medium"
2. **On render (edit mode)**: Pre-fill form with existing task data
3. **On change**: Update local form state; clear validation error for that field
4. **On submit**: Validate required fields (title, priority); if valid, call onSave with form data; if invalid, show error messages
5. **On cancel**: Close form/modal without saving; discard changes

---

## Validation Rules

| Field | Validation |
|-------|-----------|
| Title | Required, 1-200 characters. Show "Title is required" if empty. |
| Description | Optional, 0-2000 characters. No error. |
| Priority | Required, one of High/Medium/Low. Defaults to Medium. |
| Due Date | Optional, valid date format (YYYY-MM-DD). Show format error if invalid. |

---

## Success Criteria

- [ ] Form displays with all fields (create mode)
- [ ] Form pre-fills with existing data (edit mode)
- [ ] Title validation shows error when empty on submit
- [ ] Required fields have clear labels with asterisks (*)
- [ ] Submit button is disabled until title is entered (optional UX enhancement)
- [ ] Cancel button closes form without saving
- [ ] Form submits valid data to onSave callback
- [ ] Modal backdrop click closes form
