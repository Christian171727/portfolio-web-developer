const Skill = require('../models/Skill');

// Obtenir toutes les compétences
const getAllSkills = async (req, res) => {
    try {
        const skills = await Skill.findAll();
        res.json({
            success: true,
            skills
        });
    } catch (error) {
        console.error('Get all skills error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des compétences'
        });
    }
};

// Obtenir les compétences par catégorie
const getSkillsByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const skills = await Skill.findByCategory(category);
        res.json({
            success: true,
            skills
        });
    } catch (error) {
        console.error('Get skills by category error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des compétences'
        });
    }
};

// Obtenir une compétence par ID
const getSkillById = async (req, res) => {
    try {
        const { id } = req.params;
        const skill = await Skill.findById(id);
        
        if (!skill) {
            return res.status(404).json({
                success: false,
                message: 'Compétence non trouvée'
            });
        }

        res.json({
            success: true,
            skill
        });
    } catch (error) {
        console.error('Get skill by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération de la compétence'
        });
    }
};

// Créer une compétence
const createSkill = async (req, res) => {
    try {
        const { skill_name, percentage, icon, category } = req.body;

        const skillId = await Skill.create({
            skill_name,
            percentage: parseInt(percentage),
            icon,
            category
        });

        const newSkill = await Skill.findById(skillId);

        res.status(201).json({
            success: true,
            message: 'Compétence créée avec succès',
            skill: newSkill
        });
    } catch (error) {
        console.error('Create skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la création de la compétence'
        });
    }
};

// Mettre à jour une compétence
const updateSkill = async (req, res) => {
    try {
        const { id } = req.params;
        const { skill_name, percentage, icon, category } = req.body;

        const existingSkill = await Skill.findById(id);
        if (!existingSkill) {
            return res.status(404).json({
                success: false,
                message: 'Compétence non trouvée'
            });
        }

        await Skill.update(id, {
            skill_name,
            percentage: parseInt(percentage),
            icon,
            category
        });

        const updatedSkill = await Skill.findById(id);

        res.json({
            success: true,
            message: 'Compétence mise à jour avec succès',
            skill: updatedSkill
        });
    } catch (error) {
        console.error('Update skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour de la compétence'
        });
    }
};

// Supprimer une compétence
const deleteSkill = async (req, res) => {
    try {
        const { id } = req.params;

        const existingSkill = await Skill.findById(id);
        if (!existingSkill) {
            return res.status(404).json({
                success: false,
                message: 'Compétence non trouvée'
            });
        }

        await Skill.delete(id);

        res.json({
            success: true,
            message: 'Compétence supprimée avec succès'
        });
    } catch (error) {
        console.error('Delete skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la suppression de la compétence'
        });
    }
};

module.exports = {
    getAllSkills,
    getSkillsByCategory,
    getSkillById,
    createSkill,
    updateSkill,
    deleteSkill
};