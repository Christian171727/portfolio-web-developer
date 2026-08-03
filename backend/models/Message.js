const db = require('../config/db');

const Message = {
    // ============================================
    // Obtenir tous les messages
    // ============================================
    findAll: async () => {
        try {
            const result = await db.query(
                'SELECT * FROM messages ORDER BY created_at DESC'
            );
            return result.rows;
        } catch (error) {
            console.error('FindAll error:', error);
            throw error;
        }
    },

    // ============================================
    // Obtenir les messages non lus
    // ============================================
    findUnread: async () => {
        try {
            const result = await db.query(
                'SELECT * FROM messages WHERE is_read = FALSE ORDER BY created_at DESC'
            );
            return result.rows;
        } catch (error) {
            console.error('FindUnread error:', error);
            throw error;
        }
    },

    // ============================================
    // Obtenir un message par ID
    // ============================================
    findById: async (id) => {
        try {
            const result = await db.query(
                'SELECT * FROM messages WHERE id = $1',
                [id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('FindById error:', error);
            throw error;
        }
    },

    // ============================================
    // Créer un message
    // ============================================
    create: async (data) => {
        try {
            const { fullname, email, subject, message } = data;
            console.log('📝 Insertion message:', { fullname, email, subject, message });
            
            const result = await db.query(
                'INSERT INTO messages (fullname, email, subject, message) VALUES ($1, $2, $3, $4) RETURNING id',
                [fullname, email, subject || null, message]
            );
            console.log('✅ Message inséré, ID:', result.rows[0].id);
            return result.rows[0].id;
        } catch (error) {
            console.error('Create error:', error);
            throw error;
        }
    },

    // ============================================
    // Marquer comme lu
    // ============================================
    markAsRead: async (id) => {
        try {
            const result = await db.query(
                'UPDATE messages SET is_read = TRUE WHERE id = $1',
                [id]
            );
            return result;
        } catch (error) {
            console.error('MarkAsRead error:', error);
            throw error;
        }
    },

    // ============================================
    // Supprimer un message
    // ============================================
    delete: async (id) => {
        try {
            const result = await db.query(
                'DELETE FROM messages WHERE id = $1',
                [id]
            );
            return result.rowCount > 0;
        } catch (error) {
            console.error('Delete error:', error);
            throw error;
        }
    },

    // ============================================
    // Compter les messages non lus
    // ============================================
    countUnread: async () => {
        try {
            const result = await db.query(
                'SELECT COUNT(*) as total FROM messages WHERE is_read = FALSE'
            );
            return parseInt(result.rows[0].total);
        } catch (error) {
            console.error('CountUnread error:', error);
            throw error;
        }
    },

    // ============================================
    // Compter tous les messages
    // ============================================
    count: async () => {
        try {
            const result = await db.query(
                'SELECT COUNT(*) as total FROM messages'
            );
            return parseInt(result.rows[0].total);
        } catch (error) {
            console.error('Count error:', error);
            throw error;
        }
    }
};

module.exports = Message;