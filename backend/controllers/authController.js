const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

// ============================================
// LOGIN ADMIN
// ============================================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log('📥 Tentative de login:', email);

        // Vérifier si l'utilisateur existe
        const user = await User.findByEmail(email);
        if (!user) {
            console.log('❌ Utilisateur non trouvé:', email);
            return res.status(401).json({
                success: false,
                message: 'Email ou mot de passe incorrect'
            });
        }

        // Vérifier le mot de passe
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            console.log('❌ Mot de passe incorrect pour:', email);
            return res.status(401).json({
                success: false,
                message: 'Email ou mot de passe incorrect'
            });
        }

        // Générer le token JWT
        const token = jwt.sign(
            { 
                id: user.id, 
                email: user.email, 
                role: user.role || 'admin'
            },
            process.env.JWT_SECRET || 'portfolio_super_secret_key_2024',
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        console.log('✅ Connexion réussie pour:', email);

        // Réponse sans le mot de passe
        const userData = {
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            phone: user.phone,
            profession: user.profession,
            photo: user.photo || '/images/default-avatar.png',
            about: user.about,
            role: user.role || 'admin',
            github: user.github,
            linkedin: user.linkedin,
            facebook: user.facebook,
            whatsapp: user.whatsapp
        };

        res.json({
            success: true,
            message: 'Connexion réussie',
            token,
            user: userData
        });

    } catch (error) {
        console.error('❌ Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la connexion'
        });
    }
};

// ============================================
// OBTENIR LE PROFIL
// ============================================
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }
        res.json({
            success: true,
            user
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération du profil'
        });
    }
};

// ============================================
// METTRE À JOUR LE PROFIL
// ============================================
const updateProfile = async (req, res) => {
    try {
        const { fullname, phone, profession, about, github, linkedin, facebook, whatsapp } = req.body;
        
        await User.updateProfile(req.user.id, {
            fullname, 
            phone, 
            profession, 
            about, 
            github, 
            linkedin, 
            facebook, 
            whatsapp
        });

        const updatedUser = await User.findById(req.user.id);
        
        res.json({
            success: true,
            message: 'Profil mis à jour avec succès',
            user: updatedUser
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour du profil'
        });
    }
};

// ============================================
// METTRE À JOUR LA PHOTO DE PROFIL
// ============================================
const updateProfilePhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Aucune image téléchargée'
            });
        }

        // Récupérer l'ancienne photo pour la supprimer
        const user = await User.findById(req.user.id);
        if (user && user.photo) {
            const oldPhotoPath = path.join(__dirname, '../uploads/profiles', path.basename(user.photo));
            if (fs.existsSync(oldPhotoPath)) {
                fs.unlinkSync(oldPhotoPath);
                console.log('🗑️ Ancienne photo supprimée:', oldPhotoPath);
            }
        }

        const photo = `/uploads/profiles/${req.file.filename}`;
        await User.updatePhoto(req.user.id, photo);

        const updatedUser = await User.findById(req.user.id);

        res.json({
            success: true,
            message: 'Photo de profil mise à jour avec succès',
            user: updatedUser
        });
    } catch (error) {
        console.error('Update profile photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la mise à jour de la photo'
        });
    }
};

// ============================================
// CHANGER LE MOT DE PASSE
// ============================================
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Validation
        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Veuillez fournir tous les champs'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Le nouveau mot de passe doit contenir au moins 6 caractères'
            });
        }

        const user = await User.findByEmail(req.user.email);
        const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
        
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Mot de passe actuel incorrect'
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await User.changePassword(req.user.id, hashedPassword);

        res.json({
            success: true,
            message: 'Mot de passe changé avec succès'
        });
    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors du changement de mot de passe'
        });
    }
};

// ============================================
// CRÉER LE PREMIER ADMIN
// ============================================
const createAdmin = async (req, res) => {
    try {
        const { fullname, email, password, phone, profession } = req.body;

        // Validation
        if (!fullname || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Veuillez remplir tous les champs obligatoires'
            });
        }

        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Cet email est déjà utilisé'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const userId = await User.create({
            fullname,
            email,
            password: hashedPassword,
            phone: phone || '',
            profession: profession || 'Full Stack Developer',
            role: 'admin'
        });

        console.log('✅ Admin créé avec succès:', email);

        res.json({
            success: true,
            message: 'Admin créé avec succès',
            userId
        });
    } catch (error) {
        console.error('Create admin error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la création de l\'admin'
        });
    }
};

// ============================================
// VÉRIFIER LE TOKEN
// ============================================
const verifyToken = async (req, res) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Token manquant'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'portfolio_super_secret_key_2024');
        
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }

        res.json({
            success: true,
            valid: true,
            user
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            valid: false,
            message: 'Token invalide ou expiré'
        });
    }
};

// ============================================
// EXPORT
// ============================================
module.exports = {
    login,
    getProfile,
    updateProfile,
    updateProfilePhoto,
    changePassword,
    createAdmin,
    verifyToken
};