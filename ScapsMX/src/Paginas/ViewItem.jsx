import React, { useState, useEffect } from 'react'
import './Desing/ViewDesing.css'

export const ViewItem = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/gorras');
        if (!response.ok) {
          throw new Error('Error al cargar las gorras');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="shop-container">
        <div className="loading">Cargando gorras...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="shop-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h1>Nuestras Gorras</h1>
        <div className="filters">
          <button 
            className={selectedCategory === 'all' ? 'active' : ''}
            onClick={() => setSelectedCategory('all')}
          >
            Todas
          </button>
          <button 
            className={selectedCategory === 'snapback' ? 'active' : ''}
            onClick={() => setSelectedCategory('snapback')}
          >
            Snapback
          </button>
          <button 
            className={selectedCategory === 'fitted' ? 'active' : ''}
            onClick={() => setSelectedCategory('fitted')}
          >
            Fitted
          </button>
        </div>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img 
                src={`http://localhost:5000${product.imagen}`} 
                alt={product.Nombre} 
              />
              <div className="product-overlay">
                <button className="view-details">
                  Ver Detalles
                </button>
              </div>
            </div>
            <div className="product-info">
              <h3>{product.Nombre}</h3>
              <p className="price">${parseFloat(product.precio).toFixed(2)}</p>
              <p className="description">{product.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}