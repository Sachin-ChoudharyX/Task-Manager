import React from 'react';
import styles from './TaskCard.module.css';
import { formatDate, isOverdue } from '../utils/taskHelpers';

export default function TaskCard({ task, onEdit, onDelete, onToggle }) {
  const overdue = isOverdue(task.dueDate, task.status);
  const priorityClass = task.priority.toLowerCase();

  return (
    <div className={`${styles.card} ${styles[task.status.toLowerCase()]}`}>
      <div className={styles.checkbox}>
        <input
          type="checkbox"
          checked={task.status === 'Completed'}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark ${task.title} as ${task.status === 'Completed' ? 'pending' : 'completed'}`}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{task.title}</h3>
          <span className={`${styles.priority} ${styles[priorityClass]}`}>
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className={styles.description}>{task.description}</p>
        )}

        <div className={styles.meta}>
          {task.dueDate && (
            <span className={`${styles.dueDate} ${overdue ? styles.overdue : ''}`}>
              📅 {formatDate(task.dueDate)}
              {overdue && <span className={styles.overdueLabel}> (Overdue)</span>}
            </span>
          )}
          <span className={styles.status}>{task.status}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          onClick={() => onEdit(task)}
          className={styles.editBtn}
          title="Edit task"
          aria-label={`Edit ${task.title}`}
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className={styles.deleteBtn}
          title="Delete task"
          aria-label={`Delete ${task.title}`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
