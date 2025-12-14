const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { 
    getProfile, 
    updateProfile, 
    updateProfileImage, 
    getUserPlaces,
    upload 
} = require('../controllers/userController');

// All routes require authentication
router.use(authMiddleware);

// GET /api/users/profile
router.get('/profile', getProfile);

// PUT /api/users/profile
router.put('/profile', updateProfile);

// PUT /api/users/profile/image
router.put('/profile/image', upload.single('image'), updateProfileImage);

// GET /api/users/places
router.get('/places', getUserPlaces);

module.exports = router;