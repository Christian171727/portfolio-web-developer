import React, { useState, useEffect } from 'react';
import CountUp from 'react-countup';
import './Stats.css';

const Stats = () => {
  const [stats] = useState({
    projects: 20,
    technologies: 10,
    clients: 100,
    years: 3
  });

  const statItems = [
    { key: 'projects', label: 'Projets réalisés', icon: 'fas fa-folder-open', suffix: '+' },
    { key: 'technologies', label: 'Technologies maîtrisées', icon: 'fas fa-code', suffix: '+' },
    { key: 'clients', label: 'Clients satisfaits', icon: 'fas fa-user-check', suffix: '%' },
    { key: 'years', label: "Années d'apprentissage", icon: 'fas fa-calendar-alt', suffix: '+' }
  ];

  return (
    <section className="stats-section section-animate" id="stats">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-center">Statistiques</h2>
          <p className="section-subtitle text-center">
            Quelques chiffres qui parlent de mon parcours
          </p>
        </div>

        <div className="row">
          {statItems.map((item) => (
            <div key={item.key} className="col-lg-3 col-md-6">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className={item.icon}></i>
                </div>
                <div className="stat-number">
                  <CountUp
                    end={stats[item.key] || 0}
                    duration={2.5}
                    separator=" "
                  />
                  {item.suffix}
                </div>
                <p className="stat-label">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;