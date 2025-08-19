import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Desing/InfoDesing.css'

export const Info = () => {
  const navigate = useNavigate();

  return (
    <div className="info-container">
      <div className="info-content">
        <h1>Sobre Nosotros</h1>
        <div className="store-info">
          <p>
            En SCAPS MX nos dedicamos a traerte las mejores gorras con diseños
            exclusivos y de la más alta calidad. Ubicados en San Luis Río Colorado,
            Sonora, somos tu mejor opción en gorras de moda.
          </p>
          <div className="store-details">
            <div className="detail-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>San Luis Río Colorado, Sonora</span>
            </div>
            <div className="detail-item">
              <i className="fas fa-clock"></i>
              <span>Lunes a Sábado: 10:00 AM - 8:00 PM</span>
            </div>
          </div>
        </div>
        <button 
          className="view-products-btn"
          onClick={() => navigate('/viewitem')}
        >
          Ver Gorras
          <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  )
}