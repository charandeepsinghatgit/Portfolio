const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const { isAuthenticated, isLoggedIn } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

/**
 * Auth Routes
 * @route /api/auth
 */

// @route   POST /api/auth/login
// @desc    Login admin
// @access  Public
router.post(
  '/login',
  isLoggedIn,
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validate,
  authController.login
);

// @route   POST /api/auth/logout
// @desc    Logout admin
// @access  Private
router.post('/logout', isAuthenticated, authController.logout);

// @route   GET /api/auth/status
// @desc    Check auth status
// @access  Public
router.get('/status', authController.getStatus);

// @route   POST /api/auth/change-password
// @desc    Change admin password
// @access  Private
router.post(
  '/change-password',
  isAuthenticated,
  [
    body('currentPassword')
      .notEmpty()
      .withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters'),
  ],
  validate,
  authController.changePassword
);

module.exports = router;
