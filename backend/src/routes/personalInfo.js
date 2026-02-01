const express = require('express');
const personalInfoController = require('../controllers/personalInfoController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

/**
 * Personal Info Routes
 * @route /api/personal-info
 */

// @route   GET /api/personal-info
// @desc    Get personal information
// @access  Public
router.get('/', personalInfoController.getPersonalInfo);

// @route   PUT /api/personal-info/admin
// @desc    Update personal information
// @access  Private
router.put('/admin', isAuthenticated, personalInfoController.updatePersonalInfo);

module.exports = router;
