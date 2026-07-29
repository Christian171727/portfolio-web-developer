const Experience = require('../models/Experience');

// Obtenir toutes les expériences
const getAllExperiences = async (req, res) => {
    try {
        const experiences = await Experience.findAll();
        res.json({
            success: true,
            experiences
        });
    } catch (error) {
        console.error('Get all experiences error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des expériences'
        });
    }
};

// Obtenir les expériences en cours
const getCurrentExperiences = async (req, res) => {
    try {
        const experiences = await Experience.findCurrent();
        res.json({
            success: true,
            experiences
        });
    } catch (error) {
        console.error('Get current experiences error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des expériences'
        });
    }
};

// Obtenir une expérience par ID
const getExperienceById = async (req, res) => {
    try {
        const { id } = req.params;
        const experience = await Experience.findById(id);
        
        if (!experience) {
            return res.status(404).json({
                success: false,
                message: 'Expérience non trouvée'
            });
        }

        res.json({
            success: true,
            experience
        });
    } catch (error) {
        console.error('Get experience by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération de l\'expérience'
        });
    }
};

// Créer une expérience
const createExperience = async (req, res) => {
    try {
        const { company, position, start_date, end_date, description, current } = req.body;

        const experienceId = await Experience.create({
            company,
            position,
            start_date,
            end_date,
            description,
            current: current === 'true' || current === true
        });

        const newExperience = await Experience.findById(experienceId);

        res.status(201).json({
            success: true,
            message: 'Expérience créée avec succès',
            experience: newExperience
        });
    } catch (error) {
        console.error('Create experience error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la création de l\'expérience'
        });
    }
};

// Mettre à jour une expérience
const updateExperience = async (req, res) => {
    try {
        const { id } = req.params;
        const { company, position, start_date, end_date, description, current } = req.body;

        const existingExperience = await Experience.findById(id);
        if (!existingExperience) {
            return res.status(404).json({
                success: false,
                message: 'Expérience non trouvée'
            });
        }

        await Experience.update(id, {
            company,
            position,
            start_date,
            end_date,
            description,
            current: current === 'true' || current === true
        });

        const updatedExperience = await Experience.findById(id);

        res.json({
            success: true,
            message: 'Expérience mise à jour avec succès',
            experience: updatedExperience
        });
    } catch (error) {
        console.error('Update experience error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour de l\'expérience'
        });
    }
};

// Supprimer une expérience
const deleteExperience = async (req, res) => {
    try {
        const { id } = req.params;

        const existingExperience = await Experience.findById(id);
        if (!existingExperience) {
            return res.status(404).json({
                success: false,
                message: 'Expérience non trouvée'
            });
        }

        await Experience.delete(id);

        res.json({
            success: true,
            message: 'Expérience supprimée avec succès'
        });
    } catch (error) {
        console.error('Delete experience error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la suppression de l\'expérience'
        });
    }
};

module.exports = {
    getAllExperiences,
    getCurrentExperiences,
    getExperienceById,
    createExperience,
    updateExperience,
    deleteExperience
};