import React, { useEffect, useRef, useState } from 'react';
import { useItems } from '../context/ItemsContext'; // Importa el hook
import { useAPs } from '../context/APContext';
import Local2 from '../components/Local2';
import simpleheat from 'simpleheat';
// import API_CONFIG from '../config/api';  // Para uso futuro con API real

// Función para convertir metros a SVG
function metrosToSvg({ mx, my }) {
  const x0 = 259, y0 = 705;
  const escalaX = 6.19;
  const escalaY = -5.56;
  return {
    x: x0 + mx * escalaX,
    y: y0 + my * escalaY,
  };
}

/*
// Ejemplo de cómo sería la llamada a la API:
fetch('http://localhost:5000/api/ap/values')
  .then(response => response.json())
  .then(data => {
    // data tendría el formato:
    // [
    //   { id: 1, x: valor_x, y: valor_y },
    //   { id: 2, x: valor_x, y: valor_y }
    // ]
  });
*/

const puntosIniciales = [
  { mx: 0, my: 0, r: 3, color: 'red' },
  { mx: 0.97, my: 0.72, r: 3, color: 'blue' },
];

const MapaEmpresa = () => {
  const [puntosEnMetros, setPuntosEnMetros] = useState(puntosIniciales);
  const [historial1, setHistorial1] = useState([]);
  const [historial2, setHistorial2] = useState([]);
  const [showRed, setShowRed] = useState(true);
  const [showBlue, setShowBlue] = useState(true);
  const [showAPs, setShowAPs] = useState(true);
  const { items } = useItems(); // Obtén los items del contexto
  const { apData, loading: apLoading, error: apError } = useAPs();
  const canvasRef1 = useRef(null);
  const canvasRef2 = useRef(null);
  const heatRef1 = useRef(null);
  const heatRef2 = useRef(null);

  // Simulación: cambiar coordenadas cada segundo y guardar historial por punto
  useEffect(() => {
    const interval = setInterval(() => {
      const nuevosPuntos = [
        {
          mx: Math.random() * 5,
          my: Math.random() * 5,
          r: 3,
          color: 'red',
        },
        {
          mx: Math.random() * 5,
          my: Math.random() * 5,
          r: 3,
          color: 'blue',
        },
      ];
      setPuntosEnMetros(nuevosPuntos);
      setHistorial1(prev => [...prev, metrosToSvg(nuevosPuntos[0])]);
      setHistorial2(prev => [...prev, metrosToSvg(nuevosPuntos[1])]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Heatmap para el primer punto (rojo)
  useEffect(() => {
    if (!canvasRef1.current) return;
    if (!heatRef1.current) {
      heatRef1.current = simpleheat(canvasRef1.current);
      heatRef1.current.radius(8, 3);
    }
    const heatData = historial1.map(p => [p.x, p.y, 1]);
    heatRef1.current.data(heatData);
    heatRef1.current.draw(0.2);
    heatRef1.current.gradient({ 0.4: 'white', 0.65: 'pink', 1.0: 'red' });
  }, [historial1]);

  // Heatmap para el segundo punto (azul)
  useEffect(() => {
    if (!canvasRef2.current) return;
    if (!heatRef2.current) {
      heatRef2.current = simpleheat(canvasRef2.current);
      heatRef2.current.radius(8, 3);
    }
    const heatData = historial2.map(p => [p.x, p.y, 1]);
    heatRef2.current.data(heatData);
    heatRef2.current.draw(0.2);
    heatRef2.current.gradient({ 0.4: 'white', 0.65: 'lightblue', 1.0: 'blue' });
  }, [historial2]);

  const puntos = puntosEnMetros.map(p => ({
    ...metrosToSvg(p),
    r: p.r,
    color: p.color,
  }));

  console.log('APs en el mapa:', apData);

  return (
    <div style={{ display: 'flex', marginTop: '2rem' }}>
      {/* Menú lateral */}
      <div style={{
        width: '220px',
        background: '#f5f5f5',
        padding: '2rem',
        borderRadius: '12px',
        marginRight: '2.5rem',
        height: 'fit-content',
        fontSize: '1.3rem'
      }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Mapas de calor</h3>
        <div style={{ marginBottom: '1.2rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '1.2rem' }}>
            <input
              type="checkbox"
              checked={showRed}
              onChange={() => setShowRed(v => !v)}
              style={{ width: '1.5rem', height: '1.5rem' }}
            />
            Mapa rojo
          </label>
        </div>
        <div style={{ marginBottom: '1.2rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '1.2rem' }}>
            <input
              type="checkbox"
              checked={showBlue}
              onChange={() => setShowBlue(v => !v)}
              style={{ width: '1.5rem', height: '1.5rem' }}
            />
            Mapa azul
          </label>
        </div>
      </div>
      {/* Toggle Mostrar AP fuera del recuadro */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginRight: '2.5rem' }}>
        <div style={{
          background: '#e0ffe0',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          marginBottom: '1.5rem',
          fontSize: '1.2rem',
          boxShadow: '0 2px 8px #0001'
        }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <input
              type="checkbox"
              checked={showAPs}
              onChange={() => setShowAPs(v => !v)}
              style={{ width: '1.5rem', height: '1.5rem' }}
            />
            Mostrar AP
          </label>
        </div>
        {/* Mapa */}
        <div style={{ display: 'inline-block', position: 'relative' }}>
          {/* Canvas para el heatmap rojo */}
          <canvas
            ref={canvasRef1}
            width={1122}
            height={793}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              zIndex: 3,
              pointerEvents: 'none',
              display: showRed ? 'block' : 'none'
            }}
          />
          {/* Canvas para el heatmap azul */}
          <canvas
            ref={canvasRef2}
            width={1122}
            height={793}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              zIndex: 2,
              pointerEvents: 'none',
              display: showBlue ? 'block' : 'none'
            }}
          />
          {/* SVG del plano y puntos */}
          <svg
            width="1122"
            height="793"
            viewBox="0 0 1122 793"
            style={{ display: 'block', position: 'relative', zIndex: 1 }}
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
            {items.map((item) => {
              const { x, y } = metrosToSvg({ mx: item.item_position_x, my: item.item_position_y });
              return (
                <circle
                  key={item.id}
                  cx={x}
                  cy={y}
                  r={4}
                  fill="orange"
                  stroke="black"
                  strokeWidth={2}
                >
                  <title>{item.item_name}</title>
                </circle>
              );
            })}
            {showAPs && apData.map((ap, i) => {
              const { x, y } = metrosToSvg({ mx: ap.ap_position_x, my: ap.ap_position_y });
              return (
                <circle
                  key={ap.mac_address || i}
                  cx={x}
                  cy={y}
                  r={5}
                  fill="green"
                  stroke="black"
                  strokeWidth={1}
                >
                  <title>{ap.mac_address}</title>
                </circle>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};

export default MapaEmpresa;