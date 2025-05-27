import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const pedidos = [
  {
    id: 1,
    dispositivo: { name: 'Handheld 1', id: 'handheld1' },
    comienzo: '2025-05-27 10:00',
    fin: '2025-05-27 12:00',
    articulos: [
      { nombre: 'Artículo 1', ubicacion: '10.20' },
      { nombre: 'Artículo 2', ubicacion: '15.30' },
    ],
  },
  {
    id: 2,
    dispositivo: { name: 'Handheld 2', id: 'handheld2' },
    comienzo: '2025-05-27 13:00',
    fin: '2025-05-27 15:00',
    articulos: [
      { nombre: 'Artículo 3', ubicacion: '22.11' },
      { nombre: 'Artículo 4', ubicacion: '18.05' },
    ],
  },
];

const PedidosListaPage = () => {
  const [openRows, setOpenRows] = useState([]);

  const toggleRow = (id) => {
    setOpenRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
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
            {pedidos.map((pedido, idx) => (
              <React.Fragment key={pedido.id}>
                <tr>
                  <td>Pedido {pedido.id}</td>
                  <td>
                    <Link
                      to={`/home?handheld=${pedido.dispositivo.id}`}
                      style={{ color: '#ff000f', textDecoration: 'underline', cursor: 'pointer' }}
                    >
                      {pedido.dispositivo.name}
                    </Link>
                  </td>
                  <td>{pedido.comienzo}</td>
                  <td>{pedido.fin}</td>
                  <td>
                    <button
                      className="btn btn-link"
                      onClick={() => toggleRow(pedido.id)}
                    >
                      {openRows.includes(pedido.id) ? 'Ocultar' : 'Ver'}
                    </button>
                  </td>
                </tr>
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
                          {pedido.articulos.map((art, i) => (
                            <tr key={i}>
                              <td>{art.nombre}</td>
                              <td>{art.ubicacion}</td>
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