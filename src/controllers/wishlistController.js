const wishlistService = require('../service/wishlistService');

async function getWishlists(req, res) {
  const wishlists = await wishlistService.getWishlists(req.get('x-user-id'));
  res.status(200).json(wishlists);
}

async function getWishlistById(req, res) {
  const wishlist = await wishlistService.getWishlistById(
    req.params.id,
    req.get('x-user-id')
  );
  res.status(200).json(wishlist);
}

async function createWishlist(req, res) {
  const wishlist = await wishlistService.createWishlist(req.body);
  res.status(201).json(wishlist);
}

async function reserveWish(req, res) {
  const wish = await wishlistService.reserveWish(req.body);
  res.status(201).json(wish);
}

async function releaseWish(req, res) {
  const wish = await wishlistService.releaseWish(req.body);
  res.status(200).json(wish);
}

module.exports = { getWishlists, getWishlistById, createWishlist, reserveWish, releaseWish };
