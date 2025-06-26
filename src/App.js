// src/App.js

// Import Bootstrap CSS for styling
import 'bootstrap/dist/css/bootstrap.min.css';
// Import React core
import React from 'react';
// Import routing components from react-router-dom
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
// Import page components
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import MapaEmpresa from './pages/MapPage';
import APPage from './pages/APPage';
import PedidosListaPage from './pages/PedidosListaPage';
// Import navigation bar component
import NavBar from './components/NavBar';
// Import ItemsProvider context
import { ItemsProvider } from './context/ItemsContext';
// Import APProvider context
import { APProvider } from './context/APContext';
// Import PedidoProvider context
import { PedidoProvider } from './context/PedidoContext';
import { HandheldProvider } from './context/HandheldContext';

// Main content component that handles routing and layout
function AppContent() {
  // Check if the user is authenticated (from localStorage)
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  // Get current route location
  const location = useLocation();

  // Hide the navigation bar on the /login route
  const hideNavBar = location.pathname === '/login';

  return (
    <>
      {/* Show NavBar only if authenticated and not on login page */}
      {isAuthenticated && !hideNavBar && <NavBar />}
      {/* Add padding if NavBar is visible */}
      <div style={{ paddingTop: isAuthenticated && !hideNavBar ? '4.5rem' : 0 }}>
        <Routes>
          {/* Public route: Login */}
          <Route path="/login" element={<LoginPage />} />
          {/* Protected route: Home, redirect to login if not authenticated */}
          <Route
            path="/home"
            element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />}
          />
          {/* Protected route: MapaEmpresa, redirect to login if not authenticated */}
          <Route
            path="/mapa-empresa"
            element={isAuthenticated ? <MapaEmpresa /> : <Navigate to="/login" />}
          />
          {/* Protected route: APPage, redirect to login if not authenticated */}
          <Route
            path="/aps"
            element={isAuthenticated ? <APPage /> : <Navigate to="/login" />}
          />
          {/* Protected route: PedidosListaPage, redirect to login if not authenticated */}
          <Route
            path="/pedidos"
            element={isAuthenticated ? <PedidosListaPage /> : <Navigate to="/login" />}
          />
          {/* Redirect any unknown route to login */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}

// Main App component that wraps AppContent with Router
function App() {
  return (
    <APProvider>
      <ItemsProvider>
        <PedidoProvider>
          <HandheldProvider>
            <Router>
              <AppContent />
            </Router>
          </HandheldProvider>
        </PedidoProvider>
      </ItemsProvider>
    </APProvider>
  );
}

export default App;
