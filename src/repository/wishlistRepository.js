const Wishlist = require('../models/Wishlist');

function findAll() {
  return Wishlist.find().populate('ownerId').populate('wishId').exec();
}

function findById(id) {
  return Wishlist.findById(id).populate('ownerId').populate('wishId').exec();
}

function create(wishlist) {
  return Wishlist.create(wishlist).then((created) =>
    Wishlist.findById(created._id).populate('ownerId').populate('wishId').exec()
  );
}

function createMany(wishlists) {
  return Wishlist.insertMany(wishlists);
}

function reserveOne(wishlistId, wishId, reservedUserId) {
  return Wishlist.findOneAndUpdate(
    {
      _id: wishlistId,
      wishId,
      reservations: {
        $not: {
          $elemMatch: { wishId, reserved: true }
        }
      }
    },
    {
      $push: {
        reservations: { wishId, reserved: true, reservedUserId }
      }
    },
    { new: true, runValidators: true }
  ).then((wishlist) => {
    if (!wishlist) {
      return null;
    }
    return Wishlist.findById(wishlist._id).populate('ownerId').populate('wishId').exec();
  });
}

function releaseOne(wishlistId, wishId, reservedUserId) {
  return Wishlist.findOneAndUpdate(
    {
      _id: wishlistId,
      reservations: {
        $elemMatch: { wishId, reserved: true, reservedUserId }
      }
    },
    {
      $pull: {
        reservations: { wishId, reserved: true, reservedUserId }
      }
    },
    { new: true, runValidators: true }
  ).then((wishlist) => {
    if (!wishlist) {
      return null;
    }
    return Wishlist.findById(wishlist._id).populate('ownerId').populate('wishId').exec();
  });
}

module.exports = { findAll, findById, create, createMany, reserveOne, releaseOne };
