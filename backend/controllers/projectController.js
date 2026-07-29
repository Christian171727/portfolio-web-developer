const Project = require('../models/Project');
const fs = require('fs');
const path = require('path');

// Obtenir tous les projets
const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.findAll();
        res.json({
            success: true,
            projects
        });
    } catch (error) {
        console.error('Get all projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des projets'
        });
    }
};

// Obtenir les projets mis en avant
const getFeaturedProjects = async (req, res) => {
    try {
        const projects = await Project.findFeatured();
        res.json({
            success: true,
            projects
        });
    } catch (error) {
        console.error('Get featured projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des projets'
        });
    }
};

// Obtenir un projet par ID
const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await Project.findById(id);
        
        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Projet non trouvé'
            });
        }

        res.json({
            success: true,
            project
        });
    } catch (error) {
        console.error('Get project by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération du projet'
        });
    }
};

// Créer un projet avec image
const createProject = async (req, res) => {
    try {
        const { title, description, github_link, demo_link, technologies, category, status, featured } = req.body;
        let image = null;

        if (req.file) {
            image = `/uploads/projects/${req.file.filename}`;
        }

        const projectId = await Project.create({
            title,
            description,
            image,
            github_link,
            demo_link,
            technologies,
            category,
            status,
            featured: featured === 'true' || featured === true
        });

        const newProject = await Project.findById(projectId);

        res.status(201).json({
            success: true,
            message: 'Projet créé avec succès',
            project: newProject
        });
    } catch (error) {
        console.error('Create project error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la création du projet'
        });
    }
};

// Mettre à jour un projet avec image
const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, github_link, demo_link, technologies, category, status, featured } = req.body;

        const existingProject = await Project.findById(id);
        if (!existingProject) {
            return res.status(404).json({
                success: false,
                message: 'Projet non trouvé'
            });
        }

        let image = existingProject.image;
        if (req.file) {
            // Supprimer l'ancienne image si elle existe
            if (existingProject.image) {
                const oldImagePath = path.join(__dirname, '../uploads/projects', path.basename(existingProject.image));
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            image = `/uploads/projects/${req.file.filename}`;
        }

        await Project.update(id, {
            title,
            description,
            image,
            github_link,
            demo_link,
            technologies,
            category,
            status,
            featured: featured === 'true' || featured === true
        });

        const updatedProject = await Project.findById(id);

        res.json({
            success: true,
            message: 'Projet mis à jour avec succès',
            project: updatedProject
        });
    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour du projet'
        });
    }
};

// Supprimer un projet avec son image
const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        const existingProject = await Project.findById(id);
        if (!existingProject) {
            return res.status(404).json({
                success: false,
                message: 'Projet non trouvé'
            });
        }

        // Supprimer l'image si elle existe
        if (existingProject.image) {
            const imagePath = path.join(__dirname, '../uploads/projects', path.basename(existingProject.image));
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Project.delete(id);

        res.json({
            success: true,
            message: 'Projet supprimé avec succès'
        });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la suppression du projet'
        });
    }
};

module.exports = {
    getAllProjects,
    getFeaturedProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
};