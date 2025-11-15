import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';
import Button from '../Button/Button';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Healthcare Portal
        </Link>
        <div className="navbar-menu">
          {user ? (
            <>
              {user.role === 'patient' && (
                <>
                  <Link to="/dashboard" className="navbar-link">
                    Dashboard
                  </Link>
                  <Link to="/profile" className="navbar-link">
                    Profile
                  </Link>
                  <Link to="/goals" className="navbar-link">
                    Goals
                  </Link>
                </>
              )}
              {user.role === 'provider' && (
                <Link to="/provider" className="navbar-link">
                  Patients
                </Link>
              )}
              <Link to="/health-info" className="navbar-link">
                Health Info
              </Link>
              <span className="navbar-user">Welcome, {user.name}</span>
              <Button variant="secondary" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

