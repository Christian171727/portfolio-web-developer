const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillController');
const { auth, isAdmin } = require('../middleware/auth');

// Routes publiques
router.get('/', skillController.getAllSkills);
router.get('/category/:category', skillController.getSkillsByCategory);
router.get('/:id', skillController.getSkillById);

// Routes protégées (admin uniquement)
router.post('/', auth, isAdmin, skillController.createSkill);
router.put('/:id', auth, isAdmin, skillController.updateSkill);
router.delete('/:id', auth, isAdmin, skillController.deleteSkill);

module.exports = router;