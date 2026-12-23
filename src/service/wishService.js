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

async function createWish(input) {
  const title = input && input.title;
  const description = input && input.description;

  if (typeof title !== 'string' || title.trim() === '') {
    const error = new Error('Titel mangler');
    error.statusCode = 400;
    throw error;
  }

  if (/\d/.test(title)) {
    const error = new Error('Titlen må ikke indeholde tal');
    error.statusCode = 400;
    throw error;
  }

  if (typeof description !== 'string' || description.trim() === '') {
    const error = new Error('Beskrivelse mangler');
    error.statusCode = 400;
    throw error;
  }

  return wishRepository.create({
    title: title.trim(),
    description: description.trim()
  });
}

async function seedWishes(wishes) {
  const existingWishes = await wishRepository.findAll();
  if (existingWishes.length === 0) {
    return wishRepository.createMany(wishes);
  }
  return existingWishes;
}

module.exports = { getWishes, getWishById, createWish, seedWishes };
