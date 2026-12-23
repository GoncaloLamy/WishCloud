const express = require('express');
const rootController = require('../controllers/rootController');
const wishController = require('../controllers/wishController');
const userController = require('../controllers/userController');
const wishlistController = require('../controllers/wishlistController');

const router = express.Router();

router.get('/', rootController.getStatus);
router.get('/api/wishes', wishController.getWishes);
router.post('/api/wishes', wishController.createWish);
router.get('/api/wishes/:id', wishController.getWishById);
router.get('/api/users', userController.getUsers);
router.get('/api/users/:id', userController.getUserById);
router.get('/api/wishlists', wishlistController.getWishlists);
router.post('/api/wishlists', wishlistController.createWishlist);
router.get('/api/wishlists/:id', wishlistController.getWishlistById);
router.post('/api/reservations', wishlistController.reserveWish);
router.delete('/api/reservations', wishlistController.releaseWish);

module.exports = router;