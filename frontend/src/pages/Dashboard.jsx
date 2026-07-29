import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { statsService, projectService, messageService, skillService, serviceService } from '../services/api';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_projects: 0,
    happy_clients: 0,
    years_experience: 0,
    awards: 0,
    unread_messages: 0,
    total_skills: 0,
    total_services: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState({
    fullname: 'Admin',
    email: 'admin@portfolio.com',
    role: 'admin'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Tsy misy verification token intsony
    // Afaka miditra mivantana amin'ny dashboard
    fetchData();
  }, []);

  // ============================================
  // FETCH DATA AVEC DEBUG
  // ============================================
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log('📤 Récupération des données du dashboard...');
      console.log('🔗 API URL:', 'http://localhost:5000/api');
      
      // === TEST DE CONNEXION ===
      console.log('📤 Test de connexion au backend...');
      try {
        const healthCheck = await fetch('http://localhost:5000/api/health');
        const healthData = await healthCheck.json();
        console.log('✅ Health check réussi:', healthData);
      } catch (healthError) {
        console.error('❌ Health check échoué:', healthError.message);
        setError('Impossible de contacter le serveur. Vérifiez que le backend est en cours d\'exécution sur http://localhost:5000');
        setLoading(false);
        return;
      }
      
      // === RÉCUPÉRER LES STATISTIQUES ===
      console.log('📤 Récupération des statistiques...');
      try {
        const statsResponse = await statsService.getStats();
        console.log('📥 Statistiques reçues:', statsResponse.data);
        
        if (statsResponse.data.success) {
          setStats(prev => ({
            ...prev,
            ...statsResponse.data.stats
          }));
        }
      } catch (statsError) {
        console.error('❌ Erreur stats:', statsError.message);
      }

      // === RÉCUPÉRER LES MESSAGES NON LUS ===
      console.log('📤 Récupération des messages non lus...');
      try {
        const messagesResponse = await messageService.getUnreadCount();
        console.log('📥 Messages non lus:', messagesResponse.data);
        
        if (messagesResponse.data.success) {
          setStats(prev => ({
            ...prev,
            unread_messages: messagesResponse.data.unread || 0
          }));
        }
      } catch (msgError) {
        console.error('❌ Erreur messages:', msgError.message);
      }

      // === RÉCUPÉRER LES COMPÉTENCES ===
      console.log('📤 Récupération des compétences...');
      try {
        const skillsResponse = await skillService.getAll();
        console.log('📥 Compétences reçues:', skillsResponse.data);
        
        if (skillsResponse.data.success) {
          setStats(prev => ({
            ...prev,
            total_skills: skillsResponse.data.skills?.length || 0
          }));
        }
      } catch (skillsError) {
        console.error('❌ Erreur compétences:', skillsError.message);
      }

      // === RÉCUPÉRER LES SERVICES ===
      console.log('📤 Récupération des services...');
      try {
        const servicesResponse = await serviceService.getAll();
        console.log('📥 Services reçus:', servicesResponse.data);
        
        if (servicesResponse.data.success) {
          setStats(prev => ({
            ...prev,
            total_services: servicesResponse.data.services?.length || 0
          }));
        }
      } catch (servicesError) {
        console.error('❌ Erreur services:', servicesError.message);
      }

      console.log('✅ Toutes les données récupérées avec succès!');
      setLoading(false);
      
    } catch (error) {
      console.error('❌ Erreur générale:', error);
      setError('Erreur lors du chargement des données. Veuillez réessayer.');
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const statCards = [
    { 
      key: 'total_projects', 
      label: 'Projets', 
      icon: 'fas fa-folder-open', 
      color: '#C1121F',
      link: '/projects'
    },
    { 
      key: 'total_skills', 
      label: 'Compétences', 
      icon: 'fas fa-code', 
      color: '#D4AF37',
      link: '/skills'
    },
    { 
      key: 'total_services', 
      label: 'Services', 
      icon: 'fas fa-cogs', 
      color: '#28a745',
      link: '/services'
    },
    { 
      key: 'unread_messages', 
      label: 'Messages non lus', 
      icon: 'fas fa-envelope', 
      color: '#17a2b8',
      link: '/messages'
    },
  ];

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
          <p className="text-muted mt-3">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <div className="container py-5">
          <div className="dashboard-error">
            <i className="fas fa-exclamation-circle"></i>
            <h3>Erreur de connexion</h3>
            <p>{error}</p>
            <button onClick={() => window.location.reload()} className="btn-primary-custom">
              <i className="fas fa-sync"></i> Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="dashboard-header-left">
            <h2>Tableau de Bord</h2>
            <p>Bienvenue, <strong>{user?.fullname || 'Admin'}</strong> 👋</p>
          </div>
          <div className="dashboard-header-right">
            <button onClick={handleBack} className="btn-back">
              <i className="fas fa-arrow-left"></i> Retour
            </button>
          </div>
        </div>

        <div className="dashboard-stats">
          {statCards.map((card) => (
            <Link to={card.link} key={card.key} className="stat-card">
              <div className="stat-icon" style={{ background: card.color + '20', color: card.color }}>
                <i className={card.icon}></i>
              </div>
              <div className="stat-info">
                <h3>{stats[card.key] || 0}</h3>
                <span>{card.label}</span>
              </div>
              <div className="stat-arrow">
                <i className="fas fa-chevron-right"></i>
              </div>
            </Link>
          ))}
        </div>

        <div className="dashboard-actions">
          <h4><i className="fas fa-bolt"></i> Actions Rapides</h4>
          <div className="actions-grid">
            <Link to="/projects" className="action-card">
              <i className="fas fa-plus-circle"></i>
              <span>Ajouter un projet</span>
            </Link>
            <Link to="/skills" className="action-card">
              <i className="fas fa-plus-circle"></i>
              <span>Ajouter une compétence</span>
            </Link>
            <Link to="/services" className="action-card">
              <i className="fas fa-plus-circle"></i>
              <span>Ajouter un service</span>
            </Link>
            <Link to="/messages" className="action-card">
              <i className="fas fa-envelope"></i>
              <span>Voir les messages</span>
            </Link>
          </div>
        </div>

        <div className="dashboard-info">
          <div className="info-card">
            <h4><i className="fas fa-info-circle"></i> À propos</h4>
            <p>
              Ce tableau de bord vous permet de gérer l'ensemble de votre portfolio.
              Vous pouvez ajouter, modifier ou supprimer des projets, des compétences,
              des services et consulter les messages de vos visiteurs.
            </p>
          </div>
          <div className="info-card">
            <h4><i className="fas fa-user"></i> Profil</h4>
            <div className="profile-info">
              <div className="profile-item">
                <span className="label">Nom</span>
                <span className="value">{user?.fullname || 'Non défini'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Email</span>
                <span className="value">{user?.email || 'Non défini'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Rôle</span>
                <span className="value">{user?.role || 'Admin'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;