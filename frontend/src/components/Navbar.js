import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          CashPilot <i className="fas fa-money-bill-wave"></i>
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-links">Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link to="/contas" className="nav-links">Contas</Link>
          </li>
          <li className="nav-item">
            <Link to="/entradas" className="nav-links">Entradas</Link>
          </li>
          <li className="nav-item">
            <Link to="/saidas" className="nav-links">Saídas</Link>
          </li>
          <li className="nav-item">
            <Link to="/reservas" className="nav-links">Reservas</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;