const { pool } = require('../config/database');
const { validationResult } = require('express-validator');

// Get recent 5 incomplete task
 
exports.getTasks = async (req, res) => {
  try {
    const [task] = await pool.query(
      'SELECT * FROM task WHERE completed = FALSE ORDER BY created_at DESC LIMIT 5'
    );

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task',
    });
  }
};

// Get all task (for testing)

exports.getAllTasks = async (req, res) => {
  try {
    const [task] = await pool.query('SELECT * FROM task ORDER BY created_at DESC');
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error('Error fetching all task:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch all task' });
  }
};

// Create a new task

exports.createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  const { title, description } = req.body;

  try {
    const [result] = await pool.query(
      'INSERT INTO task (title, description) VALUES (?, ?)',
      [title, description || null]
    );

    const [newTask] = await pool.query('SELECT * FROM task WHERE id = ?', [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask[0],
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ success: false, message: 'Failed to create task' });
  }
};

// mark task as completed

exports.completeTask = async (req, res) => {
  const { id } = req.params;

  try {
    const [task] = await pool.query('SELECT * FROM task WHERE id = ?', [id]);
    if (task.length === 0) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    await pool.query('UPDATE task SET completed = TRUE WHERE id = ?', [id]);

    const [updatedTask] = await pool.query('SELECT * FROM task WHERE id = ?', [id]);

    res.status(200).json({
      success: true,
      message: 'Task marked as completed',
      data: updatedTask[0],
    });
  } catch (error) {
    console.error('Error completing task:', error);
    res.status(500).json({ success: false, message: 'Failed to complete task' });
  }
};
