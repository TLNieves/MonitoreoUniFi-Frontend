import React, { useState, useEffect } from 'react';
import API_CONFIG from '../config/api';


const aps = [
  {
    name: 'AP1',
    mac: 'A8:A1:59:9E:A0:7B',
    ip: '192.168.0.1',
  },
  {
    name: 'AP2',
    mac: 'B2:C3:4D:5E:6F:70',
    ip: '192.168.0.2',
  },
  {
    name: 'AP3',
    mac: 'C1:D2:E3:F4:56:78',
    ip: '192.168.0.3',
  },
];

const APPage = () => {
  const [apData, setApData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_CONFIG.baseUrl}/ap`);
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