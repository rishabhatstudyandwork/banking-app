import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiPhone, FiCalendar, FiMapPin, FiUpload, FiCamera } from 'react-icons/fi';
import '../styles/Profile.css';

// Simple notification function to replace toast
const notify = (message, type = 'info') => {
  alert(`${type.toUpperCase()}: ${message}`);
};

const Profile = () => {
  const { user, logout } = useAuth();
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    profilePhoto: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India' // Default country
    }
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/users/profile', {
        headers: { 'user-id': user?.id }
      });
      setProfileData(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setProfileData({
        ...profileData,
        [parent]: {
          ...profileData[parent],
          [child]: value
        }
      });
    } else {
      setProfileData({
        ...profileData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    
    try {
      const formData = new FormData();
      Object.keys(profileData).forEach(key => {
        if (key === 'address') {
          formData.append('address', JSON.stringify(profileData.address));
        } else if (key !== 'profilePhoto') {
          formData.append(key, profileData[key]);
        }
      });

      await axios.put('/api/users/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'user-id': user?.id
        }
      });
      
      notify('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating profile:', error);
      notify(error.response?.data?.message || 'Error updating profile', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type and size (max 5MB)
    if (!file.type.startsWith('image/')) {
      notify('Please upload an image file', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify('Image size should be less than 5MB', 'error');
      return;
    }

    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('profilePhoto', file);
      
      const response = await axios.post('/api/users/upload-photo', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'user-id': user?.id
        }
      });
      
      setProfileData(prev => ({
        ...prev,
        profilePhoto: response.data.photoUrl
      }));
      
      notify('Profile photo updated!', 'success');
    } catch (error) {
      console.error('Error uploading photo:', error);
      notify('Failed to upload photo', 'error');
    } finally {
      setUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <motion.div
          className="profile-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="profile-avatar" onClick={triggerFileInput}>
            {profileData.profilePhoto ? (
              <img 
                src={profileData.profilePhoto} 
                alt={`${profileData.firstName} ${profileData.lastName}`}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.parentNode.innerHTML = '<FiUser />';
                }}
              />
            ) : (
              <FiUser />
            )}
            <div className="profile-avatar-overlay">
              <FiCamera size={24} />
              <span>Change Photo</span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              style={{ display: 'none' }}
              disabled={uploading}
            />
          </div>
          <h1>{profileData.firstName} {profileData.lastName}</h1>
          <p>{profileData.email}</p>
        </motion.div>

        <motion.div
          className="profile-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2>Personal Information</h2>
          {message && (
            <motion.div
              className="message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {message}
            </motion.div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FiUser />
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={profileData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <FiUser />
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={profileData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                <FiMail />
                Email
              </label>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>
                <FiPhone />
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={profileData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>
                <FiCalendar />
                Date of Birth
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={profileData.dateOfBirth ? new Date(profileData.dateOfBirth).toISOString().split('T')[0] : ''}
                onChange={handleChange}
                required
              />
            </div>

            <h3 className="section-title">Address</h3>

            <div className="form-group">
              <label>
                <FiMapPin />
                Street
              </label>
              <input
                type="text"
                name="address.street"
                value={profileData.address?.street || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="address.city"
                  value={profileData.address?.city || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="address.state"
                  value={profileData.address?.state || ''}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Zip Code</label>
                <input
                  type="text"
                  name="address.zipCode"
                  value={profileData.address?.zipCode || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  name="address.country"
                  value={profileData.address?.country || ''}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn-primary"
                disabled={updating}
              >
                {updating ? 'Updating...' : 'Update Profile'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;

