const mongoose = require('mongoose');
const wishRepository = require('../repository/wishRepository');

async function getWishes() {
  return wishRepository.findAll();
}

async function getWishById(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid wish id');
    error.statusCode = 400;
    throw error;
  }

  const wish = await wishRepository.findById(id);
  if (!wish) {
    const error = new Error('Wish not found');
    error.statusCode = 404;
    throw error;
  }

  return wish;
}

async function seedWishes(wishes) {
  const existingWishes = await wishRepository.findAll();
  if (existingWishes.length === 0) {
    return wishRepository.createMany(wishes);
  }
  return existingWishes;
}

module.exports = { getWishes, getWishById, seedWishes };
