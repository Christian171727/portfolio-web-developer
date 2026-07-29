import React, { useState, useEffect } from 'react';
import { messageService } from '../services/api';
import { toast } from 'react-toastify';
import './AdminPages.css';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await messageService.getAll();
      if (response.data.success) {
        setMessages(response.data.messages);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await messageService.markAsRead(id);
      toast.success('Message marqué comme lu');
      fetchMessages();
    } catch (error) {
      toast.error('Erreur lors du marquage');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce message ?')) return;

    try {
      await messageService.delete(id);
      toast.success('Message supprimé avec succès');
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
      fetchMessages();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleView = (message) => {
    setSelectedMessage(message);
    if (!message.is_read) {
      handleMarkAsRead(message.id);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading && messages.length === 0) {
    return (
      <div className="admin-page">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-page-header">
          <h2>Messages</h2>
          <span className="badge-messages">
            {messages.filter(m => !m.is_read).length} non lus
          </span>
        </div>

        <div className="messages-layout">
          <div className="messages-list">
            {messages.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-inbox"></i>
                <p>Aucun message</p>
              </div>
            ) : (
              messages.map((message) => (
                <div 
                  key={message.id}
                  className={`message-item ${!message.is_read ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'active' : ''}`}
                  onClick={() => handleView(message)}
                >
                  <div className="message-item-header">
                    <strong>{message.fullname}</strong>
                    <span className="message-date">{formatDate(message.created_at)}</span>
                  </div>
                  <div className="message-item-subject">{message.subject}</div>
                  <div className="message-item-preview">
                    {message.message.slice(0, 60)}...
                  </div>
                  {!message.is_read && (
                    <span className="unread-dot"></span>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="message-detail">
            {selectedMessage ? (
              <>
                <div className="message-detail-header">
                  <h4>{selectedMessage.subject}</h4>
                  <div className="message-detail-meta">
                    <span>
                      <strong>De:</strong> {selectedMessage.fullname}
                    </span>
                    <span>
                      <strong>Email:</strong> {selectedMessage.email}
                    </span>
                    <span>
                      <strong>Date:</strong> {formatDate(selectedMessage.created_at)}
                    </span>
                  </div>
                </div>
                <div className="message-detail-body">
                  <p>{selectedMessage.message}</p>
                </div>
                <div className="message-detail-actions">
                  <button 
                    className="btn-delete"
                    onClick={() => handleDelete(selectedMessage.id)}
                  >
                    <i className="fas fa-trash"></i> Supprimer
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <i className="fas fa-envelope-open-text"></i>
                <p>Sélectionnez un message pour le lire</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;