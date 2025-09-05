import Task from '../models/Task.js';
import { isValidObjectId } from '../utils/validateObjectId.js';

export const createTask = async (req, res) => {
  const { title, description = '', status = 'pending' } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }
  const task = await Task.create({ title, description, status });
  res.status(201).json({ success: true, data: task });
};

export const getTasks = async (req, res) => {
  const { q, status } = req.query;
  const query = {};
  if (status) query.status = status;
  if (q) query.$text = { $search: q };
  const tasks = await Task.find(query).sort({ createdAt: -1 });
  res.json({ success: true, data: tasks });
};

export const getTask = async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }
  const task = await Task.findById(id);
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.json({ success: true, data: task });
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }
  const allowed = ['title', 'description', 'status'];
  const updates = Object.fromEntries(
    Object.entries(req.body).filter(([k]) => allowed.includes(k))
  );
  const task = await Task.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.json({ success: true, data: task });
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }
  const task = await Task.findByIdAndDelete(id);
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.status(204).send();
};