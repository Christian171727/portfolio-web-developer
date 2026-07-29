const db = require('../config/db');

const Service = {
    // Obtenir tous les services
    findAll: async () => {
        const [rows] = await db.query('SELECT * FROM services ORDER BY created_at DESC');
        return rows;
    },

    // Obtenir un service par ID
    findById: async (id) => {
        const [rows] = await db.query('SELECT * FROM services WHERE id = ?', [id]);
        return rows[0];
    },

    // Créer un service
    create: async (data) => {
        const { title, description, icon } = data;
        const [result] = await db.query(
            'INSERT INTO services (title, description, icon) VALUES (?, ?, ?)',
            [title, description, icon || null]
        );
        return result.insertId;
    },

    // Mettre à jour un service
    update: async (id, data) => {
        const { title, description, icon } = data;
        const [result] = await db.query(
            'UPDATE services SET title = ?, description = ?, icon = ? WHERE id = ?',
            [title, description, icon, id]
        );
        return result;
    },

    // Supprimer un service
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM services WHERE id = ?', [id]);
        return result.affectedRows > 0;
    },

    // Compter les services
    count: async () => {
        const [rows] = await db.query('SELECT COUNT(*) as total FROM services');
        return rows[0].total;
    }
};

module.exports = Service;