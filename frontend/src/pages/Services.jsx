import React, { useState, useEffect } from 'react';
import { serviceService } from '../services/api';
import { toast } from 'react-toastify';
import './AdminPages.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: ''
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceService.getAll();
      if (response.data.success) {
        setServices(response.data.services);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching services:', error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingService) {
        await serviceService.update(editingService.id, formData);
        toast.success('Service mis à jour avec succès');
      } else {
        await serviceService.create(formData);
        toast.success('Service créé avec succès');
      }
      resetForm();
      fetchServices();
    } catch (error) {
      toast.error('Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce service ?')) return;

    try {
      await serviceService.delete(id);
      toast.success('Service supprimé avec succès');
      fetchServices();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      description: service.description || '',
      icon: service.icon || ''
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      icon: ''
    });
    setEditingService(null);
    setShowForm(false);
  };

  if (loading && services.length === 0) {
    return (
      <div className="admin-page">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-page-header">
          <h2>Gestion des Services</h2>
          <button 
            className="btn-primary-custom"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Fermer' : 'Ajouter un service'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="admin-form">
            <h4>{editingService ? 'Modifier le service' : 'Nouveau service'}</h4>
            <div className="form-group">
              <label>Titre</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="form-control"
              ></textarea>
            </div>
            <div className="form-group">
              <label>Icône (classe FontAwesome)</label>
              <input
                type="text"
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                className="form-control"
                placeholder="Ex: fas fa-code, fa-solid fa-globe..."
              />
              <small className="form-text text-muted">
                Ex: <code>fas fa-code</code>, <code>fa-solid fa-globe</code>, <code>fa-regular fa-star</code>
              </small>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary-custom" disabled={loading}>
                {loading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button type="button" className="btn-outline-custom" onClick={resetForm}>
                Annuler
              </button>
            </div>
          </form>
        )}

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Icône</th>
                <th>Titre</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td>
                    <span className="service-icon-display">
                      <i className={service.icon || 'fas fa-code'}></i>
                    </span>
                  </td>
                  <td>{service.title}</td>
                  <td>{service.description?.slice(0, 60)}...</td>
                  <td>
                    <button 
                      className="btn-edit"
                      onClick={() => handleEdit(service)}
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(service.id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Services;