# Town Treasure - Authentication System

## server/controllers/authController.js

```javascript
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Signup Controller
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        // Check if user already exists
        const [existingUsers] = await db.query(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert new user
        const [result] = await db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );

        // Create JWT token
        const token = jwt.sign(
            { userId: result.insertId },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: result.insertId,
                name,
                email
            }
        });

    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Login Controller
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        // Find user by email
        const [users] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const user = users[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Create JWT token
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                profile_image: user.profile_image
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { signup, login };
```

---

## server/routes/authRoutes.js

```javascript
const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');

// POST /api/auth/signup
router.post('/signup', signup);

// POST /api/auth/login
router.post('/login', login);

module.exports = router;
```

---

## server/controllers/userController.js

```javascript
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
```

---

## server/routes/userRoutes.js

```javascript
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
```
