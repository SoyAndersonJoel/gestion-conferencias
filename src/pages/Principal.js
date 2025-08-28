import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Principal.css';

const Principal = () => {
  const { user } = useAuth();

  return (
    <div className="principal">
      <div className="principal-content">
        <h2>Sistema de Gestión de Conferencias</h2>
        <p className="welcome-message">Bienvenido - {user?.nombre}</p>
        
        <div className="modules-grid">
          <Link to="/conferencistas" className="module-card">
            <div className="module-icon">👥</div>
            <h3>Conferencistas</h3>
            <p>Gestionar información de conferencistas</p>
          </Link>
          
          <Link to="/auditorios" className="module-card">
            <div className="module-icon">🏛️</div>
            <h3>Auditorios</h3>
            <p>Administrar auditorios disponibles</p>
          </Link>
          
          <Link to="/reservas" className="module-card">
            <div className="module-icon">📅</div>
            <h3>Reservas</h3>
            <p>Gestionar reservas de auditorios</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Principal;
