const bcrypt = require('bcryptjs');
const User = require('../models/userSchema'); 
const { signJwt } = require('../utils/jwtUtils'); 
const BlacklistedToken = require('../models/BlacklistedToken'); 
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ msg: 'User with that email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    const payload = {
      user: {
        id: newUser.id,
        businessId: newUser.id,
      },
    };

    const token = await signJwt(payload);
    
    res.status(201).json({ msg: 'User registered successfully', token });
    
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const payload = {
      user: {
        id: user.id,
        businessId: user.id,
      },
    };

    const token = await signJwt(payload);

    res.json({ token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};



exports.logout = async (req, res) => {
  const token = req.header('Authorization').replace('Bearer ', '');

  try {
    const decoded = jwt.decode(token);
    if (!decoded || !decoded.exp) {
      return res.status(400).json({ msg: 'Invalid token' });
    }

    const expiresAt = new Date(decoded.exp * 1000);

    await BlacklistedToken.create({
      token,
      expiresAt,
    });

    res.status(200).json({ msg: 'Logout successful, token blacklisted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};