import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Healthcare Portal</h1>
        <p className="home-subtitle">
          Your comprehensive platform for managing health and wellness
        </p>
        {!user && (
          <div className="home-actions">
            <Link to="/register">
              <Button variant="primary" className="home-btn">
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" className="home-btn">
                Login
              </Button>
            </Link>
          </div>
        )}
      </div>

      <div className="home-features">
        <h2>Features</h2>
        <div className="features-grid">
          <Card className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Wellness Tracking</h3>
            <p>Track your daily wellness goals including steps, sleep, and hydration</p>
          </Card>
          <Card className="feature-card">
            <div className="feature-icon">👨‍⚕️</div>
            <h3>Provider Access</h3>
            <p>Healthcare providers can view patient compliance and wellness status</p>
          </Card>
          <Card className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Preventive Care</h3>
            <p>Receive reminders for important preventive care appointments</p>
          </Card>
          <Card className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>Your health data is protected with industry-standard security measures</p>
          </Card>
        </div>
      </div>

      <div className="home-info">
        <Card>
          <h2>About This Portal</h2>
          <p>
            The Healthcare Portal is designed to help you manage your health and wellness 
            goals while staying connected with your healthcare providers. Whether you're 
            a patient tracking daily wellness goals or a healthcare provider monitoring 
            patient compliance, our platform provides the tools you need.
          </p>
          <Link to="/health-info" className="info-link">
            Learn more about privacy and health information →
          </Link>
        </Card>
      </div>
    </div>
  );
};

export default Home;

