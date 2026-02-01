/**
 * Authentication Middleware
 * Handles session-based authentication for admin routes
 */

const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  
  return res.status(401).json({
    success: false,
    message: 'Unauthorized. Please login first.',
  });
};

const isLoggedIn = (req, res, next) => {
  if (req.session && req.session.isAdmin) {
    return res.status(400).json({
      success: false,
      message: 'Already logged in',
    });
  }
  
  return next();
};

module.exports = {
  isAuthenticated,
  isLoggedIn,
};
