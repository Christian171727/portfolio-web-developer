const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '1717',
    database: process.env.DB_NAME || 'portfolio_db',
    port: process.env.DB_PORT || 5432,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000
});

// Tester la connexion
(async () => {
    try {
        const client = await pool.connect();
        console.log('✅ Connexion à PostgreSQL réussie');
        client.release();
    } catch (error) {
        console.error('❌ Erreur de connexion PostgreSQL:', error.message);
    }
})();

module.exports = pool;