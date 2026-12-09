const passport = require('passport');
const User = require('../models/user');

const register = async (req, res, next) => {
  const { name, email, password } = req.body || {};

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof password !== 'string' || password.length < 8 || password.length > 128
  ) {
    return res.status(400).json({
      message: 'Enter a name, a valid email, and a password of 8 to 128 characters.'
    });
  }

  try {
    const user = new User({ name, email });
    user.setPassword(password);
    await user.save();

    return res.status(201).json({ token: user.generateJWT() });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    return next(error);
  }
};

const login = (req, res, next) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== 'string' || !email.trim() ||
    typeof password !== 'string' || !password || password.length > 128
  ) {
    return res.status(400).json({ message: 'Enter your email and password.' });
  }

  return passport.authenticate('local', { session: false }, (error, user) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    try {
      return res.status(200).json({ token: user.generateJWT() });
    } catch (error) {
      return next(error);
    }
  })(req, res, next);
};

module.exports = { register, login };