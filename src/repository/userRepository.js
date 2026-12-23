const User = require('../models/User');

function findAll() {
  return User.find().exec();
}

function findById(id) {
  return User.findById(id).exec();
}

function createMany(users) {
  return User.insertMany(users);
}

module.exports = { findAll, findById, createMany };
