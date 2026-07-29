const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { auth, isAdmin } = require('../middleware/auth');

// Routes publiques
router.get('/', statsController.getStats);

// Routes protégées (admin uniquement)
router.put('/', auth, isAdmin, statsController.updateStats);

module.exports = router;