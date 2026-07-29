import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';
import { toast } from 'react-toastify';
import './AdminPages.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: null,
    github_link: '',
    demo_link: '',
    technologies: '',
    category: '',
    status: 'Terminé',
    featured: false
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectService.getAll();
      if (response.data.success) {
        setProjects(response.data.projects);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingProject) {
        await projectService.update(editingProject.id, formData);
        toast.success('Projet mis à jour avec succès');
      } else {
        await projectService.create(formData);
        toast.success('Projet créé avec succès');
      }
      resetForm();
      fetchProjects();
    } catch (error) {
      toast.error('Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce projet ?')) return;

    try {
      await projectService.delete(id);
      toast.success('Projet supprimé avec succès');
      fetchProjects();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description || '',
      image: null,
      github_link: project.github_link || '',
      demo_link: project.demo_link || '',
      technologies: project.technologies || '',
      category: project.category || '',
      status: project.status || 'Terminé',
      featured: project.featured || false
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image: null,
      github_link: '',
      demo_link: '',
      technologies: '',
      category: '',
      status: 'Terminé',
      featured: false
    });
    setEditingProject(null);
    setShowForm(false);
  };

  if (loading && projects.length === 0) {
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
          <h2>Gestion des Projets</h2>
          <button 
            className="btn-primary-custom"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Fermer' : 'Ajouter un projet'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="admin-form">
            <h4>{editingProject ? 'Modifier le projet' : 'Nouveau projet'}</h4>
            <div className="row">
              <div className="col-md-6">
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
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Catégorie</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Ex: E-commerce, Gestion..."
                  />
                </div>
              </div>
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
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Lien GitHub</label>
                  <input
                    type="url"
                    name="github_link"
                    value={formData.github_link}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Lien Démo</label>
                  <input
                    type="url"
                    name="demo_link"
                    value={formData.demo_link}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://demo.com/..."
                  />
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Technologies (séparées par des virgules)</label>
                  <input
                    type="text"
                    name="technologies"
                    value={formData.technologies}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="React, Node.js, MySQL"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Statut</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="form-control"
                  >
                    <option value="Terminé">Terminé</option>
                    <option value="En cours">En cours</option>
                    <option value="En attente">En attente</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Image</label>
                  <input
                    type="file"
                    name="image"
                    onChange={handleFileChange}
                    accept="image/*"
                    className="form-control"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleChange}
                    />
                    Projet en vedette
                  </label>
                </div>
              </div>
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
                <th>Image</th>
                <th>Titre</th>
                <th>Catégorie</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <img 
                      src={project.image || '/images/default-project.jpg'} 
                      alt={project.title}
                      className="admin-thumb"
                    />
                  </td>
                  <td>{project.title}</td>
                  <td>{project.category || '-'}</td>
                  <td>
                    <span className={`status-badge ${project.status}`}>
                      {project.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn-edit"
                      onClick={() => handleEdit(project)}
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(project.id)}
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

export default Projects;