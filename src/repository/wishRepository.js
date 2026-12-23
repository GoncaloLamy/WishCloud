const Wish = require('../models/Wish');

function findAll() {
  return Wish.find().exec();
}

function findById(id) {
  return Wish.findById(id).exec();
}

function create(wish) {
  return Wish.create(wish);
}

function createMany(wishes) {
  return Wish.insertMany(wishes);
}

module.exports = { findAll, findById, create, createMany };
