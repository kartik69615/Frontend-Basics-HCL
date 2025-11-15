import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    allergies: '',
    medications: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  useEffect(() => {
    // Load user profile data (in production, this would come from an API)
    if (user) {
      const savedProfile = localStorage.getItem(`profile_${user.id}`);
      if (savedProfile) {
        setFormData(JSON.parse(savedProfile));
      } else {
        // Initialize with user data
        setFormData({
          name: user.name || '',
          email: user.email || '',
          phone: '',
          dateOfBirth: '',
          address: '',
          allergies: '',
          medications: '',
          emergencyContact: '',
          emergencyPhone: ''
        });
      }
      
      // Log data access
      console.log(`[SECURITY LOG] Profile accessed by ${user.email}, Time: ${new Date().toISOString()}`);
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    if (user) {
      localStorage.setItem(`profile_${user.id}`, JSON.stringify(formData));
      console.log(`[SECURITY LOG] Profile updated by ${user.email}, Time: ${new Date().toISOString()}`);
      setIsEditing(false);
      alert('Profile updated successfully!');
    }
  };

  const handleCancel = () => {
    if (user) {
      const savedProfile = localStorage.getItem(`profile_${user.id}`);
      if (savedProfile) {
        setFormData(JSON.parse(savedProfile));
      }
    }
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        {!isEditing && (
          <Button variant="primary" onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        )}
      </div>

      <Card className="profile-card">
        <h2>Personal Information</h2>
        <div className="profile-form">
          <Input
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            disabled={!isEditing}
          />
          <Input
            label="Date of Birth"
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <Input
            label="Address"
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            disabled={!isEditing}
          />
        </div>
      </Card>

      <Card className="profile-card">
        <h2>Health Information</h2>
        <div className="profile-form">
          <div className="textarea-group">
            <label className="input-label">
              Allergies
            </label>
            <textarea
              name="allergies"
              value={formData.allergies}
              onChange={handleChange}
              placeholder="List any allergies (e.g., Peanuts, Penicillin)"
              disabled={!isEditing}
              className="textarea-field"
              rows="3"
            />
          </div>
          <div className="textarea-group">
            <label className="input-label">
              Current Medications
            </label>
            <textarea
              name="medications"
              value={formData.medications}
              onChange={handleChange}
              placeholder="List current medications and dosages"
              disabled={!isEditing}
              className="textarea-field"
              rows="3"
            />
          </div>
        </div>
      </Card>

      <Card className="profile-card">
        <h2>Emergency Contact</h2>
        <div className="profile-form">
          <Input
            label="Emergency Contact Name"
            type="text"
            name="emergencyContact"
            value={formData.emergencyContact}
            onChange={handleChange}
            placeholder="Enter emergency contact name"
            disabled={!isEditing}
          />
          <Input
            label="Emergency Contact Phone"
            type="tel"
            name="emergencyPhone"
            value={formData.emergencyPhone}
            onChange={handleChange}
            placeholder="Enter emergency contact phone"
            disabled={!isEditing}
          />
        </div>
      </Card>

      {isEditing && (
        <div className="profile-actions">
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
          <Button variant="secondary" onClick={handleCancel}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default Profile;

