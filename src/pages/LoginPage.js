// src/pages/LoginPage.js

// Importing necessary modules
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js';
import { userPool } from '../config/cognito-config';
import farmaredLogo from '../images/farmared.png';

// Functional component representing the Login Page
const LoginPage = () => {
  // State for email input
  const [email, setEmail] = useState('');
  // State for password input
  const [password, setPassword] = useState('');
  // State for error messages
  const [error, setError] = useState('');
  // Hook to programmatically navigate between routes
  const navigate = useNavigate();

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setError('');
    console.log('Intentando login con email:', email);

    const user = new CognitoUser({
      Username: email, // Cognito usa el email como username
      Pool: userPool
    });

    const authDetails = new AuthenticationDetails({
      Username: email,
      Password: password
    });

    try {
      const result = await new Promise((resolve, reject) => {
        user.authenticateUser(authDetails, {
          onSuccess: (result) => {
            console.log('Login exitoso, token:', result.getAccessToken().getJwtToken());
            resolve(result);
          },
          onFailure: (err) => {
            console.error('Error de Cognito:', err);
            console.error('Código de error:', err.code);
            console.error('Mensaje de error:', err.message);
            reject(err);
          },
          newPasswordRequired: (userAttributes, requiredAttributes) => {
            // Este callback se llama cuando el usuario necesita cambiar su contraseña
            console.log('Se requiere cambio de contraseña');
            setError('Contacta al administrador para cambiar tu contraseña');
            reject(new Error('CHANGE_PASSWORD_REQUIRED'));
          }
        });
      });

      // Guardar el token JWT
      localStorage.setItem('jwtToken', result.getAccessToken().getJwtToken());
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/home'); // Redirect to home page
    } catch (err) {
      console.error('Error completo:', err);
      if (err.message === 'CHANGE_PASSWORD_REQUIRED') {
        setError('Contacta al administrador para cambiar tu contraseña');
      } else {
        setError('Email o contraseña incorrectos');
      }
    }
  };

  return (
    // Container for the login form, centered with margin and max width
    <div className="container" style={{ marginTop: '5rem', maxWidth: '400px' }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          {/* Email input */}
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={e => setEmail(e.target.value)}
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
        <button 
          type="submit" 
          className="btn btn-primary w-100" 
          style={{backgroundColor: "#ff000f", color: '#fff', border: 'none'}}
        >
          Entrar
        </button>
      </form>
      {/* Imagen debajo del formulario */}
      <div style={{ textAlign: 'center', marginTop: '0rem' }}>
        <img src={farmaredLogo} alt="Farmared Logo" style={{ maxWidth: '400px', width: '100%' }} />
      </div>
      {error && (
        <div style={{ 
          textAlign: 'center', 
          color: '#ff000f', 
          marginTop: '1rem',
          fontSize: '0.9rem'
        }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default LoginPage;
