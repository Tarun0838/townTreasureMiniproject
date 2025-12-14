const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getPlaceReviews, addReview, deleteReview } = require('../controllers/reviewController');

// Public route
router.get('/:placeId', getPlaceReviews);

// Protected routes
router.post('/', authMiddleware, addReview);
router.delete('/:id', authMiddleware, deleteReview);

module.exports = router;