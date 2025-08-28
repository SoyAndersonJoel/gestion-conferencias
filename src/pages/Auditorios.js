import React, { useState, useEffect } from 'react';
import { auditoriosService } from '../services/services';
import { useAuth } from '../context/AuthContext';
import './Auditorios.css';

const Auditorios = () => {
  const { user } = useAuth();
  const [auditorios, setAuditorios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingAuditorio, setEditingAuditorio] = useState(null);
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    ubicacion: '',
    capacidad: '',
    descripcion: ''
  });

  useEffect(() => {
    loadAuditorios();
  }, []);

  const loadAuditorios = async () => {
    try {
      setLoading(true);
      const data = await auditoriosService.getAll();
      setAuditorios(data);
    } catch (error) {
      setError('Error al cargar auditorios');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAuditorio) {
        await auditoriosService.update(editingAuditorio.id, formData);
      } else {
        await auditoriosService.create(formData);
      }
      setShowModal(false);
      setEditingAuditorio(null);
      resetForm();
      loadAuditorios();
    } catch (error) {
      setError('Error al guardar auditorio');
      console.error('Error:', error);
    }
  };

  const handleEdit = (auditorio) => {
    setEditingAuditorio(auditorio);
    setFormData({
      codigo: auditorio.codigo || '',
      nombre: auditorio.nombre || '',
      ubicacion: auditorio.ubicacion || '',
      capacidad: auditorio.capacidad || '',
      descripcion: auditorio.descripcion || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este auditorio?')) {
      try {
        await auditoriosService.delete(id);
        loadAuditorios();
      } catch (error) {
        setError('Error al eliminar auditorio');
        console.error('Error:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      codigo: '',
      nombre: '',
      ubicacion: '',
      capacidad: '',
      descripcion: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openCreateModal = () => {
    setEditingAuditorio(null);
    resetForm();
    setShowModal(true);
  };

  if (loading) {
    return <div className="loading">Cargando auditorios...</div>;
  }

  return (
    <div className="auditorios">
      <div className="auditorios-header">
        <h2>Gestión de Auditorios</h2>
        <p className="welcome-message">Bienvenido - {user?.nombre}</p>
        <button onClick={openCreateModal} className="btn-primary">
          Nuevo Auditorio
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="auditorios-table">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Ubicación</th>
              <th>Capacidad</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {auditorios.map((auditorio) => (
              <tr key={auditorio.id}>
                <td>{auditorio.codigo}</td>
                <td>{auditorio.nombre}</td>
                <td>{auditorio.ubicacion}</td>
                <td>{auditorio.capacidad}</td>
                <td>{auditorio.descripcion}</td>
                <td className="actions">
                  <button 
                    onClick={() => handleEdit(auditorio)}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(auditorio.id)}
                    className="btn-delete"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>{editingAuditorio ? 'Editar' : 'Nuevo'} Auditorio</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Código:</label>
                  <input
                    type="text"
                    name="codigo"
                    value={formData.codigo}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nombre:</label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Ubicación:</label>
                  <input
                    type="text"
                    name="ubicacion"
                    value={formData.ubicacion}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Capacidad:</label>
                  <input
                    type="number"
                    name="capacidad"
                    value={formData.capacidad}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Descripción:</label>
                  <textarea
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleInputChange}
                    rows="3"
                    required
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  {editingAuditorio ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Auditorios;
