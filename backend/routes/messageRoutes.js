const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const { auth, isAdmin } = require('../middleware/auth');

// Route publique (envoi de message) - DOIT être en premier
router.post('/', messageController.createMessage);

// Routes protégées (admin uniquement)
router.get('/', auth, isAdmin, messageController.getAllMessages);
router.get('/unread', auth, isAdmin, messageController.getUnreadMessages);
router.get('/unread-count', auth, isAdmin, messageController.getUnreadCount);
router.get('/:id', auth, isAdmin, messageController.getMessageById);
router.put('/:id/read', auth, isAdmin, messageController.markAsRead);
router.delete('/:id', auth, isAdmin, messageController.deleteMessage);

module.exports = router;