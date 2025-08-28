import React, { useState, useEffect } from 'react';
import { conferencistasService } from '../services/services';
import { useAuth } from '../context/AuthContext';
import './Conferencistas.css';

const Conferencistas = () => {
  const { user } = useAuth();
  const [conferencistas, setConferencistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingConferencista, setEditingConferencista] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    cedula: '',
    genero: '',
    ciudad: '',
    direccion: '',
    fecha_nacimiento: '',
    telefono: '',
    email: '',
    empresa: ''
  });

  useEffect(() => {
    loadConferencistas();
  }, []);

  const loadConferencistas = async () => {
    try {
      setLoading(true);
      const data = await conferencistasService.getAll();
      setConferencistas(data);
    } catch (error) {
      setError('Error al cargar conferencistas');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingConferencista) {
        await conferencistasService.update(editingConferencista.id, formData);
      } else {
        await conferencistasService.create(formData);
      }
      setShowModal(false);
      setEditingConferencista(null);
      resetForm();
      loadConferencistas();
    } catch (error) {
      setError('Error al guardar conferencista');
      console.error('Error:', error);
    }
  };

  const handleEdit = (conferencista) => {
    setEditingConferencista(conferencista);
    setFormData({
      nombre: conferencista.nombre || '',
      apellido: conferencista.apellido || '',
      cedula: conferencista.cedula || '',
      genero: conferencista.genero || '',
      ciudad: conferencista.ciudad || '',
      direccion: conferencista.direccion || '',
      fecha_nacimiento: conferencista.fecha_nacimiento || '',
      telefono: conferencista.telefono || '',
      email: conferencista.email || '',
      empresa: conferencista.empresa || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este conferencista?')) {
      try {
        await conferencistasService.delete(id);
        loadConferencistas();
      } catch (error) {
        setError('Error al eliminar conferencista');
        console.error('Error:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      cedula: '',
      genero: '',
      ciudad: '',
      direccion: '',
      fecha_nacimiento: '',
      telefono: '',
      email: '',
      empresa: ''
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
    setEditingConferencista(null);
    resetForm();
    setShowModal(true);
  };

  if (loading) {
    return <div className="loading">Cargando conferencistas...</div>;
  }

  return (
    <div className="conferencistas">
      <div className="conferencistas-header">
        <h2>Gestión de Conferencistas</h2>
        <p className="welcome-message">Bienvenido - {user?.nombre}</p>
        <button onClick={openCreateModal} className="btn-primary">
          Nuevo Conferencista
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="conferencistas-table">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Cédula</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Empresa</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {conferencistas.map((conferencista) => (
              <tr key={conferencista.id}>
                <td>{conferencista.nombre}</td>
                <td>{conferencista.apellido}</td>
                <td>{conferencista.cedula}</td>
                <td>{conferencista.email}</td>
                <td>{conferencista.telefono}</td>
                <td>{conferencista.empresa}</td>
                <td className="actions">
                  <button 
                    onClick={() => handleEdit(conferencista)}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(conferencista.id)}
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
            <h3>{editingConferencista ? 'Editar' : 'Nuevo'} Conferencista</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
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
                  <label>Apellido:</label>
                  <input
                    type="text"
                    name="apellido"
                    value={formData.apellido}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Cédula:</label>
                  <input
                    type="text"
                    name="cedula"
                    value={formData.cedula}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Género:</label>
                  <select
                    name="genero"
                    value={formData.genero}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccione</option>
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Ciudad:</label>
                  <input
                    type="text"
                    name="ciudad"
                    value={formData.ciudad}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Dirección:</label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Fecha de Nacimiento:</label>
                  <input
                    type="date"
                    name="fecha_nacimiento"
                    value={formData.fecha_nacimiento}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono:</label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Empresa:</label>
                  <input
                    type="text"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  {editingConferencista ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Conferencistas;
