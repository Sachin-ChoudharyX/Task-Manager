export function generateTaskId() {
  return crypto.randomUUID();
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function isOverdue(dueDate, status) {
  if (!dueDate || status === 'Completed') return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  return due < today;
}

export function getDaysUntilDue(dueDate) {
  if (!dueDate) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  const diffTime = due - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function validateTask(title, priority, dueDate) {
  const errors = {};
  
  if (!title || title.trim().length === 0) {
    errors.title = 'Title is required';
  } else if (title.length > 200) {
    errors.title = 'Title must be 200 characters or less';
  }

  if (priority && !['High', 'Medium', 'Low'].includes(priority)) {
    errors.priority = 'Priority must be High, Medium, or Low';
  }

  if (dueDate) {
    const date = new Date(dueDate);
    if (isNaN(date.getTime())) {
      errors.dueDate = 'Invalid date format';
    }
  }

  return errors;
}
