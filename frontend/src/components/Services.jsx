import React, { useState, useEffect } from 'react';
import { serviceService } from '../services/api';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const defaultServices = [
    {
      id: 1,
      title: 'Développement Web',
      description: 'Création de sites web modernes, rapides et entièrement responsives adaptés aux entreprises, commerces et particuliers.',
      icon: 'fas fa-globe'
    },
    {
      id: 2,
      title: 'Applications Web',
      description: 'Développement d\'applications web dynamiques avec React, Node.js, Express et MySQL.',
      icon: 'fas fa-code'
    },
    {
      id: 3,
      title: 'Gestion de Base de Données',
      description: 'Conception, optimisation et administration de bases de données relationnelles avec MySQL et PostgreSQL.',
      icon: 'fas fa-database'
    },
    {
      id: 4,
      title: 'UI / UX Design',
      description: 'Création d\'interfaces élégantes, intuitives et ergonomiques offrant une excellente expérience utilisateur.',
      icon: 'fas fa-paint-brush'
    },
    {
      id: 5,
      title: 'Sécurité',
      description: 'Implémentation d\'authentification sécurisée avec JWT, gestion des utilisateurs et protection des données.',
      icon: 'fas fa-shield-alt'
    },
    {
      id: 6,
      title: 'Déploiement',
      description: 'Publication des applications sur des serveurs Cloud avec configuration des bases de données et maintenance.',
      icon: 'fas fa-cloud-upload-alt'
    }
  ];

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceService.getAll();
      if (response.data.success && response.data.services.length > 0) {
        setServices(response.data.services);
      } else {
        setServices(defaultServices);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching services, using defaults:', error);
      setServices(defaultServices);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="services-component section-animate" id="services">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="services-component section-animate" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-center">Mes Services</h2>
          <p className="section-subtitle text-center">
            Des solutions sur mesure pour vos besoins digitaux
          </p>
        </div>

        <div className="row">
          {services.map((service) => (
            <div key={service.id} className="col-lg-4 col-md-6">
              <div className="service-card">
                <div className="service-icon">
                  <i className={service.icon || 'fas fa-code'}></i>
                </div>
                <h4 className="service-title">{service.title}</h4>
                <p className="service-description">{service.description}</p>
                <div className="service-hover-line"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;