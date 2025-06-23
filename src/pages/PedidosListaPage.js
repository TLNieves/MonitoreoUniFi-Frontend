import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API_CONFIG from '../config/api';
import { useItems } from '../context/ItemsContext'; // Importa el hook
import { usePedido } from '../context/PedidoContext';

const PedidosListaPage = () => {
  // Estado para almacenar la lista de pedidos
  const [pedidos, setPedidos] = useState([]);
  // Estado para controlar qué filas están expandidas
  const [openRows, setOpenRows] = useState([]);
  // Estado para almacenar los artículos de cada pedido (por id)
  const [articulosPorPedido, setArticulosPorPedido] = useState({});
  const { setItems } = useItems(); // Usa el setter del contexto
  const { setPedidoId } = usePedido();

  // Al montar el componente, obtiene la lista de pedidos desde la API
  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        
        if (!token) {
          throw new Error('No hay token de autenticación');
        }

        const res = await fetch(`${API_CONFIG.baseUrl}/order/`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        console.log('Respuesta de la API /order/:', data);
        setPedidos(data);
      } catch (err) {
        console.error('Error al obtener pedidos:', err);
      }
    };
    fetchPedidos();
  }, []);

  // Función para expandir/colapsar una fila y cargar artículos si es necesario
  const toggleRow = (id) => {
    setOpenRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
    setPedidoId(id); // Guarda el pedido seleccionado
    if (!articulosPorPedido[id]) {
      const fetchArticulos = async () => {
        try {
          const token = localStorage.getItem('jwtToken');
          
          if (!token) {
            throw new Error('No hay token de autenticación');
          }

          const res = await fetch(`${API_CONFIG.baseUrl}/order/${id}/items`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          const data = await res.json();
          setArticulosPorPedido(prev => ({
            ...prev,
            [id]: data
          }));
          setItems(data); // Actualiza el contexto con los items de este pedido
        } catch (err) {
          setArticulosPorPedido(prev => ({
            ...prev,
            [id]: []
          }));
          setItems([]); // Limpia el contexto si hay error
        }
      };
      fetchArticulos();
    } else {
      setItems(articulosPorPedido[id]); // Usa los items ya cargados
    }
  };

  return (  
    <div className="container py-5">
      <div className="card shadow p-4">
        <h1 className="mb-4 text-center">Pedidos</h1>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Dispositivo Asociado</th>
              <th>Timestamp Comienzo</th>
              <th>Timestamp Fin</th>
              <th>Artículos</th>
            </tr>
          </thead>
          <tbody>
            {/* Recorre la lista de pedidos y renderiza cada uno */}
            {pedidos.map((pedido) => (
              <React.Fragment key={pedido.id}>
                <tr>
                  <td>Pedido {pedido.id}</td>
                  <td>
                    {/* Enlace al dispositivo asociado */}
                    <Link
                      to={`/home?handheld=${pedido.device_id}`}
                      style={{ color: '#ff000f', textDecoration: 'underline', cursor: 'pointer' }}
                    >
                      {pedido.device_id}
                    </Link>
                  </td>
                  {/* Muestra los timestamps de comienzo y fin */}
                  <td>{pedido.order_start}</td>
                  <td>{pedido.order_end}</td>
                  <td>
                    {/* Botón para expandir/colapsar la fila de artículos */}
                    <button
                      className="btn btn-link"
                      onClick={() => toggleRow(pedido.id)}
                    >
                      {openRows.includes(pedido.id) ? 'Ocultar' : 'Ver'}
                    </button>
                  </td>
                </tr>
                {/* Si la fila está expandida, muestra la tabla de artículos */}
                {openRows.includes(pedido.id) && (
                  <tr>
                    <td colSpan={5}>
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Nombre</th>
                            <th>Ubicación</th>
                          </tr>
                        </thead>
                        <tbody>
                          {/* Lista los artículos del pedido */}
                          {(articulosPorPedido[pedido.id] || []).map((art, i) => (
                            <tr key={i}>
                              <td>{art.item_name}</td>
                              <td>{art.item_position_x}.{art.item_position_y}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PedidosListaPage;