import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PlaceCard from '../components/PlaceCard';
import './Home.css';

const API_URL = 'http://localhost:8000/api';

function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Places' },
    { value: 'historic_site', label: 'Historic Sites' },
    { value: 'local_shop', label: 'Local Shops' },
    { value: 'themed_street', label: 'Themed Streets' }
  ];

  useEffect(() => {
    fetchPlaces();
  }, [activeCategory]);

  const fetchPlaces = async () => {
    try {
      setLoading(true);
      const url = activeCategory === 'all'
        ? `${API_URL}/places`
        : `${API_URL}/places?category=${activeCategory}`;

      const response = await axios.get(url);
      setPlaces(response.data);
    } catch (error) {
      console.error('Error fetching places:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Discover Local Treasures</h1>
        <p>Explore historic sites, local shops, and themed streets in your town</p>
      </div>

      <div className="category-filters">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`filter-btn ${activeCategory === cat.value ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading places...</div>
      ) : places.length === 0 ? (
        <div className="no-places">
          <p>No places found. Be the first to add one!</p>
        </div>
      ) : (
        <div className="grid grid-3">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;