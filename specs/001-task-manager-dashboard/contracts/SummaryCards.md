# Component Contract: SummaryCards

**Component**: SummaryCards  
**Location**: `frontend/src/components/SummaryCards/SummaryCards.jsx`  
**Max Size**: 80-120 LOC (including JSX)  
**Responsibility**: Display four summary metric cards (Total, Completed, Pending, Due Soon)

---

## Interface

### Props

```javascript
{
  total: number,         // Total task count
  completed: number,     // Completed task count
  pending: number,       // Pending task count
  dueSoon: number        // Tasks due within 7 days
}
```

### Rendered Output

```
<div className={styles.summaryCards}>
  <SummaryCard label="Total Tasks" value={total} icon="📊" />
  <SummaryCard label="Completed" value={completed} icon="✅" />
  <SummaryCard label="Pending" value={pending} icon="⏳" />
  <SummaryCard label="Due Soon" value={dueSoon} icon="📅" />
</div>
```

---

## SummaryCard (Child Component)

**Max Size**: 50-80 LOC  
**Props**: `{ label: string, value: number, icon: string }`  
**Renders**: Card with label, icon, and large number value

---

## Success Criteria

- [ ] All four cards render with correct labels
- [ ] All values update when task data changes
- [ ] Cards are responsive and display in grid layout
- [ ] Visual design is modern and clean
