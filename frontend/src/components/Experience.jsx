import React, { useState, useEffect } from 'react';
import { experienceService } from '../services/api';
import './Experience.css';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const response = await experienceService.getAll();
      if (response.data.success) {
        setExperiences(response.data.experiences);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching experiences:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="experience-section" id="experience">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
        </div>
      </section>
    );
  }

  if (experiences.length === 0) {
    return null;
  }

  return (
    <section className="experience-section section-animate" id="experience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-center">Expériences Professionnelles</h2>
          <p className="section-subtitle text-center">
            Mon parcours dans le développement web
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot">
                <i className="fas fa-briefcase"></i>
              </div>
              <div className="timeline-content">
                <div className="timeline-date">
                  {new Date(exp.start_date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })} 
                  - {exp.current ? 'Présent' : new Date(exp.end_date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                </div>
                <h4 className="timeline-title">{exp.position}</h4>
                <h5 className="timeline-company">{exp.company}</h5>
                <p className="timeline-description">{exp.description}</p>
                {exp.current && (
                  <span className="timeline-badge">Actuel</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;