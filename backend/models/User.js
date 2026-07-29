const db = require('../config/db');

const User = {
    // Trouver un utilisateur par email
    findByEmail: async (email) => {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    },

    // Trouver un utilisateur par ID
    findById: async (id) => {
        const [rows] = await db.query('SELECT id, fullname, email, phone, profession, photo, about, github, linkedin, facebook, whatsapp, role FROM users WHERE id = ?', [id]);
        return rows[0];
    },

    // Mettre à jour le profil utilisateur
    updateProfile: async (id, data) => {
        const { fullname, phone, profession, about, github, linkedin, facebook, whatsapp } = data;
        const [result] = await db.query(
            'UPDATE users SET fullname = ?, phone = ?, profession = ?, about = ?, github = ?, linkedin = ?, facebook = ?, whatsapp = ? WHERE id = ?',
            [fullname, phone, profession, about, github, linkedin, facebook, whatsapp, id]
        );
        return result;
    },

    // Mettre à jour la photo
    updatePhoto: async (id, photo) => {
        const [result] = await db.query('UPDATE users SET photo = ? WHERE id = ?', [photo, id]);
        return result;
    },

    // Changer le mot de passe
    changePassword: async (id, newPassword) => {
        const [result] = await db.query('UPDATE users SET password = ? WHERE id = ?', [newPassword, id]);
        return result;
    },

    // Créer un nouvel utilisateur (admin)
    create: async (data) => {
        const { fullname, email, password, phone, profession, role } = data;
        const [result] = await db.query(
            'INSERT INTO users (fullname, email, password, phone, profession, role) VALUES (?, ?, ?, ?, ?, ?)',
            [fullname, email, password, phone, profession, role || 'user']
        );
        return result.insertId;
    },

    // Obtenir tous les utilisateurs
    findAll: async () => {
        const [rows] = await db.query('SELECT id, fullname, email, phone, profession, role, created_at FROM users ORDER BY created_at DESC');
        return rows;
    },

    // Supprimer un utilisateur
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

module.exports = User;