const Message = require('../models/Message');

// ============================================
// OBTE: ALL MESSAGES
// ============================================
const getAllMessages = async (req, res) => {
    try {
        const messages = await Message.findAll();
        res.json({
            success: true,
            messages
        });
    } catch (error) {
        console.error('Get all messages error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des messages'
        });
    }
};

// ============================================
// OBTE: UNREAD MESSAGES
// ============================================
const getUnreadMessages = async (req, res) => {
    try {
        const messages = await Message.findUnread();
        res.json({
            success: true,
            messages
        });
    } catch (error) {
        console.error('Get unread messages error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des messages'
        });
    }
};

// ============================================
// OBTE: MESSAGE BY ID
// ============================================
const getMessageById = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await Message.findById(id);
        
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message non trouvé'
            });
        }

        await Message.markAsRead(id);

        res.json({
            success: true,
            message
        });
    } catch (error) {
        console.error('Get message by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération du message'
        });
    }
};

// ============================================
// CREATE: NEW MESSAGE (PUBLIC)
// ============================================
const createMessage = async (req, res) => {
    try {
        const { fullname, email, subject, message } = req.body;
        
        console.log('📥 Message reçu:', { fullname, email, subject, message });

        // Validation
        if (!fullname || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Veuillez remplir tous les champs obligatoires'
            });
        }

        const messageId = await Message.create({
            fullname,
            email,
            subject: subject || 'Sans sujet',
            message
        });

        const newMessage = await Message.findById(messageId);

        res.status(201).json({
            success: true,
            message: 'Message envoyé avec succès',
            data: newMessage
        });
    } catch (error) {
        console.error('❌ Create message error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de l\'envoi du message: ' + error.message
        });
    }
};

// ============================================
// UPDATE: MARK AS READ
// ============================================
const markAsRead = async (req, res) => {
    try {
        const { id } = req.params;

        const existingMessage = await Message.findById(id);
        if (!existingMessage) {
            return res.status(404).json({
                success: false,
                message: 'Message non trouvé'
            });
        }

        await Message.markAsRead(id);

        res.json({
            success: true,
            message: 'Message marqué comme lu'
        });
    } catch (error) {
        console.error('Mark as read error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors du marquage du message'
        });
    }
};

// ============================================
// DELETE: MESSAGE
// ============================================
const deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;

        const existingMessage = await Message.findById(id);
        if (!existingMessage) {
            return res.status(404).json({
                success: false,
                message: 'Message non trouvé'
            });
        }

        await Message.delete(id);

        res.json({
            success: true,
            message: 'Message supprimé avec succès'
        });
    } catch (error) {
        console.error('Delete message error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la suppression du message'
        });
    }
};

// ============================================
// GET: UNREAD COUNT
// ============================================
const getUnreadCount = async (req, res) => {
    try {
        const count = await Message.countUnread();
        res.json({
            success: true,
            unread: count
        });
    } catch (error) {
        console.error('Get unread count error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération du nombre de messages'
        });
    }
};

// ============================================
// EXPORT
// ============================================
module.exports = {
    getAllMessages,
    getUnreadMessages,
    getMessageById,
    createMessage,
    markAsRead,
    deleteMessage,
    getUnreadCount
};