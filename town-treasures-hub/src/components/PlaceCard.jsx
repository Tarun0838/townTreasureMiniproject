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