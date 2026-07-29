const db = require('../config/db');

const Stats = {
    // Obtenir les statistiques
    getStats: async () => {
        const [rows] = await db.query('SELECT * FROM statistics LIMIT 1');
        return rows[0];
    },

    // Mettre à jour les statistiques
    update: async (data) => {
        const { total_projects, happy_clients, years_experience, awards } = data;
        const [result] = await db.query(
            'UPDATE statistics SET total_projects = ?, happy_clients = ?, years_experience = ?, awards = ? WHERE id = 1',
            [total_projects, happy_clients, years_experience, awards]
        );
        return result;
    },

    // Initialiser les statistiques
    init: async () => {
        const [rows] = await db.query('SELECT COUNT(*) as count FROM statistics');
        if (rows[0].count === 0) {
            await db.query(
                'INSERT INTO statistics (total_projects, happy_clients, years_experience, awards) VALUES (0, 0, 0, 0)'
            );
        }
        return true;
    }
};

module.exports = Stats;