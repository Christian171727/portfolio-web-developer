const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const { auth, isAdmin } = require('../middleware/auth');

// Routes publiques
router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);

// Routes protégées (admin uniquement)
router.post('/', auth, isAdmin, serviceController.createService);
router.put('/:id', auth, isAdmin, serviceController.updateService);
router.delete('/:id', auth, isAdmin, serviceController.deleteService);

module.exports = router;