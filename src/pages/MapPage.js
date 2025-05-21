import React from 'react';
import mapaEmpresa from '../images/MapaEmpresa.jpg';

const MapaEmpresa = () => (
  <div style={{ textAlign: 'center', marginTop: '2rem' }}>
    <h1>Mapa de la empresa</h1>
    <img 
      src={mapaEmpresa} 
      alt="Mapa de la empresa" 
      style={{ maxWidth: '90%', height: 'auto', border: '1px solid #ccc' }} 
    />
  </div>
);

export default MapaEmpresa;