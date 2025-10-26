const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all task
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM task ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ message: 'Server error fetching task' });
  }
});

// POST a new task
router.post('/', async (req, res) => {
  const { title, description } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO task (title, description) VALUES (?, ?)',
      [title, description]
    );
    res.status(201).json({ id: result.insertId, title, description, completed: false });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: 'Server error creating task' });
  }
});

// PUT a task
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  try {
    await db.query(
      'UPDATE task SET title=?, description=?, completed=? WHERE id=?',
      [title, description, completed, id]
    );
    res.json({ message: 'Task updated successfully' });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ message: 'Server error updating task' });
  }
});

// DELETE a task
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM task WHERE id = ?', [id]);
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ message: 'Server error deleting task' });
  }
});

module.exports = router;
