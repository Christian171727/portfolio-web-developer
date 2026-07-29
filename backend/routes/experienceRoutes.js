const express = require('express');
const router = express.Router();
const experienceController = require('../controllers/experienceController');
const { auth, isAdmin } = require('../middleware/auth');

// Routes publiques
router.get('/', experienceController.getAllExperiences);
router.get('/current', experienceController.getCurrentExperiences);
router.get('/:id', experienceController.getExperienceById);

// Routes protégées (admin uniquement)
router.post('/', auth, isAdmin, experienceController.createExperience);
router.put('/:id', auth, isAdmin, experienceController.updateExperience);
router.delete('/:id', auth, isAdmin, experienceController.deleteExperience);

module.exports = router;