// src/pages/HomePage.js

// Importing necessary modules from React
import React, { useState, useEffect } from 'react';
import API_CONFIG from '../config/api';

const HomePage = () => {
  const [selected, setSelected] = useState(0);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch devices data when component mounts
  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        
        if (!token) {
          throw new Error('No hay token de autenticación');
        }

        const response = await fetch(`${API_CONFIG.baseUrl}/device/latest`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setDevices(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchDevices();
  }, []);

  if (loading) return <div className="container py-5">Loading...</div>;
  if (error) return <div className="container py-5">Error: {error}</div>;
  if (devices.length === 0) return <div className="container py-5">No devices found</div>;

  // Sincroniza el handheld seleccionado con el parámetro de la URL
  useEffect(() => {
    if (handheldId) {
      const idx = handhelds.findIndex((h) => h.id === handheldId);
      if (idx !== -1) setSelected(idx);
    }
  }, [handheldId]);

  return (
    // Main container with padding
    <div className="container py-5">
      <div className="card shadow p-4">
        {/* Page title */}
        <h1 className="mb-4 text-center">Handhelds</h1>
        <div className="row">
          {/* Sidebar: List of handhelds */}
          <div className="col-md-4">
            <ul className="list-group">
              {devices.map((device, idx) => (
                <li
                  key={device.id}
                  className={`list-group-item ${selected === idx ? 'active' : ''}`}
                  style={{
                    cursor: 'pointer',
                    backgroundColor: selected === idx ? '#ff000f' : '#fff',
                    border: `1px solid #ff000f`,
                  }}
                  onClick={() => setSelected(idx)}
                >
                  Handheld {device.id}
                </li>
              ))}
            </ul>
          </div>
          {/* Main content: Details of selected handheld */}
          <div className="col-md-8">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Batería</th>
                  <th>Dirección IP</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{devices[selected].timestamp}</td>
                  <td>{devices[selected].battery}%</td>
                  <td>{devices[selected].ip_address}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Elimina el cuadro grande de información extra */}
      </div>
    </div>
  );
};

export default HomePage;
