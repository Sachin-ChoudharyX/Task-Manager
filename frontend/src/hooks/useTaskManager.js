import { useContext, useCallback } from 'react';
import { TaskContext } from '../context/TaskContext.jsx';

export function useTaskManager() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTaskManager must be used within TaskProvider');
  }

  const { tasks, addTask, updateTask, deleteTask, toggleStatus } = context;

  const createTask = useCallback((title, description, priority, dueDate) => {
    return addTask({ title, description, priority, dueDate });
  }, [addTask]);

  const editTask = useCallback((id, updates) => {
    updateTask(id, updates);
  }, [updateTask]);

  const removeTask = useCallback((id) => {
    deleteTask(id);
  }, [deleteTask]);

  const toggleTaskStatus = useCallback((id) => {
    toggleStatus(id);
  }, [toggleStatus]);

  const getFilteredTasks = useCallback((search = '', statusFilter = 'All', priorityFilter = 'All') => {
    return tasks.filter(task => {
      const matchesSearch = search === '' || 
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks]);

  const getDueSoonCount = useCallback((days = 7) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const futureDate = new Date(today);
    futureDate.setDate(futureDate.getDate() + days);

    return tasks.filter(task => {
      if (!task.dueDate) return false;
      const due = new Date(task.dueDate);
      return due >= today && due <= futureDate;
    }).length;
  }, [tasks]);

  const getSummary = useCallback(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const dueSoon = getDueSoonCount();

    return { total, completed, pending, dueSoon };
  }, [tasks, getDueSoonCount]);

  return {
    tasks,
    createTask,
    editTask,
    removeTask,
    toggleTaskStatus,
    getFilteredTasks,
    getSummary,
    getDueSoonCount
  };
}
