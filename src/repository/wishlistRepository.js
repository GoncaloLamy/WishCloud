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

module.exports = { findAll, findById, create, createMany };
