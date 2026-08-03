const db = require('../config/db');

const User = {
    // Trouver un utilisateur par email
    findByEmail: async (email) => {
        try {
            const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
            return result.rows[0];
        } catch (error) {
            console.error('FindByEmail error:', error);
            throw error;
        }
    },

    // Trouver un utilisateur par ID
    findById: async (id) => {
        try {
            const result = await db.query(
                'SELECT id, fullname, email, phone, profession, photo, about, github, linkedin, facebook, whatsapp, role FROM users WHERE id = $1',
                [id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('FindById error:', error);
            throw error;
        }
    },

    // Mettre à jour le profil
    updateProfile: async (id, data) => {
        const { fullname, phone, profession, about, github, linkedin, facebook, whatsapp } = data;
        try {
            const result = await db.query(
                'UPDATE users SET fullname = $1, phone = $2, profession = $3, about = $4, github = $5, linkedin = $6, facebook = $7, whatsapp = $8 WHERE id = $9',
                [fullname, phone, profession, about, github, linkedin, facebook, whatsapp, id]
            );
            return result;
        } catch (error) {
            console.error('UpdateProfile error:', error);
            throw error;
        }
    },

    // Mettre à jour la photo
    updatePhoto: async (id, photo) => {
        try {
            const result = await db.query('UPDATE users SET photo = $1 WHERE id = $2', [photo, id]);
            return result;
        } catch (error) {
            console.error('UpdatePhoto error:', error);
            throw error;
        }
    },

    // Changer le mot de passe
    changePassword: async (id, newPassword) => {
        try {
            const result = await db.query('UPDATE users SET password = $1 WHERE id = $2', [newPassword, id]);
            return result;
        } catch (error) {
            console.error('ChangePassword error:', error);
            throw error;
        }
    },

    // Créer un utilisateur
    create: async (data) => {
        const { fullname, email, password, phone, profession, role } = data;
        try {
            const result = await db.query(
                'INSERT INTO users (fullname, email, password, phone, profession, role) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
                [fullname, email, password, phone, profession, role || 'user']
            );
            return result.rows[0].id;
        } catch (error) {
            console.error('Create error:', error);
            throw error;
        }
    },

    // Obtenir tous les utilisateurs
    findAll: async () => {
        try {
            const result = await db.query('SELECT id, fullname, email, phone, profession, role, created_at FROM users ORDER BY created_at DESC');
            return result.rows;
        } catch (error) {
            console.error('FindAll error:', error);
            throw error;
        }
    },

    // Supprimer un utilisateur
    delete: async (id) => {
        try {
            const result = await db.query('DELETE FROM users WHERE id = $1', [id]);
            return result.rowCount > 0;
        } catch (error) {
            console.error('Delete error:', error);
            throw error;
        }
    }
};

module.exports = User;