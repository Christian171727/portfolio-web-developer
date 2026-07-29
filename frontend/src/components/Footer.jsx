import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { platform: 'Facebook', icon: 'fab fa-facebook-f', url: 'https://facebook.com/' },
    { platform: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/' },
    { platform: 'LinkedIn', icon: 'fab fa-linkedin-in', url: 'https://linkedin.com/' },
    { platform: 'WhatsApp', icon: 'fab fa-whatsapp', url: 'https://wa.me/261382955212' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">
              MAMELSON<span className="gold-text">.</span>
            </h3>
            <p className="footer-description">
              Développeur Full Stack passionné par la création de solutions web innovantes.
            </p>
          </div>

          <div className="footer-links">
            <h4>Liens Rapides</h4>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><a href="/#about">À Propos</a></li>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#projects">Projets</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-social">
            <h4>Suivez-moi</h4>
            <div className="social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={social.platform}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} MAMELSON Jean Christian. Tous droits réservés.
          </p>
          <p className="footer-tech">
            Made with <i className="fas fa-heart gold-text"></i> using React & Node.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;