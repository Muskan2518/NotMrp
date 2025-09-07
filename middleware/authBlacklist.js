const BlacklistedToken = require('../models/BlacklistedToken');

const authBlacklist = async (req, res, next) => {
  const token = req.header('Authorization') ? req.header('Authorization').replace('Bearer ', '') : null;
  
  if (!token) {
    return next(); // Let the next middleware handle a missing token
  }

  try {
    const isBlacklisted = await BlacklistedToken.findOne({ token });

    if (isBlacklisted) {
      return res.status(401).json({ msg: 'Unauthorized: Token is blacklisted' });
    }
    next();
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = authBlacklist;