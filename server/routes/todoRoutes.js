const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// POST create
router.post('/', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) return res.status(400).json({ error: 'Text required' });
    const todo = await Todo.create({ text: text.trim() });
    res.status(201).json(todo);
  } catch (e) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// PATCH update text
router.patch('/:id', async (req, res) => {
  try {
    const { text } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { ...(text && { text: text.trim() }) },
      { new: true }
    );
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json(todo);
  } catch (e) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// PATCH toggle complete
router.patch('/:id/toggle', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (e) {
    res.status(500).json({ error: 'Failed to toggle todo' });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

module.exports = router;
