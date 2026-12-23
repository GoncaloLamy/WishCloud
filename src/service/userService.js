const mongoose = require('mongoose');
const userRepository = require('../repository/userRepository');

async function getUsers() {
  return userRepository.findAll();
}

async function getUserById(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('Invalid user id');
    error.statusCode = 400;
    throw error;
  }

  const user = await userRepository.findById(id);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return user;
}

async function seedUsers(users) {
  const existingUsers = await userRepository.findAll();
  if (existingUsers.length === 0) {
    return userRepository.createMany(users);
  }
  return existingUsers;
}

module.exports = { getUsers, getUserById, seedUsers };
