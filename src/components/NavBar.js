import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      background: '#ff000f',
      color: '#fff',
      padding: '1rem',
      display: 'flex',
      gap: '2rem',
      zIndex: 1000,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <Link to="/home" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
      <Link to="/mapa-empresa" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Mapa de la empresa</Link>
      <Link to="/aps" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Access Points</Link>
      <Link to="/pedidos" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Pedidos</Link>
      <button onClick={handleLogout} style={{ marginLeft: 'auto', background: '#fff', color: '#212529', border: 'none', borderRadius: '4px', padding: '0.5rem 1rem', cursor: 'pointer' }}>
        Cerrar sesión
      </button>
    </nav>
  );
};

export default NavBar;