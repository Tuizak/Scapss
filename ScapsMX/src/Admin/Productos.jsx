import React, { useState, useEffect } from 'react';
import './ProductosDesing.css';

const API_URL = 'http://localhost:5000';

export const Productos = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(null);
  const [editForm, setEditForm] = useState({
    Nombre: '',
    precio: '',
    descripcion: '',
    imagen: null
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/gorras`);
      if (!response.ok) throw new Error('Error al cargar productos');
      const data = await response.json();
      setProducts(data.map(p => ({
        ...p,
        imagen: p.imagen ? `${API_URL}${p.imagen}` : '/placeholder.png'
      })));
    } catch (err) {
      setError('Error al cargar los productos: ' + err.message);
      console.error('Error fetching:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return;

    try {
      const response = await fetch(`${API_URL}/api/gorras/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Error al eliminar el producto');
      await fetchProducts();
      setError(null);
    } catch (err) {
      setError('Error al eliminar: ' + err.message);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { setError('La imagen no debe superar 5MB'); return; }
      if (!file.type.match('image.*')) { setError('El archivo debe ser una imagen'); return; }
      setEditForm(prev => ({ ...prev, imagen: file }));
      setImagePreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleUpdate = async (id) => {
    const formData = new FormData();
    formData.append('Nombre', editForm.Nombre);
    formData.append('precio', editForm.precio);
    formData.append('descripcion', editForm.descripcion);
    if (editForm.imagen) formData.append('imagen', editForm.imagen);

    try {
      const response = await fetch(`${API_URL}/api/gorras/${id}`, {
        method: 'PUT',
        body: formData
      });
      if (!response.ok) throw new Error('Error al actualizar el producto');
      setEditMode(null);
      setImagePreview(null);
      setError(null);
      await fetchProducts();
    } catch (err) {
      setError('Error al actualizar: ' + err.message);
    }
  };

  const startEditing = (product) => {
    setEditMode(product.id);
    setEditForm({
      Nombre: product.Nombre,
      precio: product.precio,
      descripcion: product.descripcion,
      imagen: null
    });
    setImagePreview(null);
    setError(null);
  };

  if (loading) return <div className="admin-products"><div className="loading">Cargando productos...</div></div>;

  return (
    <div className="admin-products">
      <h1>Gestionar Productos</h1>
      {error && <div className="error-message">{error}</div>}
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            {editMode === product.id ? (
              <div className="edit-form">
                <div className="image-preview-container">
                  <img 
                    src={imagePreview || product.imagen}
                    alt={product.Nombre || 'Preview'} 
                    className="image-preview"
                  />
                  <input
                    type="file"
                    onChange={handleImageChange}
                    accept="image/*"
                    className="image-input"
                  />
                </div>
                <input
                  type="text"
                  value={editForm.Nombre}
                  onChange={e => setEditForm({...editForm, Nombre: e.target.value})}
                  placeholder="Nombre"
                  className="form-input"
                  required
                />
                <input
                  type="number"
                  value={editForm.precio}
                  onChange={e => setEditForm({...editForm, precio: e.target.value})}
                  placeholder="Precio"
                  className="form-input"
                  min="0"
                  step="0.01"
                  required
                />
                <textarea
                  value={editForm.descripcion}
                  onChange={e => setEditForm({...editForm, descripcion: e.target.value})}
                  placeholder="Descripción"
                  className="form-textarea"
                  required
                />
                <div className="edit-actions">
                  <button onClick={() => handleUpdate(product.id)} className="save-btn">Guardar</button>
                  <button onClick={() => { setEditMode(null); setImagePreview(null); }} className="cancel-btn">Cancelar</button>
                </div>
              </div>
            ) : (
              <>
                <img 
                  src={product.imagen}
                  alt={product.Nombre} 
                  className="product-image"
                />
                <h3>{product.Nombre}</h3>
                <p className="price">${parseFloat(product.precio).toFixed(2)}</p>
                <p className="description">{product.descripcion}</p>
                <div className="product-actions">
                  <button onClick={() => startEditing(product)} className="edit-btn">Editar</button>
                  <button onClick={() => handleDelete(product.id)} className="delete-btn">Eliminar</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
