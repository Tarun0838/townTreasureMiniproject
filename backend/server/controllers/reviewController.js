const db = require('../config/db');

// Get Reviews for a Place
const getPlaceReviews = async (req, res) => {
    try {
        const { placeId } = req.params;

        const [reviews] = await db.query(
            `SELECT r.*, u.name as author_name, u.profile_image as author_image
            FROM reviews r
            JOIN users u ON r.user_id = u.id
            WHERE r.place_id = ?
            ORDER BY r.created_at DESC`,
            [placeId]
        );

        res.json(reviews);

    } catch (error) {
        console.error('Get reviews error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add Review
const addReview = async (req, res) => {
    try {
        const { place_id, rating, comment } = req.body;

        // Validate input
        if (!place_id || !rating) {
            return res.status(400).json({ message: 'Place ID and rating are required' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        // Check if user already reviewed this place
        const [existing] = await db.query(
            'SELECT id FROM reviews WHERE user_id = ? AND place_id = ?',
            [req.userId, place_id]
        );

        if (existing.length > 0) {
            // Update existing review
            await db.query(
                'UPDATE reviews SET rating = ?, comment = ? WHERE user_id = ? AND place_id = ?',
                [rating, comment, req.userId, place_id]
            );
            res.json({ message: 'Review updated successfully' });
        } else {
            // Insert new review
            await db.query(
                'INSERT INTO reviews (user_id, place_id, rating, comment) VALUES (?, ?, ?, ?)',
                [req.userId, place_id, rating, comment]
            );
            res.status(201).json({ message: 'Review added successfully' });
        }

    } catch (error) {
        console.error('Add review error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete Review
const deleteReview = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if user owns this review
        const [reviews] = await db.query(
            'SELECT user_id FROM reviews WHERE id = ?',
            [id]
        );

        if (reviews.length === 0) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (reviews[0].user_id !== req.userId) {
            return res.status(403).json({ message: 'Not authorized to delete this review' });
        }

        await db.query('DELETE FROM reviews WHERE id = ?', [id]);

        res.json({ message: 'Review deleted successfully' });

    } catch (error) {
        console.error('Delete review error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getPlaceReviews, addReview, deleteReview };