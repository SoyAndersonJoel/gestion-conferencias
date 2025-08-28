import React, { useState, useEffect } from 'react';
import { reservasService, conferencistasService, auditoriosService } from '../services/services';
import { useAuth } from '../context/AuthContext';
import './Reservas.css';

const Reservas = () => {
  const { user } = useAuth();
  const [reservas, setReservas] = useState([]);
  const [conferencistas, setConferencistas] = useState([]);
  const [auditorios, setAuditorios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingReserva, setEditingReserva] = useState(null);
  const [formData, setFormData] = useState({
    codigo: '',
    descripcion: '',
    id_conferencista: '',
    id_auditorio: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [reservasData, conferencistaData, auditoriosData] = await Promise.all([
        reservasService.getAll(),
        conferencistasService.getAll(),
        auditoriosService.getAll()
      ]);
      
      setReservas(reservasData);
      setConferencistas(conferencistaData);
      setAuditorios(auditoriosData);
    } catch (error) {
      setError('Error al cargar datos');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingReserva) {
        await reservasService.update(editingReserva.id, formData);
      } else {
        await reservasService.create(formData);
      }
      setShowModal(false);
      setEditingReserva(null);
      resetForm();
      loadData();
    } catch (error) {
      setError('Error al guardar reserva');
      console.error('Error:', error);
    }
  };

  const handleEdit = (reserva) => {
    setEditingReserva(reserva);
    setFormData({
      codigo: reserva.codigo || '',
      descripcion: reserva.descripcion || '',
      id_conferencista: reserva.id_conferencista || '',
      id_auditorio: reserva.id_auditorio || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta reserva?')) {
      try {
        await reservasService.delete(id);
        loadData();
      } catch (error) {
        setError('Error al eliminar reserva');
        console.error('Error:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      codigo: '',
      descripcion: '',
      id_conferencista: '',
      id_auditorio: ''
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
    setEditingReserva(null);
    resetForm();
    setShowModal(true);
  };

  const getConferencistaName = (id) => {
    const conferencista = conferencistas.find(c => c.id === parseInt(id));
    return conferencista ? `${conferencista.nombre} ${conferencista.apellido}` : 'N/A';
  };

  const getAuditorioName = (id) => {
    const auditorio = auditorios.find(a => a.id === parseInt(id));
    return auditorio ? auditorio.nombre : 'N/A';
  };

  if (loading) {
    return <div className="loading">Cargando reservas...</div>;
  }

  return (
    <div className="reservas">
      <div className="reservas-header">
        <h2>Gestión de Reservas</h2>
        <p className="welcome-message">Bienvenido - {user?.nombre}</p>
        <button onClick={openCreateModal} className="btn-primary">
          Nueva Reserva
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="reservas-table">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Descripción</th>
              <th>Conferencista</th>
              <th>Auditorio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map((reserva) => (
              <tr key={reserva.id}>
                <td>{reserva.codigo}</td>
                <td>{reserva.descripcion}</td>
                <td>{getConferencistaName(reserva.id_conferencista)}</td>
                <td>{getAuditorioName(reserva.id_auditorio)}</td>
                <td className="actions">
                  <button 
                    onClick={() => handleEdit(reserva)}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(reserva.id)}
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
            <h3>{editingReserva ? 'Editar' : 'Nueva'} Reserva</h3>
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
                  <label>Descripción:</label>
                  <textarea
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleInputChange}
                    rows="3"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Conferencista:</label>
                  <select
                    name="id_conferencista"
                    value={formData.id_conferencista}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccione un conferencista</option>
                    {conferencistas.map((conferencista) => (
                      <option key={conferencista.id} value={conferencista.id}>
                        {conferencista.nombre} {conferencista.apellido}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Auditorio:</label>
                  <select
                    name="id_auditorio"
                    value={formData.id_auditorio}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccione un auditorio</option>
                    {auditorios.map((auditorio) => (
                      <option key={auditorio.id} value={auditorio.id}>
                        {auditorio.nombre} - {auditorio.ubicacion}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  {editingReserva ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reservas;
