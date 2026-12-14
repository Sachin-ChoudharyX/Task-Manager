import React, { useState } from 'react';
import { useTaskManager } from '../hooks/useTaskManager';
import SummaryCard from './SummaryCard';
import ProgressBar from './ProgressBar';
import FilterControls from './FilterControls';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import { exportTasksAsJSON, importTasksFromJSON, mergeImportedTasks } from '../utils/importExport';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { tasks, createTask, editTask, removeTask, toggleTaskStatus, getFilteredTasks, getSummary } = useTaskManager();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const summary = getSummary();
  const filteredTasks = getFilteredTasks(search, statusFilter, priorityFilter);

  const handleAddTask = (taskData) => {
    createTask(taskData.title, taskData.description, taskData.priority, taskData.dueDate);
    setShowForm(false);
  };

  const handleEditTask = (taskData) => {
    if (editingTask) {
      editTask(editingTask.id, taskData);
      setEditingTask(null);
      setShowForm(false);
    }
  };

  const handleDeleteTask = (id) => {
    if (confirm('Are you sure you want to delete this task?')) {
      removeTask(id);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleExport = () => {
    exportTasksAsJSON(tasks);
  };

  const handleImport = async (file) => {
    try {
      const importedTasks = await importTasksFromJSON(file);
      const merged = mergeImportedTasks(tasks, importedTasks);
      tasks.length = 0;
      tasks.push(...merged);
      alert('Tasks imported successfully!');
    } catch (error) {
      alert('Error importing tasks: ' + error.message);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className={styles.title}>📋 Taskflow</h1>
        <div className={styles.headerActions}>
          <label className={styles.importBtn}>
            📥 Import
            <input
              type="file"
              accept=".json"
              onChange={(e) => e.target.files?.[0] && handleImport(e.target.files[0])}
              style={{ display: 'none' }}
              aria-label="Import tasks from JSON file"
            />
          </label>
          <button onClick={handleExport} className={styles.exportBtn}>
            📤 Export
          </button>
          <button
            onClick={() => {
              setEditingTask(null);
              setShowForm(!showForm);
            }}
            className={styles.createBtn}
            aria-label="Create new task"
          >
            ➕ New Task
          </button>
        </div>
      </header>

      {showForm && (
        <TaskForm
          onSubmit={editingTask ? handleEditTask : handleAddTask}
          initialData={editingTask}
          onCancel={handleCancelForm}
        />
      )}

      <section className={styles.summarySection}>
        <SummaryCard
          title="Total Tasks"
          value={summary.total}
          icon="📊"
          color="blue"
        />
        <SummaryCard
          title="Completed"
          value={summary.completed}
          icon="✅"
          color="green"
        />
        <SummaryCard
          title="Pending"
          value={summary.pending}
          icon="⏳"
          color="orange"
        />
        <SummaryCard
          title="Due Soon"
          value={summary.dueSoon}
          icon="🔔"
          color="red"
        />
      </section>

      <ProgressBar completed={summary.completed} total={summary.total} />

      <FilterControls
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
      />

      <section className={styles.tasksSection}>
        {filteredTasks.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📭</div>
            <p className={styles.emptyText}>
              {tasks.length === 0
                ? 'No tasks yet. Create your first task to get started!'
                : 'No tasks match your filters.'}
            </p>
          </div>
        ) : (
          <div className={styles.tasksList}>
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditClick}
                onDelete={handleDeleteTask}
                onToggle={toggleTaskStatus}
              />
            ))}
          </div>
        )}
      </section>

      <footer className={styles.footer}>
        <p>Taskflow © 2024 | All tasks saved to your browser locally</p>
      </footer>
    </div>
  );
}
