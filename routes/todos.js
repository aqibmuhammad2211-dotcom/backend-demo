const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const protect = require('../middleware/auth');

// All routes below are protected — token required

// GET all todos for logged in user
router.get('/', protect, async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id });
    res.json({ success: true, count: todos.length, data: todos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create a todo
router.post('/', protect, async (req, res) => {
  try {
    const todo = await Todo.create({ title: req.body.title, user: req.user._id });
    res.status(201).json({ success: true, data: todo });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT update a todo (title and/or completed)
router.put('/:id', protect, async (req, res) => {
  try {
    const updates = {};
    if (req.body.title !== undefined) updates.title = req.body.title;
    if (req.body.completed !== undefined) updates.completed = req.body.completed;

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, data: todo });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE a todo
router.delete('/:id', protect, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, message: 'Todo deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
