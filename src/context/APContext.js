import React, { createContext, useContext, useEffect, useState } from 'react';
import API_CONFIG from '../config/api';

const APContext = createContext();

export const useAPs = () => useContext(APContext);

export const APProvider = ({ children }) => {
  const [apData, setApData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        if (!token) throw new Error('No hay token de autenticación');
        const response = await fetch(`${API_CONFIG.baseUrl}/ap/access_points`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Error al obtener datos');
        const data = await response.json();
        setApData(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <APContext.Provider value={{ apData, loading, error }}>
      {children}
    </APContext.Provider>
  );
};