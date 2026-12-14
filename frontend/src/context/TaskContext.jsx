import React, { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('taskflow_tasks');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setTasks(parsed.tasks || []);
      } catch (e) {
        console.error('Failed to parse stored tasks:', e);
        setTasks([]);
      }
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (tasks.length >= 0) {
      const data = {
        version: '1.0.0',
        lastSynced: new Date().toISOString(),
        tasks: tasks
      };
      localStorage.setItem('taskflow_tasks', JSON.stringify(data));
    }
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {
      id: task.id || crypto.randomUUID(),
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'Medium',
      dueDate: task.dueDate || null,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      lastModifiedAt: null
    };
    setTasks([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates, lastModifiedAt: new Date().toISOString() } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(tasks.map(t => 
      t.id === id 
        ? { ...t, status: t.status === 'Pending' ? 'Completed' : 'Pending', lastModifiedAt: new Date().toISOString() }
        : t
    ));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, toggleStatus, setTasks }}>
      {children}
    </TaskContext.Provider>
  );
}
