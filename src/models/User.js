const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }
  },
  {
    toJSON: {
      virtuals: true,
      transform: (_doc, user) => {
        delete user._id;
        delete user.__v;
        return user;
      }
    }
  }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
