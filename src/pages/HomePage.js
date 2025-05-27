// src/pages/HomePage.js

// Importing necessary modules from React
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

// Static array of handheld device data
const handhelds = [
  {
    id: 'handheld1',
    name: 'Handheld 1',
    descripcion: 'Descripción del Handheld 1',
    timestamp: '2025-05-15 10:30:00',
    bateria: '85%',
    ip: '192.168.1.10',
  },
  {
    id: 'handheld2',
    name: 'Handheld 2',
    descripcion: 'Descripción del Handheld 2',
    timestamp: '2025-05-15 11:00:00',
    bateria: '70%',
    ip: '192.168.1.11',
  },
  {
    id: 'handheld3',
    name: 'Handheld 3',
    descripcion: 'Descripción del Handheld 3',
    timestamp: '2025-05-15 11:30:00',
    bateria: '92%',
    ip: '192.168.1.12',
  },
];

// Main component for the Home Page
const HomePage = () => {
  const [searchParams] = useSearchParams();
  const handheldId = searchParams.get('handheld');

  // State to keep track of the selected handheld index
  const [selected, setSelected] = useState(0);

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
              {handhelds.map((hh, idx) => (
                <li
                  key={hh.name} // Unique key for each list item
                  className={`list-group-item ${selected === idx ? 'active' : ''}`} // Highlight if selected
                  style={{
                    cursor: 'pointer',
                    backgroundColor: selected === idx ? '#ff000f' : '#fff',
                    border: `1px solid #ff000f`,
                  }} // Custom styles for selected and unselected items
                  onClick={() => setSelected(idx)} // Set selected handheld on click
                >
                  {hh.name}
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
                  {/* Display details of the selected handheld */}
                  <td>{handhelds[selected].timestamp}</td>
                  <td>{handhelds[selected].bateria}</td>
                  <td>{handhelds[selected].ip}</td>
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
