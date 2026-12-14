# Component Contract: TaskCard

**Component**: TaskCard  
**Location**: `frontend/src/components/TaskCard/TaskCard.jsx`  
**Max Size**: 80-120 LOC  
**Responsibility**: Display a single task with its details, status, and action buttons

---

## Interface

### Props

```javascript
{
  task: Task,                    // Task object to display
  onEdit: (id: string) => void,  // Callback when Edit button clicked
  onDelete: (id: string) => void,// Callback when Delete button clicked
  onToggle: (id: string) => void // Callback when status checkbox toggled
}
```

### Rendered Output

```
<div className={styles.taskCard}>
  <div className={styles.left}>
    <input 
      type="checkbox" 
      checked={task.status === "Completed"}
      onChange={() => onToggle(task.id)}
      className={styles.checkbox}
    />
    <div className={styles.content}>
      <h3 className={task.status === "Completed" ? styles.completed : ""}>
        {task.title}
      </h3>
      <p className={styles.description}>{task.description}</p>
      <div className={styles.meta}>
        <span className={`${styles.priority} ${styles[task.priority.toLowerCase()]}`}>
          {task.priority}
        </span>
        {task.dueDate && (
          <span className={styles.dueDate}>Due: {formatDate(task.dueDate)}</span>
        )}
        <span className={styles.status}>
          {task.status}
        </span>
      </div>
    </div>
  </div>
  
  <div className={styles.actions}>
    <button onClick={() => onEdit(task.id)} className={styles.editBtn}>
      Edit
    </button>
    <button onClick={() => onDelete(task.id)} className={styles.deleteBtn}>
      Delete
    </button>
  </div>
</div>
```

---

## Visual Indicators

| Element | Styling |
|---------|---------|
| **Completed Task** | Title has strikethrough; card has lighter/faded color; status shows "Completed" |
| **Priority Badge** | Color-coded: High = red, Medium = orange, Low = green |
| **Due Date** | Shows formatted date (e.g., "Dec 15, 2026"); highlight if due soon (within 7 days) |
| **Action Buttons** | Edit (pencil icon or text), Delete (trash icon or text); hover effects |

---

## Success Criteria

- [ ] Task title, description, priority, due date display correctly
- [ ] Completed tasks show visual difference (strikethrough, faded)
- [ ] Checkbox toggles status and visually updates card
- [ ] Edit button triggers onEdit callback
- [ ] Delete button triggers onDelete callback (with optional confirmation)
- [ ] Priority badge shows correct color
- [ ] Component is responsive and fits in task list layout
- [ ] All text is readable and contrast is sufficient
