# Town Treasure - Pages

## client/src/pages/Home.jsx

```javascript
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PlaceCard from '../components/PlaceCard';
import './Home.css';

const API_URL = 'http://localhost:5000/api';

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
```

---

## client/src/pages/Home.css

```css
.home-page {
  padding-bottom: 40px;
}

.hero-section {
  text-align: center;
  padding: 40px 20px;
  margin-bottom: 30px;
}

.hero-section h1 {
  font-size: 36px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
}

.hero-section p {
  font-size: 18px;
  color: #666;
}

.category-filters {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 20px;
  border: 2px solid #ddd;
  background: white;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.filter-btn:hover {
  border-color: #4a90a4;
  color: #4a90a4;
}

.filter-btn.active {
  background: #4a90a4;
  border-color: #4a90a4;
  color: white;
}

.no-places {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 28px;
  }
}
```

---

## client/src/pages/Login.jsx

```javascript
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Login to your account</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
```

---

## client/src/pages/Signup.jsx

```javascript
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const result = await signup(name, email, password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join Town Treasure today</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
```

---

## client/src/pages/Auth.css

```css
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 32px;
}

.auth-card h2 {
  font-size: 24px;
  text-align: center;
  margin-bottom: 8px;
}

.auth-subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 24px;
}

.btn-full {
  width: 100%;
  margin-top: 8px;
}

.auth-footer {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.auth-footer a {
  color: #4a90a4;
  text-decoration: none;
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
```

---

## client/src/pages/Profile.jsx

```javascript
import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import PlaceCard from '../components/PlaceCard';
import './Profile.css';

const API_URL = 'http://localhost:5000/api';

function Profile() {
  const { user, isAuthenticated, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [userPlaces, setUserPlaces] = useState([]);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchProfile();
    fetchUserPlaces();
  }, [isAuthenticated]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${API_URL}/users/profile`);
      setProfile(response.data);
      setName(response.data.name);
      setBio(response.data.bio || '');
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPlaces = async () => {
    try {
      const response = await axios.get(`${API_URL}/users/places`);
      setUserPlaces(response.data);
    } catch (error) {
      console.error('Error fetching user places:', error);
    }
  };

  const handleSave = async () => {
    try {
      await axios.put(`${API_URL}/users/profile`, { name, bio });
      setProfile({ ...profile, name, bio });
      updateUser({ ...user, name });
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card card">
        <div className="profile-header">
          <div className="profile-avatar">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>

          {editing ? (
            <div className="profile-edit-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={3}
                />
              </div>
              <div className="profile-actions">
                <button className="btn btn-primary" onClick={handleSave}>
                  Save
                </button>
                <button className="btn btn-secondary" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <h2>{profile?.name}</h2>
              <p className="profile-email">{profile?.email}</p>
              {profile?.bio && <p className="profile-bio">{profile.bio}</p>}
              <button className="btn btn-secondary" onClick={() => setEditing(true)}>
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="user-places-section">
        <h3>Your Places ({userPlaces.length})</h3>
        {userPlaces.length === 0 ? (
          <p className="no-places-text">You haven't added any places yet.</p>
        ) : (
          <div className="grid grid-3">
            {userPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
```

---

## client/src/pages/Profile.css

```css
.profile-page {
  max-width: 800px;
  margin: 0 auto;
}

.profile-card {
  padding: 32px;
  margin-bottom: 32px;
}

.profile-header {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #4a90a4;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 600;
  flex-shrink: 0;
}

.profile-info h2 {
  margin-bottom: 4px;
}

.profile-email {
  color: #666;
  margin-bottom: 12px;
}

.profile-bio {
  margin-bottom: 16px;
  color: #555;
}

.profile-edit-form {
  flex: 1;
}

.profile-actions {
  display: flex;
  gap: 10px;
  margin-top: 16px;
}

.user-places-section h3 {
  margin-bottom: 20px;
}

.no-places-text {
  color: #666;
}

@media (max-width: 600px) {
  .profile-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
```

---

## client/src/pages/PlaceDetails.jsx

```javascript
import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import ReviewForm from '../components/ReviewForm';
import './PlaceDetails.css';

const API_URL = 'http://localhost:5000/api';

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
```

---

## client/src/pages/PlaceDetails.css

```css
.place-details-page {
  max-width: 800px;
  margin: 0 auto;
}

.media-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 10px;
  margin-bottom: 24px;
}

.media-item img,
.media-item video {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}

.no-media {
  background: #f0f0f0;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: #888;
}

.place-info {
  padding: 24px;
  margin-bottom: 24px;
}

.place-info h1 {
  margin: 12px 0;
  font-size: 28px;
}

.place-location {
  color: #666;
  margin-bottom: 12px;
}

.place-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.place-description {
  line-height: 1.7;
  margin-bottom: 16px;
}

.place-author {
  color: #666;
  font-size: 14px;
}

.reviews-section h2 {
  margin-bottom: 16px;
}

.login-prompt {
  background: #f0f0f0;
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  color: #666;
  margin-bottom: 20px;
}

.reviews-list {
  margin-top: 24px;
}

.review-card {
  padding: 16px;
  margin-bottom: 12px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.review-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #4a90a4;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.review-comment {
  color: #555;
}
```

---

## client/src/pages/AddPlace.jsx

```javascript
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './AddPlace.css';

const API_URL = 'http://localhost:5000/api';

function AddPlace() {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if not logged in
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    // Validate files
    const validFiles = selectedFiles.filter((file) => {
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      const isValidSize = file.size <= 50 * 1024 * 1024; // 50MB

      return (isImage || isVideo) && isValidSize;
    });

    if (validFiles.length !== selectedFiles.length) {
      setError('Some files were skipped (only images/videos under 50MB allowed)');
    }

    setFiles(validFiles);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !category) {
      setError('Title and category are required');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('location', location);

      files.forEach((file) => {
        formData.append('media', file);
      });

      const response = await axios.post(`${API_URL}/places`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      navigate(`/place/${response.data.placeId}`);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create place');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-place-page">
      <div className="add-place-card card">
        <h2>Add New Place</h2>
        <p className="add-place-subtitle">Share a local treasure with the community</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Name of the place"
              required
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select a category</option>
              <option value="historic_site">Historic Site</option>
              <option value="local_shop">Local Shop</option>
              <option value="themed_street">Themed Street</option>
            </select>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Address or area"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell us about this place..."
              rows={5}
            />
          </div>

          <div className="form-group">
            <label>Photos & Videos</label>
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={handleFileChange}
            />
            {files.length > 0 && (
              <p className="file-count">{files.length} file(s) selected</p>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creating...' : 'Add Place'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPlace;
```

---

## client/src/pages/AddPlace.css

```css
.add-place-page {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.add-place-card {
  width: 100%;
  max-width: 600px;
  padding: 32px;
}

.add-place-card h2 {
  text-align: center;
  margin-bottom: 8px;
}

.add-place-subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 24px;
}

.file-count {
  margin-top: 8px;
  font-size: 14px;
  color: #666;
}
```
