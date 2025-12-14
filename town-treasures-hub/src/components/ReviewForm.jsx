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