// src/pages/HomePage.js

// Importing necessary modules
import React from 'react';

// Functional component representing the Home Page
const HomePage = () => {
  // Example content for a Bootstrap-styled Home Page
  return (
    <div className="container py-5">
      <div className="card shadow p-4">
        <h1 className="mb-4 text-center">Welcome Home!</h1>
        <p className="lead text-center">
          You are now logged in. This is your home page.
        </p>
        <div className="table-responsive my-4">
          <table className="table table-bordered">
            <tbody>
              <tr>
                <th>Timestamp</th>
                <td>2025-05-15 10:30:00</td>
              </tr>
              <tr>
                <th>Batería</th>
                <td>85%</td>
              </tr>
              <tr>
                <th>SSID</th>
                <td>MiWifi123</td>
              </tr>
              <tr>
                <th>Dirección IP</th>
                <td>192.168.1.10</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="d-flex justify-content-center">
          <a href="/login" className="btn btn-outline-secondary mt-3">
            Logout
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomePage; // Exporting the HomePage component for use in routing or other parts of the app
