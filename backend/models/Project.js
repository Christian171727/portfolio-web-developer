const db = require('../config/db');

const Project = {
    // Obtenir tous les projets
    findAll: async () => {
        try {
            const result = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
            return result.rows;
        } catch (error) {
            console.error('FindAll error:', error);
            throw error;
        }
    },

    // Obtenir les projets en vedette
    findFeatured: async () => {
        try {
            const result = await db.query('SELECT * FROM projects WHERE featured = TRUE ORDER BY created_at DESC');
            return result.rows;
        } catch (error) {
            console.error('FindFeatured error:', error);
            throw error;
        }
    },

    // Obtenir un projet par ID
    findById: async (id) => {
        try {
            const result = await db.query('SELECT * FROM projects WHERE id = $1', [id]);
            return result.rows[0];
        } catch (error) {
            console.error('FindById error:', error);
            throw error;
        }
    },

    // Créer un projet
    create: async (data) => {
        const { title, description, image, github_link, demo_link, technologies, category, status, featured } = data;
        try {
            const result = await db.query(
                'INSERT INTO projects (title, description, image, github_link, demo_link, technologies, category, status, featured) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id',
                [title, description, image || null, github_link || null, demo_link || null, technologies || null, category || null, status || 'Terminé', featured || false]
            );
            return result.rows[0].id;
        } catch (error) {
            console.error('Create error:', error);
            throw error;
        }
    },

    // Mettre à jour un projet
    update: async (id, data) => {
        const { title, description, image, github_link, demo_link, technologies, category, status, featured } = data;
        try {
            const result = await db.query(
                'UPDATE projects SET title = $1, description = $2, image = $3, github_link = $4, demo_link = $5, technologies = $6, category = $7, status = $8, featured = $9 WHERE id = $10',
                [title, description, image, github_link, demo_link, technologies, category, status, featured, id]
            );
            return result;
        } catch (error) {
            console.error('Update error:', error);
            throw error;
        }
    },

    // Supprimer un projet
    delete: async (id) => {
        try {
            const result = await db.query('DELETE FROM projects WHERE id = $1', [id]);
            return result.rowCount > 0;
        } catch (error) {
            console.error('Delete error:', error);
            throw error;
        }
    },

    // Compter les projets
    count: async () => {
        try {
            const result = await db.query('SELECT COUNT(*) as total FROM projects');
            return parseInt(result.rows[0].total);
        } catch (error) {
            console.error('Count error:', error);
            throw error;
        }
    },

    // Obtenir les projets par catégorie
    findByCategory: async (category) => {
        try {
            const result = await db.query(
                'SELECT * FROM projects WHERE category = $1 ORDER BY created_at DESC',
                [category]
            );
            return result.rows;
        } catch (error) {
            console.error('FindByCategory error:', error);
            throw error;
        }
    }
};

module.exports = Project;