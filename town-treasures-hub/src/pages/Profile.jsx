import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import PlaceCard from '../components/PlaceCard';
import './Profile.css';

const API_URL = 'http://localhost:8000/api';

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