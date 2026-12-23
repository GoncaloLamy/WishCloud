const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    wishId: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Wish',
      required: true
    }]
  },
  {
    toJSON: {
      virtuals: true,
      transform: (_doc, wishlist) => {
        delete wishlist._id;
        delete wishlist.__v;
        return wishlist;
      }
    }
  }
);

module.exports = mongoose.models.Wishlist || mongoose.model('Wishlist', wishlistSchema);
