const db = require('../config/db');
const multer = require('multer');
const path = require('path');

// Configure multer for profile images
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/profiles/');
    },
    filename: (req, file, cb) => {
        cb(null, `profile-${req.userId}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (extname && mimetype) {
            cb(null, true);
        } else {
            cb(new Error('Only images allowed'));
        }
    }
});

// Get User Profile
const getProfile = async (req, res) => {
    try {
        const [users] = await db.query(
            'SELECT id, name, email, bio, profile_image, created_at FROM users WHERE id = ?',
            [req.userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(users[0]);

    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update User Profile
const updateProfile = async (req, res) => {
    try {
        const { name, bio } = req.body;

        await db.query(
            'UPDATE users SET name = ?, bio = ? WHERE id = ?',
            [name, bio, req.userId]
        );

        res.json({ message: 'Profile updated successfully' });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update Profile Image
const updateProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const imagePath = req.file.filename;

        await db.query(
            'UPDATE users SET profile_image = ? WHERE id = ?',
            [imagePath, req.userId]
        );

        res.json({ 
            message: 'Profile image updated',
            profile_image: imagePath
        });

    } catch (error) {
        console.error('Update image error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get User's Places
const getUserPlaces = async (req, res) => {
    try {
        const [places] = await db.query(
            `SELECT p.*, 
                (SELECT file_path FROM media WHERE place_id = p.id LIMIT 1) as thumbnail
            FROM places p 
            WHERE p.user_id = ?
            ORDER BY p.created_at DESC`,
            [req.userId]
        );

        res.json(places);

    } catch (error) {
        console.error('Get user places error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { 
    getProfile, 
    updateProfile, 
    updateProfileImage, 
    getUserPlaces,
    upload 
};