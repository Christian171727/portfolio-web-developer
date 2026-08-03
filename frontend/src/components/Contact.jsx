import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Informations de contact
  const contactInfo = {
    phone: '+261 38 29 552 12',
    phoneLink: '261382955212',
    whatsapp: '261382955212',
    email: 'mamelsonjeanchristian@gmail.com',
    address: 'Antananarivo, Madagascar'
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.fullname || !formData.email || !formData.message) {
      setError('Veuillez remplir tous les champs obligatoires');
      setLoading(false);
      return;
    }

    try {
      console.log('📤 Envoi du message:', formData);
      
      const response = await axios.post('http://localhost:5001/api/messages', formData, {
        headers: { 'Content-Type': 'application/json' }
      });
      
      console.log('📥 Réponse:', response.data);
      
      if (response.data.success) {
        toast.success('✅ Message envoyé avec succès !');
        setFormData({
          fullname: '',
          email: '',
          subject: '',
          message: ''
        });
        setError('');
      } else {
        setError(response.data.message || 'Erreur lors de l\'envoi');
      }
    } catch (error) {
      console.error('❌ Erreur:', error);
      
      if (error.response) {
        setError(error.response.data?.message || 'Erreur du serveur');
      } else if (error.request) {
        setError('Impossible de contacter le serveur. Vérifiez que le backend est en cours d\'exécution sur http://localhost:5001');
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-component section-animate" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-center">Contactez-moi</h2>
          <p className="section-subtitle text-center">
            N'hésitez pas à me contacter pour vos projets
          </p>
        </div>

        <div className="row">
          <div className="col-lg-5">
            <div className="contact-info">
              {/* Téléphone */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div>
                  <h5>Téléphone</h5>
                  <a href={`tel:${contactInfo.phoneLink}`} className="contact-link">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <div>
                  <h5>WhatsApp</h5>
                  <a 
                    href={`https://wa.me/${contactInfo.whatsapp}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="whatsapp-link"
                  >
                    <i className="fab fa-whatsapp"></i> 
                    <span>Discuter sur WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <h5>Email</h5>
                  <a href={`mailto:${contactInfo.email}`} className="contact-link">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              {/* Adresse */}
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h5>Adresse</h5>
                  <p>{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            {error && (
              <div className="contact-error">
                <i className="fas fa-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="text"
                      name="fullname"
                      placeholder="Votre nom complet"
                      value={formData.fullname}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Votre email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Sujet du message"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Votre message..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-control"
                ></textarea>
              </div>
              <button type="submit" className="btn-primary-custom" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Envoyer le message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;