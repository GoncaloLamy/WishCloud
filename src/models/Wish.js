const mongoose = require('mongoose');

const wishSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true }
  },
  {
    toJSON: {
      virtuals: true,
      transform: (_doc, wish) => {
        delete wish._id;
        delete wish.__v;
        return wish;
      }
    }
  }
);

module.exports = mongoose.models.Wish || mongoose.model('Wish', wishSchema);
