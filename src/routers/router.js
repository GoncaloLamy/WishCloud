const express = require('express');
const rootController = require('../controllers/rootController');
const wishController = require('../controllers/wishController');

const router = express.Router();

router.get('/', rootController.getStatus);
router.get('/api/wishes', wishController.getWishes);
router.post('/api/wishes', wishController.createWish);
router.get('/api/wishes/:id', wishController.getWishById);

module.exports = router;