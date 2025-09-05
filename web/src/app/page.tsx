'use client';

import { useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';

type Task = {
  _id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: string;
  updatedAt: string;
};

const statuses = ['pending', 'in-progress', 'completed'] as const;

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (q) params.q = q;
      if (status) params.status = status;
      const { data } = await api.get('/tasks', { params });
      setTasks(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [refreshKey]);

  const createTask = async () => {
    if (!title.trim()) return;
    await api.post('/tasks', { title, description });
    setTitle('');
    setDescription('');
    setRefreshKey(x => x + 1);
  };

  const toggleStatus = async (task: Task) => {
    const next =
      task.status === 'pending' ? 'in-progress' :
      task.status === 'in-progress' ? 'completed' : 'pending';
    await api.patch(`/tasks/${task._id}`, { status: next });
    setRefreshKey(x => x + 1);
  };

  const removeTask = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setRefreshKey(x => x + 1);
  };

  const rows = useMemo(() => tasks.map(t => (
    <tr key={t._id}>
      <td>{t.title}</td>
      <td>{t.description}</td>
      <td>
        <span className={`status ${t.status}`}>{t.status}</span>
      </td>
      <td>
        <button onClick={() => toggleStatus(t)} className="primary" style={{ marginRight: '0.5rem' }}>
          Next
        </button>
        <button onClick={() => removeTask(t._id)} className="danger">
          Delete
        </button>
      </td>
    </tr>
  )), [tasks]);

  return (
    <main>
      <div className="container">
        <header>
          <h1>Task Manager</h1>
          <p>Organize, track, and complete your tasks with ease</p>
        </header>

        <div className="form-grid">
          <div className="card form-section">
            <h2>Search & Filter</h2>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search title/description"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => setRefreshKey(x => x + 1)} className="primary">
              Apply
            </button>
          </div>

          <div className="card form-section">
            <h2>Create Task</h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
            />
            <button onClick={createTask} className="success">
              Add
            </button>
          </div>
        </div>

        <div className="card table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? <tr><td colSpan={4}>Loading...</td></tr>
                : rows.length
                  ? rows
                  : <tr><td colSpan={4}>No tasks found</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}