import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const scrollToSection = (sectionId) => {
    setIsOpen(false);
    
    if (location.pathname === '/') {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }
  };

  const navLinks = [
    { path: '/', label: 'Accueil', isLink: true },
    { id: 'about', label: 'À Propos', isLink: false },
    { id: 'skills', label: 'Compétences', isLink: false },
    { id: 'services', label: 'Services', isLink: false },
    { id: 'projects', label: 'Projets', isLink: false },
    { id: 'contact', label: 'Contact', isLink: false },
  ];

  return (
    <nav className={`navbar-custom ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-text">MAMELSON</span>
          <span className="logo-dot">.</span>
        </Link>

        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            link.isLink ? (
              <Link
                key={link.path}
                to={link.path}
                className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ) : (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="navbar-link navbar-section-link"
              >
                {link.label}
              </button>
            )
          ))}
        </div>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span className={`toggle-bar ${isOpen ? 'active' : ''}`}></span>
          <span className={`toggle-bar ${isOpen ? 'active' : ''}`}></span>
          <span className={`toggle-bar ${isOpen ? 'active' : ''}`}></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;