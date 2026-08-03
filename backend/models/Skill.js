const db = require('../config/db');

const Skill = {
    // Obtenir toutes les compétences
    findAll: async () => {
        try {
            const result = await db.query('SELECT * FROM skills ORDER BY percentage DESC');
            return result.rows;
        } catch (error) {
            console.error('FindAll error:', error);
            throw error;
        }
    },

    // Obtenir par catégorie
    findByCategory: async (category) => {
        try {
            const result = await db.query(
                'SELECT * FROM skills WHERE category = $1 ORDER BY percentage DESC',
                [category]
            );
            return result.rows;
        } catch (error) {
            console.error('FindByCategory error:', error);
            throw error;
        }
    },

    // Obtenir une compétence par ID
    findById: async (id) => {
        try {
            const result = await db.query('SELECT * FROM skills WHERE id = $1', [id]);
            return result.rows[0];
        } catch (error) {
            console.error('FindById error:', error);
            throw error;
        }
    },

    // Créer une compétence
    create: async (data) => {
        const { skill_name, percentage, icon, category } = data;
        try {
            const result = await db.query(
                'INSERT INTO skills (skill_name, percentage, icon, category) VALUES ($1, $2, $3, $4) RETURNING id',
                [skill_name, percentage, icon || null, category || 'frontend']
            );
            return result.rows[0].id;
        } catch (error) {
            console.error('Create error:', error);
            throw error;
        }
    },

    // Mettre à jour une compétence
    update: async (id, data) => {
        const { skill_name, percentage, icon, category } = data;
        try {
            const result = await db.query(
                'UPDATE skills SET skill_name = $1, percentage = $2, icon = $3, category = $4 WHERE id = $5',
                [skill_name, percentage, icon, category, id]
            );
            return result;
        } catch (error) {
            console.error('Update error:', error);
            throw error;
        }
    },

    // Supprimer une compétence
    delete: async (id) => {
        try {
            const result = await db.query('DELETE FROM skills WHERE id = $1', [id]);
            return result.rowCount > 0;
        } catch (error) {
            console.error('Delete error:', error);
            throw error;
        }
    }
};

module.exports = Skill;