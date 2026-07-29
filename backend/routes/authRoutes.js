const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Route publique pour la création du premier admin
router.post('/create-admin', authController.createAdmin);

// Route de connexion (publique)
router.post('/login', authController.login);

// Routes protégées
router.get('/profile', auth, authController.getProfile);
router.put('/profile', auth, authController.updateProfile);
router.put('/change-password', auth, authController.changePassword);

// Route pour uploader la photo de profil
router.put('/profile-photo', 
    auth, 
    upload.uploadSingleProfile, 
    upload.handleUploadError,
    authController.updateProfilePhoto
);

module.exports = router;