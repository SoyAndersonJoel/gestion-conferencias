import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <div className="nav-content">
        <ul className="nav-list">
          <li>
            <Link to="/principal" className="nav-link">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/conferencistas" className="nav-link">
              Conferencistas
            </Link>
          </li>
          <li>
            <Link to="/auditorios" className="nav-link">
              Auditorios
            </Link>
          </li>
          <li>
            <Link to="/reservas" className="nav-link">
              Reservas
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
