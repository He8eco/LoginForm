import AddTaskForm from './components/AddTaskForm';
import { useState, useCallback } from 'react';
import type { Task, TaskId } from './types';
import TaskList from './components/TaskList';
import LoginForm from './components/LoginForm';
import './index.css';

function createId(): TaskId {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = useCallback((title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks(prev => [
      { id: createId(), title: trimmed, completed: false },
      ...prev,
    ]);
  }, []);

  const toggleTask = useCallback((id: TaskId) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }, []);

  const deleteTask = useCallback((id: TaskId) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const remaining = tasks.filter(t => !t.completed).length;
  return (
    <div style={{ maxWidth: 640, margin: '32px auto', padding: 16 }}>
      <LoginForm />

      <h1>To-Do</h1>
      <AddTaskForm onAdd={addTask} />
      <p style={{ opacity: 0.7, marginTop: 12 }}>
        Всего: {tasks.length}. Осталось: {remaining}
      </p>
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}
