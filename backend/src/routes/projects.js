const express = require('express');
const projectController = require('../controllers/projectController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

/**
 * Projects Routes
 * @route /api/projects
 */

// Public routes
// @route   GET /api/projects
// @desc    Get all featured projects
// @access  Public
router.get('/', projectController.getAllProjects);

// @route   GET /api/projects/:id
// @desc    Get single project
// @access  Public
router.get('/:id', projectController.getProject);

// Admin routes (Protected)
// @route   GET /api/projects/admin/all
// @desc    Get all projects (including non-featured)
// @access  Private
router.get('/admin/all', isAuthenticated, projectController.getAllProjectsAdmin);

// @route   POST /api/projects/admin
// @desc    Create new project
// @access  Private
router.post('/admin', isAuthenticated, projectController.createProject);

// @route   PUT /api/projects/admin/:id
// @desc    Update project
// @access  Private
router.put('/admin/:id', isAuthenticated, projectController.updateProject);

// @route   DELETE /api/projects/admin/:id
// @desc    Delete project
// @access  Private
router.delete('/admin/:id', isAuthenticated, projectController.deleteProject);

module.exports = router;
