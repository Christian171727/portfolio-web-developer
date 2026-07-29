const db = require('../config/db');

const Experience = {
    // Obtenir toutes les expériences
    findAll: async () => {
        const [rows] = await db.query('SELECT * FROM experiences ORDER BY start_date DESC');
        return rows;
    },

    // Obtenir les expériences en cours
    findCurrent: async () => {
        const [rows] = await db.query('SELECT * FROM experiences WHERE current = TRUE ORDER BY start_date DESC');
        return rows;
    },

    // Obtenir une expérience par ID
    findById: async (id) => {
        const [rows] = await db.query('SELECT * FROM experiences WHERE id = ?', [id]);
        return rows[0];
    },

    // Créer une expérience
    create: async (data) => {
        const { company, position, start_date, end_date, description, current } = data;
        
        // Si current est true, mettre à jour les autres expériences
        if (current) {
            await db.query('UPDATE experiences SET current = FALSE');
        }
        
        const [result] = await db.query(
            `INSERT INTO experiences 
            (company, position, start_date, end_date, description, current) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [company, position, start_date, end_date || null, description || null, current || false]
        );
        return result.insertId;
    },

    // Mettre à jour une expérience
    update: async (id, data) => {
        const { company, position, start_date, end_date, description, current } = data;
        
        // Si current est true, mettre à jour les autres expériences
        if (current) {
            await db.query('UPDATE experiences SET current = FALSE WHERE id != ?', [id]);
        }
        
        const [result] = await db.query(
            `UPDATE experiences SET 
            company = ?, position = ?, start_date = ?, end_date = ?, 
            description = ?, current = ? 
            WHERE id = ?`,
            [company, position, start_date, end_date || null, description || null, current || false, id]
        );
        return result;
    },

    // Supprimer une expérience
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM experiences WHERE id = ?', [id]);
        return result.affectedRows > 0;
    },

    // Compter les expériences
    count: async () => {
        const [rows] = await db.query('SELECT COUNT(*) as total FROM experiences');
        return rows[0].total;
    }
};

module.exports = Experience;