import React, { useState, useEffect } from 'react';
import { skillService } from '../services/api';
import { toast } from 'react-toastify';
import './AdminPages.css';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    skill_name: '',
    percentage: 50,
    icon: '',
    category: 'frontend'
  });

  const categories = [
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'database', label: 'Base de Données' },
    { value: 'tools', label: 'Outils' }
  ];

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await skillService.getAll();
      if (response.data.success) {
        setSkills(response.data.skills);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching skills:', error);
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
      if (editingSkill) {
        await skillService.update(editingSkill.id, formData);
        toast.success('Compétence mise à jour avec succès');
      } else {
        await skillService.create(formData);
        toast.success('Compétence créée avec succès');
      }
      resetForm();
      fetchSkills();
    } catch (error) {
      toast.error('Erreur lors de l\'enregistrement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cette compétence ?')) return;

    try {
      await skillService.delete(id);
      toast.success('Compétence supprimée avec succès');
      fetchSkills();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setFormData({
      skill_name: skill.skill_name,
      percentage: skill.percentage,
      icon: skill.icon || '',
      category: skill.category || 'frontend'
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      skill_name: '',
      percentage: 50,
      icon: '',
      category: 'frontend'
    });
    setEditingSkill(null);
    setShowForm(false);
  };

  const getCategoryLabel = (category) => {
    const found = categories.find(c => c.value === category);
    return found ? found.label : category;
  };

  if (loading && skills.length === 0) {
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
          <h2>Gestion des Compétences</h2>
          <button 
            className="btn-primary-custom"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Fermer' : 'Ajouter une compétence'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="admin-form">
            <h4>{editingSkill ? 'Modifier la compétence' : 'Nouvelle compétence'}</h4>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    name="skill_name"
                    value={formData.skill_name}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Pourcentage</label>
                  <input
                    type="number"
                    name="percentage"
                    value={formData.percentage}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    required
                    className="form-control"
                  />
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Icône (classe FontAwesome)</label>
                  <input
                    type="text"
                    name="icon"
                    value={formData.icon}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Ex: fab fa-react, fab fa-node..."
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Catégorie</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-control"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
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
                <th>Nom</th>
                <th>Pourcentage</th>
                <th>Catégorie</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id}>
                  <td>
                    {skill.icon && <i className={`${skill.icon} me-2`}></i>}
                    {skill.skill_name}
                  </td>
                  <td>
                    <div className="skill-bar-mini">
                      <div 
                        className="skill-bar-mini-fill" 
                        style={{ width: `${skill.percentage}%` }}
                      ></div>
                      <span>{skill.percentage}%</span>
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">
                      {getCategoryLabel(skill.category)}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn-edit"
                      onClick={() => handleEdit(skill)}
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(skill.id)}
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

export default Skills;