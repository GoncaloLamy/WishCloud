const wishService = require('../service/wishService');

async function getWishes(req, res) {
  const wishes = await wishService.getWishes();
  res.status(200).json(wishes);
}

async function getWishById(req, res) {
  const wish = await wishService.getWishById(req.params.id);
  res.status(200).json(wish);
}

async function createWish(req, res) {
  const wish = await wishService.createWish(req.body);
  res.status(201).json(wish);
}

module.exports = { getWishes, getWishById, createWish };
