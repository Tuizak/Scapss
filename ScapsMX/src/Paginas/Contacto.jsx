import React from 'react'
import './Desing/ContactoDesing.css'

export const Contacto = () => {
  return (
    <div className="contacto-container">
      <div className="contacto-content">
        <h1>Contacto</h1>
        <div className="social-links">
          <a 
            href="https://www.instagram.com/scapsmx/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="instagram-link"
          >
            <i className="fab fa-instagram"></i>
            <span>@scaps.mx</span>
          </a>
        </div>
        <p className="contacto-info">
          Síguenos en Instagram para ver nuestros últimos modelos<br/>
          y novedades en gorras.
        </p>
      </div>
    </div>
  )
}