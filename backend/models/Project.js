const db = require('../config/db');

const Project = {
    // Obtenir tous les projets
    findAll: async () => {
        const [rows] = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
        return rows;
    },

    // Obtenir les projets mis en avant
    findFeatured: async () => {
        const [rows] = await db.query('SELECT * FROM projects WHERE featured = TRUE ORDER BY created_at DESC');
        return rows;
    },

    // Obtenir un projet par ID
    findById: async (id) => {
        const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [id]);
        return rows[0];
    },

    // Créer un projet
    create: async (data) => {
        const { title, description, image, github_link, demo_link, technologies, category, status, featured } = data;
        const [result] = await db.query(
            'INSERT INTO projects (title, description, image, github_link, demo_link, technologies, category, status, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [title, description, image || null, github_link || null, demo_link || null, technologies || null, category || null, status || 'Terminé', featured || false]
        );
        return result.insertId;
    },

    // Mettre à jour un projet
    update: async (id, data) => {
        const { title, description, image, github_link, demo_link, technologies, category, status, featured } = data;
        const [result] = await db.query(
            'UPDATE projects SET title = ?, description = ?, image = ?, github_link = ?, demo_link = ?, technologies = ?, category = ?, status = ?, featured = ? WHERE id = ?',
            [title, description, image, github_link, demo_link, technologies, category, status, featured, id]
        );
        return result;
    },

    // Supprimer un projet
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM projects WHERE id = ?', [id]);
        return result.affectedRows > 0;
    },

    // Compter les projets
    count: async () => {
        const [rows] = await db.query('SELECT COUNT(*) as total FROM projects');
        return rows[0].total;
    },

    // Obtenir les projets par catégorie
    findByCategory: async (category) => {
        const [rows] = await db.query('SELECT * FROM projects WHERE category = ? ORDER BY created_at DESC', [category]);
        return rows;
    }
};

module.exports = Project;