import React from 'react';
import './HeroSection.css';

export const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-icon">
          <i className="fas fa-diamond"></i>
        </div>
        <h1>SCAPS MX</h1>
        <p>
          DISEÑOS EXCLUSIVOS DE CALZADO ARTESANAL<br />
          HECHOS EN MÉXICO CON LA MEJOR CALIDAD
        </p>
        <div className="hero-nav">
          <button>CATÁLOGO</button>
          <button>PRODUCTOS</button>
          <button>NOSOTROS</button>
          <button>CONTACTO</button>
        </div>
      </div>
    </section>
  );
};