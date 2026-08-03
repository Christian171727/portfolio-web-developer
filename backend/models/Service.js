const db = require('../config/db');

const Service = {
    // Obtenir tous les services
    findAll: async () => {
        try {
            const result = await db.query('SELECT * FROM services ORDER BY created_at DESC');
            return result.rows;
        } catch (error) {
            console.error('FindAll error:', error);
            throw error;
        }
    },

    // Obtenir un service par ID
    findById: async (id) => {
        try {
            const result = await db.query('SELECT * FROM services WHERE id = $1', [id]);
            return result.rows[0];
        } catch (error) {
            console.error('FindById error:', error);
            throw error;
        }
    },

    // Créer un service
    create: async (data) => {
        const { title, description, icon } = data;
        try {
            const result = await db.query(
                'INSERT INTO services (title, description, icon) VALUES ($1, $2, $3) RETURNING id',
                [title, description, icon || null]
            );
            return result.rows[0].id;
        } catch (error) {
            console.error('Create error:', error);
            throw error;
        }
    },

    // Mettre à jour un service
    update: async (id, data) => {
        const { title, description, icon } = data;
        try {
            const result = await db.query(
                'UPDATE services SET title = $1, description = $2, icon = $3 WHERE id = $4',
                [title, description, icon, id]
            );
            return result;
        } catch (error) {
            console.error('Update error:', error);
            throw error;
        }
    },

    // Supprimer un service
    delete: async (id) => {
        try {
            const result = await db.query('DELETE FROM services WHERE id = $1', [id]);
            return result.rowCount > 0;
        } catch (error) {
            console.error('Delete error:', error);
            throw error;
        }
    },

    // Compter les services
    count: async () => {
        try {
            const result = await db.query('SELECT COUNT(*) as total FROM services');
            return parseInt(result.rows[0].total);
        } catch (error) {
            console.error('Count error:', error);
            throw error;
        }
    }
};

module.exports = Service;