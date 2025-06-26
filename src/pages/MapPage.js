import React, { useEffect, useRef, useState } from 'react';
import { useItems } from '../context/ItemsContext';
import { useAPs } from '../context/APContext';
import { usePedido } from '../context/PedidoContext';
import Local2 from '../components/Local2';
import simpleheat from 'simpleheat';
import API_CONFIG from '../config/api';
import { useHandheld } from '../context/HandheldContext';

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

const MapaEmpresa = () => {
  const { items } = useItems();
  const { apData, loading: apLoading, error: apError } = useAPs();
  const { pedidoId } = usePedido();
  const canvasRef1 = useRef(null);
  const heatRef1 = useRef(null);
  const [realPos, setRealPos] = useState(null);
  const [heatmapData, setHeatmapData] = useState([]);
  const { handheldId } = useHandheld();

  // REAL POSITION: Fetch real position of the device.    CAMBIARRRRRRRRRR
  useEffect(() => {
    const fetchRealPos = async () => {
      if (!handheldId) return;
      try {
        const token = localStorage.getItem('jwtToken');
        if (!token) throw new Error('No hay token de autenticación');
        const res = await fetch(`${API_CONFIG.baseUrl}/device/${handheldId}/real_pos`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (data && data.length > 0 && data[0].x && data[0].y) {
          setRealPos({ x: data[0].x+23, y: data[0].y });
        }
      } catch (err) {
        console.error("Error al obtener posición real:", err);
        setRealPos(null);
      }
    };
    fetchRealPos();
  }, [handheldId]);

  // Fetch heatmap data real del pedido seleccionado
  useEffect(() => {
    if (!pedidoId) return;
    const fetchHeatmapData = async () => {
      try {
        const res = await fetch(`${API_CONFIG.baseUrl}/order/${pedidoId}/positions`);
        const data = await res.json();
        setHeatmapData(data);
      } catch (err) {
        setHeatmapData([]);
      }
    };
    fetchHeatmapData();
  }, [pedidoId]);

  // Dibuja el heatmap real
  useEffect(() => {
    if (!canvasRef1.current) return;
    if (!heatRef1.current) {
      heatRef1.current = simpleheat(canvasRef1.current);
      heatRef1.current.radius(8, 3);
    }
    const heatPoints = heatmapData.map(p => {
      const { x, y } = metrosToSvg({ mx: p.x, my: p.y -5});
      return [x, y, 1];
    });
    heatRef1.current.data(heatPoints);
    heatRef1.current.draw(0.2);
    heatRef1.current.gradient({ 0.4: 'white', 0.65: 'pink', 1.0: 'red' });
  }, [heatmapData]);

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
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Mapa de calor</h3>
        <div style={{ marginBottom: '1.2rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '1.2rem' }}>
            <input
              type="checkbox"
              checked={true}
              readOnly
              style={{ width: '1.5rem', height: '1.5rem' }}
            />
            Mapa de calor real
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
              checked={true}
              readOnly
              style={{ width: '1.5rem', height: '1.5rem' }}
            />
            Mostrar AP
          </label>
        </div>
        {/* Mapa */}
        <div style={{ display: 'inline-block', position: 'relative' }}>
          {/* Canvas para el heatmap real */}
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
              display: 'block'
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
            {apData.map((ap, i) => {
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
              {realPos && (() => {
                const { x, y } = metrosToSvg({ mx: realPos.x, my: realPos.y });
                return (
                  <circle
                    cx={x}
                    cy={y}
                    r={7}
                    fill="red"
                    stroke="black"
                    strokeWidth={2}
                  >
                    <title>Posición Real</title>
                  </circle>
                );
              })()}
            </svg>
        </div>
      </div>
    </div>
  );
};

export default MapaEmpresa;