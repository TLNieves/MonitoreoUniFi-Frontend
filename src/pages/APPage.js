import React, { useState, useEffect } from 'react';
import API_CONFIG from '../config/api';

const APPage = () => {
  const [apData, setApData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        
        if (!token) {
          throw new Error('No hay token de autenticación');
        }

        const response = await fetch(`${API_CONFIG.baseUrl}/ap/access_points`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          throw new Error('Error al obtener datos');
        }
        const data = await response.json();
        console.log(data);
        setApData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error:', error);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="container py-5">Cargando...</div>;
  if (error) return <div className="container py-5">Error: {error}</div>;
  if (!apData || apData.length === 0) return <div className="container py-5">No hay datos disponibles</div>;

  return (
    <div className="container py-5">
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center">Ubicación de Access Points</h2>
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>MAC Address</th>
                <th>Posición X</th>
                <th>Posición Y</th>
              </tr>
            </thead>
            <tbody>
              {apData.map((ap, index) => (
                <tr key={index}>
                  <td>{ap.mac_address}</td>
                  <td>{ap.ap_position_x}</td>
                  <td>{ap.ap_position_y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default APPage;