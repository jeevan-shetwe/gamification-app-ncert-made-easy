const jwt = require('jsonwebtoken');
const { models } = require('../../config/sequelize');

exports.requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

    const user = await models.users.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid token user' });
    }

    if (!user.is_verified) {
      return res.status(403).json({ success: false, message: 'Please verify your account using OTP' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};
