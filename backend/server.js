const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// ============================================
// CORS CONFIGURATION
// ============================================
app.use(cors({
    origin: [
        "https://portfolio-web-developer-orcin.vercel.app",
        "http://localhost:5173"
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// ============================================
// MIDDLEWARES
// ============================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================
// STATIC FILES (uploads)
// ============================================
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// ============================================
// ROUTE HEALTH
// ============================================
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API Portfolio is running',
        timestamp: new Date().toISOString()
    });
});


// ============================================
// ROUTES
// ============================================
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const messageRoutes = require('./routes/messageRoutes');
const statsRoutes = require('./routes/statsRoutes');
const experienceRoutes = require('./routes/experienceRoutes');


app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/experiences', experienceRoutes);


// ============================================
// 404
// ============================================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route non trouvée: ' + req.method + ' ' + req.originalUrl
    });
});


// ============================================
// ERRORS
// ============================================
app.use((err, req, res, next) => {
    console.error('❌ Erreur serveur:', err.stack);

    res.status(500).json({
        success: false,
        message: err.message || 'Erreur interne du serveur'
    });
});


// ============================================
// START SERVER
// ============================================
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Serveur démarré sur le port ${PORT}`);
    console.log(`🔗 Health: /api/health`);
});


module.exports = app;