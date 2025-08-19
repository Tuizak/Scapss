import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './NavDesing.css'
import scapsLogo from '../assets/scaps.png'

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <ul>
        {location.pathname !== '/' && (
          <li className="back-button">
            <button onClick={() => navigate('/')}>
              <i className="fas fa-arrow-left"></i> Regresar
            </button>
          </li>
        )}
       
        <li>
          <Link to="/Info">Nosotros</Link>
        </li>
        <li>
          <Link to="/ViewItem">Modelos</Link>
        </li>
        <li>
          <Link to="/Contacto">Contacto</Link>
        </li>
      </ul>
    </nav>
  )
}