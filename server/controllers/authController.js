const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// @POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, interests, skills } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: '❌ Email already registered' });
    }

    const user = await User.create({ name, email, password, interests, skills });
    const token = generateToken(user._id);

    res.status(201).json({
      message: '✅ Registration successful!',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        interests: user.interests,
        skills: user.skills,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: '❌ Invalid email or password' });
    }

    const token = generateToken(user._id);

    res.json({
      message: '✅ Login successful!',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        interests: user.interests,
        skills: user.skills,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/auth/me  (protected)
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @PUT /api/auth/profile  (protected)
const updateProfile = async (req, res) => {
  try {
    const { name, bio, interests, skills } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, bio, interests, skills },
      { new: true }
    );
    res.json({ message: '✅ Profile updated!', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { register, login, getMe, updateProfile };