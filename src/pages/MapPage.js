import React from 'react';
import Local2 from '../components/Local2';

// Ejemplo de coordenadas a mostrar
const puntos = [
  { x: 259, y: 705, r: 1, color: 'red' },
  { x: 265, y: 701, r: 2, color: 'blue' },
];

const MapaEmpresa = () => (
  <div style={{ textAlign: 'center', marginTop: '2rem' }}>
    <h1>Mapa de la empresa</h1>
    <div style={{ display: 'inline-block', position: 'relative' }}>
      <svg
        width="1122"
        height="793"
        viewBox="0 0 1122 793" 
        style={{ display: 'block' }}
      >
        <Local2 />
        {puntos.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill={p.color}
            stroke="white"
            strokeWidth={1}
          />
        ))}
      </svg>
    </div>
  </div>
);

export default MapaEmpresa;