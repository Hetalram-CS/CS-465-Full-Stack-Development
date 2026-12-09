const mongoose = require('mongoose');
const crypto = require('node:crypto');
const jwt = require('jsonwebtoken');

const passwordIterations = 210000;

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  name: { type: String, required: true, trim: true },
  hash: { type: String, required: true },
  salt: { type: String, required: true }
});

userSchema.methods.setPassword = function (password) {
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hash = crypto
    .pbkdf2Sync(password, this.salt, passwordIterations, 64, 'sha512')
    .toString('hex');
};

userSchema.methods.validPassword = function (password) {
  const enteredHash = crypto.pbkdf2Sync(
    password, this.salt, passwordIterations, 64, 'sha512'
  );
  const savedHash = Buffer.from(this.hash, 'hex');

  return enteredHash.length === savedHash.length &&
    crypto.timingSafeEqual(enteredHash, savedHash);
};

userSchema.methods.generateJWT = function () {
  return jwt.sign(
    {
      _id: this._id.toString(),
      email: this.email,
      name: this.name
    },
    process.env.JWT_SECRET,
    { algorithm: 'HS256', expiresIn: '1h' }
  );
};

module.exports = mongoose.model('User', userSchema);