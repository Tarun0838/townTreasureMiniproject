import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './AddPlace.css';

const API_URL = 'http://localhost:8000/api';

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