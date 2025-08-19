import React, { useState } from 'react';
import './CrearDesing.css';

export const Crear = () => {
  const [formData, setFormData] = useState({
    Nombre: '',
    precio: '',
    descripcion: '',
  });
  const [imagen, setImagen] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagen(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const data = new FormData();
      data.append('Nombre', formData.Nombre);
      data.append('precio', formData.precio);
      data.append('descripcion', formData.descripcion);
      if (imagen) {
        data.append('imagen', imagen);
      }

      const response = await fetch('http://localhost:5000/api/gorras', {
        method: 'POST',
        body: data,
      });

      if (!response.ok) throw new Error('Error al crear la gorra');

      const result = await response.json();
      setMessage({ type: 'success', text: 'Gorra creada exitosamente!' });
      setFormData({ Nombre: '', precio: '', descripcion: '' });
      setImagen(null);
      setPreviewUrl(null);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crear-container">
      <div className="crear-content">
        <h1>Agregar Nueva Gorra</h1>
        
        {message && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="crear-form">
          <div className="form-group">
            <label htmlFor="Nombre">Nombre de la Gorra</label>
            <input
              type="text"
              id="Nombre"
              name="Nombre"
              value={formData.Nombre}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="precio">Precio</label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleInputChange}
              required
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción</label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="imagen">Imagen</label>
            <input
              type="file"
              id="imagen"
              name="imagen"
              onChange={handleImageChange}
              accept="image/*"
              required
            />
            {previewUrl && (
              <div className="image-preview">
                <img src={previewUrl} alt="Preview" />
              </div>
            )}
          </div>

          <button 
            type="submit" 
            className="submit-button"
            disabled={loading}
          >
            {loading ? 'Creando...' : 'Crear Gorra'}
          </button>
        </form>
      </div>
    </div>
  );
};