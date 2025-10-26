const express = require('express');
const { body } = require('express-validator');
const TaskController = require('../controllers/taskController.js');

const router = express.Router();

// Validation middleware
const validateTask = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 255 })
    .withMessage('Title must not exceed 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters')
];

/**
 * @route   GET /api/task
 * @desc    Get recent 5 incomplete task
 * @access  Public
 */
router.get('/', TaskController.getTasks);

/**
 * @route   GET /api/task/all
 * @desc    Get all task (for testing)
 * @access  Public
 */
router.get('/all', TaskController.getAllTasks);

/**
 * @route   POST /api/task
 * @desc    Create a new task
 * @access  Public
 */
router.post('/', validateTask, TaskController.createTask);

/**
 * @route   PUT /api/task/:id
 * @desc    Mark task as completed
 * @access  Public
 */
router.put('/:id', TaskController.completeTask);

module.exports = router;