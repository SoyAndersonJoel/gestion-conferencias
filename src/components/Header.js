import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <header className="header">
      <div className="header-content">
        <h1>Sistema de Gestión de Conferencias</h1>
        <div className="user-info">
          <span>Bienvenido - {user.nombre}</span>
          <button onClick={handleLogout} className="logout-btn">
            Salir
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
