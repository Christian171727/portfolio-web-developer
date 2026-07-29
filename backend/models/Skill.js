const db = require('../config/db');

const Skill = {
    // Obtenir toutes les compétences
    findAll: async () => {
        const [rows] = await db.query('SELECT * FROM skills ORDER BY percentage DESC');
        return rows;
    },

    // Obtenir par catégorie
    findByCategory: async (category) => {
        const [rows] = await db.query('SELECT * FROM skills WHERE category = ? ORDER BY percentage DESC', [category]);
        return rows;
    },

    // Obtenir une compétence par ID
    findById: async (id) => {
        const [rows] = await db.query('SELECT * FROM skills WHERE id = ?', [id]);
        return rows[0];
    },

    // Créer une compétence
    create: async (data) => {
        const { skill_name, percentage, icon, category } = data;
        const [result] = await db.query(
            'INSERT INTO skills (skill_name, percentage, icon, category) VALUES (?, ?, ?, ?)',
            [skill_name, percentage, icon || null, category || 'frontend']
        );
        return result.insertId;
    },

    // Mettre à jour une compétence
    update: async (id, data) => {
        const { skill_name, percentage, icon, category } = data;
        const [result] = await db.query(
            'UPDATE skills SET skill_name = ?, percentage = ?, icon = ?, category = ? WHERE id = ?',
            [skill_name, percentage, icon, category, id]
        );
        return result;
    },

    // Supprimer une compétence
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM skills WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

module.exports = Skill;