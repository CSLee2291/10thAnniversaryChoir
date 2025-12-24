/**
 * Authentication Middleware
 * Protects admin routes by checking session authentication
 */

function requireAuth(req, res, next) {
  if (req.session && req.session.authenticated === true) {
    return next();
  }

  res.status(401).json({
    success: false,
    message: '請先登入'
  });
}

module.exports = { requireAuth };
