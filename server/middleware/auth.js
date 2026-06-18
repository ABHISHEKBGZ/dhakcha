const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/appConfig');

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'लॉगिन आवश्यक है (Token required)' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'अमान्य या पुराना सत्र, कृपया पुनः लॉगिन करें (Invalid token)' });
  }
}

module.exports = authMiddleware;
