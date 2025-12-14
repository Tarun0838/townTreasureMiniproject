# Town Treasure - Components

## client/src/components/Navbar.jsx

```javascript
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🏛️ Town Treasure
        </Link>

        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>

          {isAuthenticated ? (
            <>
              <Link to="/add-place" className="nav-link">Add Place</Link>
              <Link to="/profile" className="nav-link">Profile</Link>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
```

---

## client/src/components/Navbar.css

```css
.navbar {
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}

.navbar-logo {
  font-size: 22px;
  font-weight: 700;
  color: #4a90a4;
  text-decoration: none;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-link {
  color: #555;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #4a90a4;
}

@media (max-width: 768px) {
  .navbar-links {
    gap: 12px;
  }

  .navbar-logo {
    font-size: 18px;
  }
}
```

---

## client/src/components/Footer.jsx

```javascript
import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; 2024 Town Treasure. Discover local treasures.</p>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
```

---

## client/src/components/Footer.css

```css
.footer {
  background: #333;
  color: #aaa;
  padding: 24px 20px;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  color: #aaa;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: white;
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
}
```

---

## client/src/components/PlaceCard.jsx

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import './PlaceCard.css';

function PlaceCard({ place }) {
  const thumbnailUrl = place.thumbnail
    ? `http://localhost:5000/uploads/places/${place.thumbnail}`
    : 'https://via.placeholder.com/300x200?text=No+Image';

  const categoryLabel = place.category.replace('_', ' ');

  return (
    <Link to={`/place/${place.id}`} className="place-card card">
      <div className="place-card-image">
        <img src={thumbnailUrl} alt={place.title} />
        <span className={`category-badge ${place.category}`}>
          {categoryLabel}
        </span>
      </div>

      <div className="place-card-content">
        <h3 className="place-card-title">{place.title}</h3>

        {place.location && (
          <p className="place-card-location">📍 {place.location}</p>
        )}

        <div className="place-card-footer">
          <StarRating rating={place.avg_rating || 0} readonly />
          <span className="review-count">
            ({place.review_count || 0} reviews)
          </span>
        </div>

        <p className="place-card-author">by {place.author_name}</p>
      </div>
    </Link>
  );
}

export default PlaceCard;
```

---

## client/src/components/PlaceCard.css

```css
.place-card {
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.2s, box-shadow 0.2s;
}

.place-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.place-card-image {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.place-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.place-card-image .category-badge {
  position: absolute;
  top: 10px;
  left: 10px;
}

.place-card-content {
  padding: 16px;
}

.place-card-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.place-card-location {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.place-card-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.review-count {
  font-size: 13px;
  color: #888;
}

.place-card-author {
  font-size: 13px;
  color: #888;
}
```

---

## client/src/components/StarRating.jsx

```javascript
import React from 'react';
import './StarRating.css';

function StarRating({ rating, onRatingChange, readonly = false }) {
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (value) => {
    if (!readonly && onRatingChange) {
      onRatingChange(value);
    }
  };

  return (
    <div className={`star-rating ${readonly ? 'readonly' : ''}`}>
      {stars.map((star) => (
        <span
          key={star}
          className={`star ${star <= rating ? 'filled' : ''}`}
          onClick={() => handleClick(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;
```

---

## client/src/components/StarRating.css

```css
.star-rating {
  display: inline-flex;
  gap: 2px;
}

.star {
  font-size: 20px;
  color: #ddd;
  cursor: pointer;
  transition: color 0.1s;
}

.star.filled {
  color: #ffc107;
}

.star-rating:not(.readonly) .star:hover,
.star-rating:not(.readonly) .star:hover ~ .star {
  color: #ffc107;
}

.star-rating.readonly .star {
  cursor: default;
}
```

---

## client/src/components/ReviewForm.jsx

```javascript
import React, { useState } from 'react';
import StarRating from './StarRating';
import './ReviewForm.css';

function ReviewForm({ onSubmit, loading }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    onSubmit({ rating, comment });
    setRating(0);
    setComment('');
  };

  return (
    <form className="review-form card" onSubmit={handleSubmit}>
      <h3>Write a Review</h3>

      <div className="form-group">
        <label>Your Rating</label>
        <StarRating rating={rating} onRatingChange={setRating} />
      </div>

      <div className="form-group">
        <label>Your Comment (optional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          rows={4}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}

export default ReviewForm;
```

---

## client/src/components/ReviewForm.css

```css
.review-form {
  padding: 20px;
  margin-top: 24px;
}

.review-form h3 {
  margin-bottom: 16px;
  font-size: 18px;
}
```
