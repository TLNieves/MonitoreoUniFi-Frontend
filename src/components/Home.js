// src/components/Home.js

// Importing necessary modules from React and React Router
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  // Hook to programmatically navigate to different routes
  const navigate = useNavigate();

  // Function to handle user logout
  const handleLogout = () => {
    // Remove authentication status from localStorage
    localStorage.removeItem('isAuthenticated');
    // Navigate back to the login page after logout
    navigate('/login');
  };

  return (
    <div>
      {/* Display a welcome message */}
      <h2>Página de inicio</h2>
      {/* Logout button to trigger the handleLogout function */}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home; // Exporting the Home component for use in other parts of the app
