const Service = require('../models/Service');

// Obtenir tous les services
const getAllServices = async (req, res) => {
    try {
        const services = await Service.findAll();
        res.json({
            success: true,
            services
        });
    } catch (error) {
        console.error('Get all services error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des services'
        });
    }
};

// Obtenir un service par ID
const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findById(id);
        
        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service non trouvé'
            });
        }

        res.json({
            success: true,
            service
        });
    } catch (error) {
        console.error('Get service by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération du service'
        });
    }
};

// Créer un service
const createService = async (req, res) => {
    try {
        const { title, description, icon } = req.body;

        const serviceId = await Service.create({
            title,
            description,
            icon
        });

        const newService = await Service.findById(serviceId);

        res.status(201).json({
            success: true,
            message: 'Service créé avec succès',
            service: newService
        });
    } catch (error) {
        console.error('Create service error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la création du service'
        });
    }
};

// Mettre à jour un service
const updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, icon } = req.body;

        const existingService = await Service.findById(id);
        if (!existingService) {
            return res.status(404).json({
                success: false,
                message: 'Service non trouvé'
            });
        }

        await Service.update(id, {
            title,
            description,
            icon
        });

        const updatedService = await Service.findById(id);

        res.json({
            success: true,
            message: 'Service mis à jour avec succès',
            service: updatedService
        });
    } catch (error) {
        console.error('Update service error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour du service'
        });
    }
};

// Supprimer un service
const deleteService = async (req, res) => {
    try {
        const { id } = req.params;

        const existingService = await Service.findById(id);
        if (!existingService) {
            return res.status(404).json({
                success: false,
                message: 'Service non trouvé'
            });
        }

        await Service.delete(id);

        res.json({
            success: true,
            message: 'Service supprimé avec succès'
        });
    } catch (error) {
        console.error('Delete service error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la suppression du service'
        });
    }
};

module.exports = {
    getAllServices,
    getServiceById,
    createService,
    updateService,
    deleteService
};