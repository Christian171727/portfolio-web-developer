const Stats = require('../models/Stats');
const Project = require('../models/Project');
const Message = require('../models/Message');
const Service = require('../models/Service');

// Obtenir toutes les statistiques
const getStats = async (req, res) => {
    try {
        await Stats.init();
        const stats = await Stats.getStats();

        // Compter les projets et messages réels
        const totalProjects = await Project.count();
        const unreadMessages = await Message.countUnread();
        const totalServices = await Service.count();

        res.json({
            success: true,
            stats: {
                ...stats,
                total_projects: totalProjects || stats.total_projects,
                unread_messages: unreadMessages,
                total_services: totalServices
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des statistiques'
        });
    }
};

// Mettre à jour les statistiques
const updateStats = async (req, res) => {
    try {
        const { total_projects, happy_clients, years_experience, awards } = req.body;

        await Stats.update({
            total_projects: parseInt(total_projects) || 0,
            happy_clients: parseInt(happy_clients) || 0,
            years_experience: parseInt(years_experience) || 0,
            awards: parseInt(awards) || 0
        });

        const updatedStats = await Stats.getStats();

        res.json({
            success: true,
            message: 'Statistiques mises à jour avec succès',
            stats: updatedStats
        });
    } catch (error) {
        console.error('Update stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour des statistiques'
        });
    }
};

module.exports = {
    getStats,
    updateStats
};