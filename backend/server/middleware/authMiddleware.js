const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // Get token from header
    const token = req.header('Authorization');

    // Check if no token
    if (!token) {
        return res.status(401).json({ message: 'No token, access denied' });
    }

    try {
        // Remove 'Bearer ' from token string
        const tokenString = token.replace('Bearer ', '');
        
        // Verify token
        const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
        
        // Add user id to request
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

module.exports = authMiddleware;