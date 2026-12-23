function getStatus(req, res) {
  res.status(200).json({ status: 'WishList Server is running' });
}

module.exports = { getStatus };