import React from 'react';
import { TaskProvider } from './context/TaskContext.jsx';
import Dashboard from './components/Dashboard';
import './App.css';

export default function App() {
  return (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );
}
