import { createContext, useContext, useState } from 'react';

const PedidoContext = createContext();
export const usePedido = () => useContext(PedidoContext);

export const PedidoProvider = ({ children }) => {
  const [pedidoId, setPedidoId] = useState(null);
  return (
    <PedidoContext.Provider value={{ pedidoId, setPedidoId }}>
      {children}
    </PedidoContext.Provider>
  );
};