import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import '../Componentes/HeroSection.css';
import scapsLogo from '../assets/scaps.png';

export const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-logo">
          <img src={scapsLogo} alt="SCAPS MX" />
        </div>
        <h1>S C A P S &nbsp; M X</h1>
        <p className="hero-description">
          Las mejores marcas y modelos de gorras de<br />
          San Luis Rio Colorado, Sonora.
        </p>
        <div className="hero-nav">
          <button 
            className="nav-button" 
            onClick={() => navigate('/ViewItem')}
          >
            PRODUCTOS
          </button>
          <button 
            className="nav-button" 
            onClick={() => navigate('/Info')}
          >
            NOSOTROS
          </button>
          <button 
            className="nav-button" 
            onClick={() => navigate('/Contacto')}
          >
            CONTACTO
          </button>
          <Outlet/>
        </div>
      </div>
    </section>
  );
};