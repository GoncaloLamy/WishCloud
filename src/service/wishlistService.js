const mongoose = require('mongoose');
const wishlistRepository = require('../repository/wishlistRepository');
const userRepository = require('../repository/userRepository');
const wishRepository = require('../repository/wishRepository');

async function getWishlists(userId) {
  const wishlists = await wishlistRepository.findAll();
  return wishlists.map((wishlist) => formatWishlist(wishlist, userId));
}

async function getWishlistById(id, userId) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid wishlist id');
    error.statusCode = 400;
    throw error;
  }

  const wishlist = await wishlistRepository.findById(id);
  if (!wishlist) {
    const error = new Error('Wishlist not found');
    error.statusCode = 404;
    throw error;
  }

  return formatWishlist(wishlist, userId);
}

async function createWishlist(input) {
  const ownerId = input && input.ownerId;
  const rawWishIds = input && (input.wishIds || input.wishId);
  const wishIds = Array.isArray(rawWishIds) ? rawWishIds : rawWishIds ? [rawWishIds] : [];

  if (!mongoose.isValidObjectId(ownerId)) {
    const error = new Error('Invalid owner id');
    error.statusCode = 404;
    throw error;
  }

  const owner = await userRepository.findById(ownerId);
  if (!owner) {
    const error = new Error('Owner not found');
    error.statusCode = 404;
    throw error;
  }

  if (wishIds.length > 3) {
    const error = new Error('A wishlist may contain at most 3 wishes');
    error.statusCode = 400;
    throw error;
  }

  if (wishIds.length === 0) {
    const error = new Error('A wishlist must contain at least 1 wish');
    error.statusCode = 400;
    throw error;
  }

  for (const wishId of wishIds) {
    if (!mongoose.isValidObjectId(wishId) || !(await wishRepository.findById(wishId))) {
      const error = new Error('Wish not found');
      error.statusCode = 404;
      throw error;
    }
  }

  const wishlist = await wishlistRepository.create({
    ownerId,
    wishId: wishIds
  });

  return formatWishlist(wishlist, null, owner.name);
}

function formatWishlist(wishlist, userId, ownerName) {
  const result = wishlist.toObject ? wishlist.toObject({ virtuals: true }) : { ...wishlist };
  const owner = result.ownerId && typeof result.ownerId === 'object'
    ? result.ownerId
    : null;
  const ownerId = owner ? String(owner._id) : String(result.ownerId);
  const wishlistId = String(result._id || result.id);
  const isOwner = Boolean(userId && String(userId) === ownerId);

  if (isOwner) {
    delete result.reserved;
    delete result.reservation;
    delete result.guestId;
  }

  if (Array.isArray(result.wishId)) {
    result.wishId = result.wishId.map((wish) => {
      if (!wish || typeof wish !== 'object') {
        return wish;
      }

      const formattedWish = { ...wish };
      const wishId = String(formattedWish._id || formattedWish.id);
      delete formattedWish._id;
      delete formattedWish.__v;
      if (isOwner) {
        delete formattedWish.reserved;
      } else if (typeof formattedWish.reserved !== 'boolean') {
        formattedWish.reserved = false;
      }
      return { id: wishId, ...formattedWish };
    });
  }

  const name = ownerName || (owner && owner.name);
  const {
    ownerId: _ownerId,
    ownerName: _ownerName,
    _id: _wishlistId,
    __v: _wishlistVersion,
    id: _wishlistVirtualId,
    ...rest
  } = result;

  return { id: wishlistId, ownerId, ownerName: name, ...rest };
}

module.exports = { getWishlists, getWishlistById, createWishlist };
