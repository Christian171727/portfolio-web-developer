import React, { useState } from 'react';
import './About.css';

const About = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="about-section section-animate" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-center">À Propos de Moi</h2>
          <p className="section-subtitle text-center">
            Découvrez mon parcours et mes compétences
          </p>
        </div>

        <div className="row align-items-center mt-5">
          <div className="col-lg-4">
            <div className="about-image-wrapper">
              {!imageError ? (
                <img 
                  src="/images/zaho.png" 
                  alt="MAMELSON Jean Christian"
                  className="about-image"
                  loading="lazy"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="about-image-placeholder">
                  <span className="placeholder-icon">👤</span>
                  <span className="placeholder-text">MAMELSON</span>
                </div>
              )}
            </div>
          </div>
          <div className="col-lg-8">
            <h3 className="about-name">MAMELSON Jean Christian</h3>
            <p className="about-profession">Full Stack Web Developer</p>
            <p className="about-description">
              Je m'appelle MAMELSON JEAN CHRISTIAN, étudiant en informatique et développeur Full Stack passionné par la création de solutions numériques modernes, performantes et sécurisées.
            </p>
            <p className="about-description">
              Depuis plusieurs années, je développe des applications web dynamiques, des systèmes de gestion, des plateformes e-commerce ainsi que des interfaces modernes répondant aux besoins des entreprises et des particuliers.
            </p>
            <p className="about-description">
              J'aime apprendre de nouvelles technologies et relever des défis techniques afin de proposer des solutions innovantes, intuitives et évolutives.
            </p>
            <p className="about-description">
              Mon objectif est de concevoir des applications fiables offrant une excellente expérience utilisateur tout en respectant les bonnes pratiques du développement logiciel.
            </p>
            <div className="about-info-grid">
              <div className="about-info-item">
                <span className="label">📧 Email</span>
                <span className="value">mamelsonjeanchristian@gmail.com</span>
              </div>
              <div className="about-info-item">
                <span className="label">📱 Téléphone</span>
                <span className="value">+261 38 29 55 212</span>
              </div>
              <div className="about-info-item">
                <span className="label">📍 Localisation</span>
                <span className="value">Madagascar</span>
              </div>
              <div className="about-info-item">
                <span className="label">💼 Statut</span>
                <span className="value">Étudiant & Freelance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;