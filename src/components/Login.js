// src/components/Login.js

// Importing necessary modules from React and React Router
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  // State variables to store the username and password input values
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Hook to programmatically navigate to different routes
  const navigate = useNavigate();

  // Function to handle the login form submission
  const handleLogin = (e) => {
    e.preventDefault(); // Prevents the default form submission behavior

    // Hardcoded credentials for demonstration purposes
    if (username === 'admin' && password === '1234') {
      // Store authentication status in localStorage
      localStorage.setItem('isAuthenticated', 'true');
      // Navigate to the home page upon successful login
      navigate('/home');
    } else {
      // Alert the user if the credentials are invalid
      alert('Invalid credentials!');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      {/* Input field for the username */}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)} // Update username state on input change
        required
      />
      <br />
      {/* Input field for the password */}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)} // Update password state on input change
        required
      />
      <br />
      {/* Submit button for the login form */}
      <button type="submit">Login</button>
    </form>
  );
};

export default Login; // Exporting the Login component for use in other parts of the app
