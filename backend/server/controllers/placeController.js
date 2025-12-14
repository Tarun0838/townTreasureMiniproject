const db = require('../config/db');
const multer = require('multer');
const path = require('path');

// Configure multer for place media
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // ❌ GALAT - relative path
        // cb(null, 'uploads/places/');
        
        // ✅ SACH - absolute path
        cb(null, path.join(__dirname, '../uploads/places'));
    },
    filename: (req, file, cb) => {
        const uniqueName = `place-${Date.now()}-${Math.round(Math.random() * 1000)}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB for videos
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|mp4|mov|webm/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

        if (extname) {
            cb(null, true);
        } else {
            cb(new Error('Only images and videos allowed'));
        }
    }
});

// Get All Places
const getAllPlaces = async (req, res) => {
    try {
        const { category } = req.query;

        let query = `
            SELECT p.*, u.name as author_name,
                (SELECT file_path FROM media WHERE place_id = p.id LIMIT 1) as thumbnail,
                (SELECT AVG(rating) FROM reviews WHERE place_id = p.id) as avg_rating,
                (SELECT COUNT(*) FROM reviews WHERE place_id = p.id) as review_count
            FROM places p
            JOIN users u ON p.user_id = u.id
        `;

        const params = [];

        if (category) {
            query += ' WHERE p.category = ?';
            params.push(category);
        }

        query += ' ORDER BY p.created_at DESC';

        const [places] = await db.query(query, params);

        res.json(places);

    } catch (error) {
        console.error('Get places error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Single Place
const getPlaceById = async (req, res) => {
    try {
        const { id } = req.params;

        // Get place details
        const [places] = await db.query(
            `SELECT p.*, u.name as author_name, u.profile_image as author_image,
                (SELECT AVG(rating) FROM reviews WHERE place_id = p.id) as avg_rating,
                (SELECT COUNT(*) FROM reviews WHERE place_id = p.id) as review_count
            FROM places p
            JOIN users u ON p.user_id = u.id
            WHERE p.id = ?`,
            [id]
        );

        if (places.length === 0) {
            return res.status(404).json({ message: 'Place not found' });
        }

        // Get media for this place
        const [media] = await db.query(
            'SELECT * FROM media WHERE place_id = ?',
            [id]
        );

        res.json({
            ...places[0],
            media
        });

    } catch (error) {
        console.error('Get place error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create New Place
const createPlace = async (req, res) => {
    try {
        const { title, description, category, location } = req.body;

        // Validate input
        if (!title || !category) {
            return res.status(400).json({ message: 'Title and category are required' });
        }

        // Insert place
        const [result] = await db.query(
            'INSERT INTO places (user_id, title, description, category, location) VALUES (?, ?, ?, ?, ?)',
            [req.userId, title, description, category, location]
        );

        const placeId = result.insertId;

        // Handle uploaded files
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const fileType = file.mimetype.startsWith('video/') ? 'video' : 'photo';
                await db.query(
                    'INSERT INTO media (place_id, file_path, file_type) VALUES (?, ?, ?)',
                    [placeId, file.filename, fileType]
                );
            }
        }

        res.status(201).json({
            message: 'Place created successfully',
            placeId
        });

    } catch (error) {
        console.error('Create place error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete Place (only owner)
const deletePlace = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if user owns this place
        const [places] = await db.query(
            'SELECT user_id FROM places WHERE id = ?',
            [id]
        );

        if (places.length === 0) {
            return res.status(404).json({ message: 'Place not found' });
        }

        if (places[0].user_id !== req.userId) {
            return res.status(403).json({ message: 'Not authorized to delete this place' });
        }

        // Delete place (media and reviews will cascade)
        await db.query('DELETE FROM places WHERE id = ?', [id]);

        res.json({ message: 'Place deleted successfully' });

    } catch (error) {
        console.error('Delete place error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { 
    getAllPlaces, 
    getPlaceById, 
    createPlace, 
    deletePlace,
    upload 
};