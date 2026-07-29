const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { auth, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Routes publiques
router.get('/', projectController.getAllProjects);
router.get('/featured', projectController.getFeaturedProjects);
router.get('/:id', projectController.getProjectById);

// Routes protégées (admin uniquement)
router.post('/', auth, isAdmin, upload.uploadSingleProject, projectController.createProject);
router.put('/:id', auth, isAdmin, upload.uploadSingleProject, projectController.updateProject);
router.delete('/:id', auth, isAdmin, projectController.deleteProject);

module.exports = router;