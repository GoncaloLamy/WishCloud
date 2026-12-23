const userService = require('../service/userService');

async function getUsers(req, res) {
  const users = await userService.getUsers();
  res.status(200).json(users);
}

async function getUserById(req, res) {
  const user = await userService.getUserById(req.params.id);
  res.status(200).json(user);
}

module.exports = { getUsers, getUserById };
