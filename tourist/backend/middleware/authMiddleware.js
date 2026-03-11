const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const tokenHeader = req.headers.authorization;
    
    if (!tokenHeader) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const token = tokenHeader.startsWith('Bearer ') 
      ? tokenHeader.slice(7) 
      : tokenHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

const roleMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }
    next();
  };
};

module.exports = { authMiddleware, roleMiddleware };
