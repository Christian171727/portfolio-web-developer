import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import './Portfolio.css';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      console.log('📤 Récupération des projets...');
      const response = await projectService.getAll();
      console.log('📥 Réponse:', response.data);
      
      if (response.data.success && response.data.projects.length > 0) {
        console.log('✅ Projets trouvés:', response.data.projects.length);
        setProjects(response.data.projects);
      } else {
        console.log('⚠️ Aucun projet trouvé dans la base de données');
        setProjects([]);
      }
      setLoading(false);
    } catch (error) {
      console.error('❌ Erreur lors de la récupération des projets:', error);
      setLoading(false);
    }
  };

  // Extraire toutes les catégories uniques
  const categories = ['all', ...new Set(projects.map(p => p.category || 'Autre'))];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  // ============================================
  // FONCTION POUR OBTENIR LE CHEMIN DE L'IMAGE
  // ============================================
  const getImagePath = (imagePath) => {
    if (!imagePath) return null;
    
    // Si l'image commence par http ou https (URL externe)
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    
    // Si l'image commence par /uploads/ ou /images/, on la garde
    if (imagePath.startsWith('/uploads/') || imagePath.startsWith('/images/')) {
      return imagePath;
    }
    
    // Si c'est juste le nom du fichier (ex: gestion-employes.png)
    // On ajoute le chemin vers public/uploads/projects/
    return `/uploads/projects/${imagePath}`;
  };

  // Placeholder SVG raha tsy misy sary
  const placeholderImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%231a1a1a'/%3E%3Ctext x='50%25' y='45%25' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-family='Arial' font-size='40'%3E🖼%3C/text%3E%3Ctext x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' fill='%23666' font-family='Arial' font-size='16'%3EAucune image%3C/text%3E%3C/svg%3E";

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
    hover: { y: -10, transition: { duration: 0.3 } }
  };

  if (loading) {
    return (
      <section className="portfolio-section" id="projects">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
          <p className="text-muted mt-3">Chargement des projets...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="portfolio-section section-animate" id="projects">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            className="section-title text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Mes Projets
          </motion.h2>
          <motion.p 
            className="section-subtitle text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Découvrez quelques-uns de mes travaux récents
          </motion.p>
        </div>

        {/* Filtres */}
        {projects.length > 0 && (
          <motion.div 
            className="portfolio-filter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat === 'all' ? 'Tous' : cat}
              </button>
            ))}
          </motion.div>
        )}

        {/* Projets */}
        {filteredProjects.length > 0 ? (
          <motion.div 
            className="row"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            {filteredProjects.map((project) => {
              // Récupérer le chemin de l'image
              let imageSrc = placeholderImage;
              
              if (project.image) {
                const path = getImagePath(project.image);
                if (path) {
                  imageSrc = path;
                }
              }
              
              console.log(`🖼️ Image pour ${project.title}:`, imageSrc);
              
              return (
                <motion.div 
                  key={project.id} 
                  className="col-lg-4 col-md-6"
                  variants={cardVariants}
                  whileHover="hover"
                >
                  <div className="portfolio-card glass">
                    <div className="portfolio-image-wrapper">
                      <img 
                        src={imageSrc}
                        alt={project.title}
                        className="portfolio-image"
                        onError={(e) => {
                          console.log(`⚠️ Erreur de chargement pour ${project.title}:`, e.target.src);
                          e.target.src = placeholderImage;
                        }}
                        onClick={() => setSelectedProject(project)}
                      />
                      <div className="portfolio-overlay">
                        <div className="portfolio-links">
                          {project.demo_link && project.demo_link !== '#' && (
                            <a href={project.demo_link} target="_blank" rel="noopener noreferrer" className="demo-btn">
                              <i className="fas fa-external-link-alt"></i>
                              <span>Démo</span>
                            </a>
                          )}
                          {project.github_link && project.github_link !== '#' && (
                            <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="github-btn">
                              <i className="fab fa-github"></i>
                              <span>GitHub</span>
                            </a>
                          )}
                          <button className="zoom-btn" onClick={() => setSelectedProject(project)}>
                            <i className="fas fa-search-plus"></i>
                            <span>Zoom</span>
                          </button>
                        </div>
                      </div>
                      <span className={`portfolio-status ${project.status === 'Terminé' ? 'completed' : 'in-progress'}`}>
                        {project.status || 'Terminé'}
                      </span>
                      {project.featured && (
                        <span className="portfolio-featured">
                          <i className="fas fa-star"></i> En vedette
                        </span>
                      )}
                    </div>
                    <div className="portfolio-info">
                      <div className="portfolio-header">
                        <h4 className="portfolio-title">{project.title}</h4>
                        <span className="portfolio-year">
                          {project.created_at ? new Date(project.created_at).getFullYear() : '2026'}
                        </span>
                      </div>
                      <p className="portfolio-description">
                        {project.description?.slice(0, 100)}...
                      </p>
                      <div className="portfolio-tech">
                        {project.technologies?.split(',').map((tech, i) => (
                          <span key={i} className="tech-tag">{tech.trim()}</span>
                        ))}
                      </div>
                      <div className="portfolio-category">
                        <i className="fas fa-tag"></i> {project.category || 'Web Application'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="text-center py-5">
            <div className="coming-soon">
              <i className="fas fa-rocket"></i>
              <h3>Coming Soon</h3>
              <p>De nouveaux projets seront bientôt disponibles.</p>
              <p className="text-muted" style={{ fontSize: '0.9rem', marginTop: '10px' }}>
                En attendant, n'hésitez pas à me contacter pour discuter de vos idées de projet.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modal pour agrandir l'image */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              className="project-modal-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedProject(null)}>
                <i className="fas fa-times"></i>
              </button>
              {selectedProject.image ? (
                <img 
                  src={getImagePath(selectedProject.image) || placeholderImage}
                  alt={selectedProject.title}
                  onError={(e) => {
                    e.target.src = placeholderImage;
                  }}
                />
              ) : (
                <img src={placeholderImage} alt={selectedProject.title} />
              )}
              <div className="modal-info">
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>
                <div className="modal-tech">
                  {selectedProject.technologies?.split(',').map((tech, i) => (
                    <span key={i} className="tech-tag">{tech.trim()}</span>
                  ))}
                </div>
                <div className="modal-actions">
                  {selectedProject.demo_link && selectedProject.demo_link !== '#' && (
                    <a href={selectedProject.demo_link} target="_blank" rel="noopener noreferrer" className="btn-primary-custom">
                      <i className="fas fa-external-link-alt"></i> Voir la démo
                    </a>
                  )}
                  {selectedProject.github_link && selectedProject.github_link !== '#' && (
                    <a href={selectedProject.github_link} target="_blank" rel="noopener noreferrer" className="btn-outline-custom">
                      <i className="fab fa-github"></i> Voir le code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;