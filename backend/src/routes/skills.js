const express = require('express');
const skillsController = require('../controllers/skillsController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

/**
 * Skills Routes
 * @route /api/skills
 */

// @route   GET /api/skills
// @desc    Get all skills
// @access  Public
router.get('/', skillsController.getAllSkills);

// @route   PUT /api/skills/admin/:category
// @desc    Update skills by category
// @access  Private
router.put('/admin/:category', isAuthenticated, skillsController.updateSkills);

module.exports = router;
