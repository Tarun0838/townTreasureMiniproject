const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { 
    getAllPlaces, 
    getPlaceById, 
    createPlace, 
    deletePlace,
    upload 
} = require('../controllers/placeController');

// Public routes
router.get('/', getAllPlaces);
router.get('/:id', getPlaceById);

// Protected routes (require login)
router.post('/', authMiddleware, upload.array('media', 5), createPlace);
router.delete('/:id', authMiddleware, deletePlace);

module.exports = router;