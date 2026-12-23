const Wish = require('../models/Wish');

function findAll() {
  return Wish.find().exec();
}

function findById(id) {
  return Wish.findById(id).exec();
}

function createMany(wishes) {
  return Wish.insertMany(wishes);
}

module.exports = { findAll, findById, createMany };
