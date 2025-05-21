// src/pages/LoginPage.js

// Importing necessary modules
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import farmaredLogo from '../images/farmared.png';

// Functional component representing the Login Page
const LoginPage = () => {
  // State for username input
  const [username, setUsername] = useState('');
  // State for password input
  const [password, setPassword] = useState('');
  // Hook to programmatically navigate between routes
  const navigate = useNavigate();

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    localStorage.setItem('isAuthenticated', 'true'); // Store authentication flag
    navigate('/home'); // Redirect to home page
  };

  return (
    // Container for the login form, centered with margin and max width
    <div className="container" style={{ marginTop: '5rem', maxWidth: '400px' }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          {/* Username input */}
          <label>Usuario</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          {/* Password input */}
          <label>Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        {/* Submit button */}
        <button type="submit" className="btn btn-primary w-100" style={{backgroundColor: "#ff000f", color: '#fff', border: 'none'}}>  Entrar</button>
      </form>
      {/* Imagen debajo del formulario */}
      <div style={{ textAlign: 'center', marginTop: '0rem' }}>
        <img src={farmaredLogo} alt="Farmared Logo" style={{ maxWidth: '400px', width: '100%' }} />
      </div>
    </div>
  );
};

export default LoginPage;
