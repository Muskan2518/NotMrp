
const User = require('../models/userSchema');

exports.validateRegistration = async (req, res, next) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  try {
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ msg: 'User with that username or email already exists' });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};