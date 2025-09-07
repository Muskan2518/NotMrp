const bcrypt = require('bcryptjs');
const User = require('../models/userSchema'); // Assuming this is your Mongoose model
const { signJwt } = require('../utils/jwtUtils'); // Import the new utility function

// The register function
exports.register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Check if user already exists (as a safety net)
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ msg: 'User with that email already exists' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create and save new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    // The user's ID is used as the businessId for data isolation.
    const payload = {
      user: {
        id: newUser.id,
        businessId: newUser.id,
      },
    };

    // Use the utility function to sign the JWT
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
    // 1. Check if user exists by email
    const user = await User.findOne({ email });
    if (!user) {
      // If the user isn't found, return an error
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // 2. Compare the provided password with the hashed password in the database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // If the passwords don't match, return an error
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // 3. Create a JWT payload
    const payload = {
      user: {
        id: user.id,
        businessId: user.id,
      },
    };

    // 4. Sign and return the JWT
    const token = await signJwt(payload);

    res.json({ token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};