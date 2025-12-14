import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import ReviewForm from '../components/ReviewForm';
import './PlaceDetails.css';

const API_URL = 'http://localhost:8000/api';

function PlaceDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useContext(AuthContext);

  const [place, setPlace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPlace();
    fetchReviews();
  }, [id]);

  const fetchPlace = async () => {
    try {
      const response = await axios.get(`${API_URL}/places/${id}`);
      setPlace(response.data);
    } catch (error) {
      console.error('Error fetching place:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API_URL}/reviews/${id}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleReviewSubmit = async ({ rating, comment }) => {
    setSubmitting(true);
    try {
      await axios.post(`${API_URL}/reviews`, {
        place_id: id,
        rating,
        comment
      });
      fetchReviews();
      fetchPlace(); // Refresh to update rating
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading place details...</div>;
  }

  if (!place) {
    return <div className="loading">Place not found</div>;
  }

  const categoryLabel = place.category.replace('_', ' ');

  return (
    <div className="place-details-page">
      {/* Media Gallery */}
      <div className="media-gallery">
        {place.media && place.media.length > 0 ? (
          place.media.map((item) => (
            <div key={item.id} className="media-item">
              {item.file_type === 'video' ? (
                <video controls>
                  <source src={`${API_URL.replace('/api', '')}/uploads/places/${item.file_path}`} />
                </video>
              ) : (
                <img
                  src={`${API_URL.replace('/api', '')}/uploads/places/${item.file_path}`}
                  alt={place.title}
                />
              )}
            </div>
          ))
        ) : (
          <div className="no-media">No photos or videos</div>
        )}
      </div>

      {/* Place Info */}
      <div className="place-info card">
        <span className={`category-badge ${place.category}`}>{categoryLabel}</span>
        <h1>{place.title}</h1>

        {place.location && (
          <p className="place-location">📍 {place.location}</p>
        )}

        <div className="place-rating">
          <StarRating rating={place.avg_rating || 0} readonly />
          <span>({place.review_count || 0} reviews)</span>
        </div>

        <p className="place-description">{place.description}</p>

        <p className="place-author">
          Added by <strong>{place.author_name}</strong>
        </p>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h2>Reviews</h2>

        {isAuthenticated && (
          <ReviewForm onSubmit={handleReviewSubmit} loading={submitting} />
        )}

        {!isAuthenticated && (
          <p className="login-prompt">Login to write a review</p>
        )}

        <div className="reviews-list">
          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="review-card card">
                <div className="review-header">
                  <div className="review-avatar">
                    {review.author_name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <strong>{review.author_name}</strong>
                    <StarRating rating={review.rating} readonly />
                  </div>
                </div>
                {review.comment && <p className="review-comment">{review.comment}</p>}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default PlaceDetails;