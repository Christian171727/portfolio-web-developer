import React, { useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [imageError, setImageError] = useState(false);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content">
            <h4 className="hero-greeting animate-fadeInUp">Bonjour, je suis</h4>
            <h1 className="hero-name animate-fadeInUp">
              MAMELSON Jean Christian
            </h1>
            <div className="hero-title animate-fadeInUp">
              <span className="typed-text">Full Stack Web Developer</span>
            </div>
            <p className="hero-description animate-fadeInUp">
              Passionné par le développement web, je crée des solutions digitales 
              innovantes et performantes pour aider les entreprises à se démarquer.
            </p>
            <div className="hero-buttons animate-fadeInUp">
              <a href="/cv.png" download className="btn-primary-custom">
                <i className="fas fa-download"></i> Télécharger CV
              </a>
              <button onClick={scrollToContact} className="btn-outline-custom">
                <i className="fas fa-envelope"></i> Me Contacter
              </button>
            </div>
          </div>
          <div className="col-lg-6 hero-image-wrapper">
            <div className="hero-image-container animate-zoomIn">
              <div className="hero-image-glow"></div>
              {!imageError ? (
                <img 
                  src="/images/zaho.png" 
                  alt="MAMELSON Jean Christian" 
                  className="hero-image"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="hero-image-placeholder">
                  <span className="placeholder-icon">👤</span>
                  <span className="placeholder-text">MAMELSON</span>
                </div>
              )}
              <div className="hero-image-border"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;