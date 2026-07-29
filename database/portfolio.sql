-- ============================================
-- BASE DE DONNEES COMPLETE POUR PORTFOLIO
-- ============================================

-- 1. Création de la base de données
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- ============================================
-- TABLE: users
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(30),
    profession VARCHAR(150),
    photo VARCHAR(255),
    about TEXT,
    address VARCHAR(255),
    github VARCHAR(255),
    linkedin VARCHAR(255),
    facebook VARCHAR(255),
    whatsapp VARCHAR(50),
    website VARCHAR(255),
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: skills
-- ============================================
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    skill_name VARCHAR(100) NOT NULL,
    percentage INT NOT NULL CHECK (percentage BETWEEN 0 AND 100),
    icon VARCHAR(255),
    category VARCHAR(50) DEFAULT 'frontend',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: services
-- ============================================
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    icon VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: projects
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    github_link VARCHAR(255),
    demo_link VARCHAR(255),
    technologies VARCHAR(255),
    category VARCHAR(100),
    status ENUM('En cours', 'Terminé', 'En attente') DEFAULT 'Terminé',
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: project_images
-- ============================================
CREATE TABLE IF NOT EXISTS project_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT,
    image VARCHAR(255),
    FOREIGN KEY(project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- ============================================
-- TABLE: experiences
-- ============================================
CREATE TABLE IF NOT EXISTS experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company VARCHAR(150) NOT NULL,
    position VARCHAR(150) NOT NULL,
    start_date DATE,
    end_date DATE,
    description TEXT,
    current BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: education
-- ============================================
CREATE TABLE IF NOT EXISTS education (
    id INT AUTO_INCREMENT PRIMARY KEY,
    school VARCHAR(200) NOT NULL,
    diploma VARCHAR(150) NOT NULL,
    field VARCHAR(150),
    start_year YEAR,
    end_year YEAR,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: testimonials
-- ============================================
CREATE TABLE IF NOT EXISTS testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(150) NOT NULL,
    profession VARCHAR(150),
    photo VARCHAR(255),
    message TEXT NOT NULL,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: messages
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: social_links
-- ============================================
CREATE TABLE IF NOT EXISTS social_links (
    id INT AUTO_INCREMENT PRIMARY KEY,
    platform VARCHAR(50) UNIQUE NOT NULL,
    url VARCHAR(255),
    icon VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: categories
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: contact_info
-- ============================================
CREATE TABLE IF NOT EXISTS contact_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    phone VARCHAR(30),
    email VARCHAR(150),
    address VARCHAR(255),
    map_link TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: statistics
-- ============================================
CREATE TABLE IF NOT EXISTS statistics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_projects INT DEFAULT 0,
    happy_clients INT DEFAULT 0,
    years_experience INT DEFAULT 0,
    awards INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: site_settings
-- ============================================
CREATE TABLE IF NOT EXISTS site_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    site_title VARCHAR(255) DEFAULT 'Portfolio',
    site_description TEXT,
    site_logo VARCHAR(255),
    favicon VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- INSERTION DES DONNEES INITIALES
-- ============================================

-- 1. Admin (avec hash bcrypt pour "ragman123")
INSERT INTO users (fullname, email, password, phone, profession, about, role) VALUES
('Ragman', 'ragman@gmail.com', '$2a$10$c7lreTbOmR1aQZ5GDgja6..6QP6yNomiploarbKr8F84EklZGqiD.', '+261 38 29 55 212', 'Full Stack Web Developer', 'Développeur Full Stack passionné par les technologies web modernes.', 'admin');

-- 2. Social Links
INSERT INTO social_links (platform, url, icon) VALUES
('facebook', 'https://facebook.com/', 'fab fa-facebook'),
('github', 'https://github.com/', 'fab fa-github'),
('linkedin', 'https://linkedin.com/', 'fab fa-linkedin'),
('instagram', 'https://instagram.com/', 'fab fa-instagram'),
('youtube', 'https://youtube.com/', 'fab fa-youtube'),
('whatsapp', 'https://wa.me/261382955212', 'fab fa-whatsapp');

-- 3. Skills
INSERT INTO skills (skill_name, percentage, icon, category) VALUES
('React', 95, 'fab fa-react', 'frontend'),
('JavaScript', 90, 'fab fa-js', 'frontend'),
('HTML5', 100, 'fab fa-html5', 'frontend'),
('CSS3', 95, 'fab fa-css3-alt', 'frontend'),
('Bootstrap', 90, 'fab fa-bootstrap', 'frontend'),
('Tailwind', 85, 'fab fa-tailwind', 'frontend'),
('Node.js', 90, 'fab fa-node', 'backend'),
('Express', 85, 'fas fa-server', 'backend'),
('PHP', 80, 'fab fa-php', 'backend'),
('Java', 75, 'fab fa-java', 'backend'),
('Python', 70, 'fab fa-python', 'backend'),
('MySQL', 95, 'fas fa-database', 'database'),
('Git', 90, 'fab fa-git-alt', 'tools'),
('GitHub', 95, 'fab fa-github', 'tools'),
('Linux', 80, 'fab fa-linux', 'tools');

-- 4. Services
INSERT INTO services (title, description, icon) VALUES
('Développement Web', 'Création de sites web modernes, responsives et optimisés pour le référencement.', 'fas fa-globe'),
('Applications Web', 'Développement d''applications web dynamiques avec React et Node.js.', 'fas fa-code'),
('E-Commerce', 'Création de boutiques en ligne sécurisées avec gestion de paiement.', 'fas fa-shopping-cart'),
('Dashboard Admin', 'Conception de tableaux de bord administratifs avec statistiques en temps réel.', 'fas fa-chart-line'),
('API REST', 'Développement d''API RESTful sécurisées pour vos applications.', 'fas fa-plug'),
('Maintenance', 'Maintenance et amélioration de sites web existants.', 'fas fa-tools');

-- 5. Categories
INSERT INTO categories (category_name) VALUES
('Portfolio'),
('E-commerce'),
('Gestion'),
('Application Web'),
('Entreprise'),
('Personnel');

-- 6. Projects
INSERT INTO projects (title, description, image, github_link, demo_link, technologies, category, status, featured) VALUES
('Portfolio Web Developer', 'Portfolio professionnel développé avec React, Node.js et MySQL intégrant un tableau de bord administrateur complet.', 'portfolio.png', 'https://github.com/', 'https://demo.com/', 'React, Express, MySQL, Bootstrap', 'Portfolio', 'Terminé', TRUE),
('Gestion des Employés', 'Application web de gestion des employés avec authentification JWT, tableau de bord, statistiques et opérations CRUD complètes.', 'employee.png', 'https://github.com/', 'https://demo.com/', 'React, Node.js, Express, MySQL', 'Gestion', 'Terminé', TRUE),
('Royal Boutique', 'Plateforme e-commerce moderne pour la vente de vêtements, chaussures, sacs et accessoires avec système de panier.', 'royalboutique.png', 'https://github.com/', 'https://demo.com/', 'React, Express, MySQL, Stripe', 'E-commerce', 'Terminé', TRUE),
('Gestion de Vente de Voitures', 'Système complet de gestion des ventes de voitures avec facturation, gestion des clients, véhicules et achats.', 'car.png', 'https://github.com/', 'https://demo.com/', 'Java, Swing, MySQL', 'Gestion', 'Terminé', FALSE),
('Gestion de Shooting', 'Application web pour la gestion des clients, des séances photo et des événements avec calendrier intégré.', 'shooting.png', 'https://github.com/', 'https://demo.com/', 'React, Node.js, Express, MySQL', 'Application Web', 'Terminé', FALSE),
('Gestion Universitaire', 'Application de gestion académique pour l\'administration des étudiants, enseignants, cours et notes.', 'university.png', 'https://github.com/', 'https://demo.com/', 'PHP, MySQL, Bootstrap', 'Gestion', 'En cours', FALSE);

-- 7. Experiences
INSERT INTO experiences (company, position, start_date, end_date, description, current) VALUES
('FreeLance', 'Full Stack Developer', '2020-01-01', NULL, 'Développement de sites web et applications pour divers clients. Spécialisation en React, Node.js et MySQL.', TRUE),
('Agence Web', 'Développeur Web', '2019-01-01', '2020-12-31', 'Création de sites web pour PME et startups. Utilisation de PHP, JavaScript et MySQL.', FALSE);

-- 8. Education
INSERT INTO education (school, diploma, field, start_year, end_year, description) VALUES
('Université d\'Antananarivo', 'Master', 'Informatique', 2019, 2023, 'Spécialisation en Génie Logiciel et Base de Données'),
('Lycée Technique', 'Baccalauréat', 'Série Scientifique', 2017, 2019, 'Option Mathématiques et Sciences Physiques');

-- 9. Testimonials
INSERT INTO testimonials (client_name, profession, message, rating) VALUES
('Client 1', 'CEO', 'Travail exceptionnel ! Je recommande vivement.', 5),
('Client 2', 'Manager', 'Professionnalisme et qualité au rendez-vous.', 4);

-- 10. Contact Info
INSERT INTO contact_info (phone, email, address, map_link) VALUES
('+261 38 29 55 212', 'contact@portfolio.com', 'Antananarivo, Madagascar', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509439!2d144.9537353153167!3d-37.81627997975159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzA1LjAiUyAxNDTCsDU3JzIzLjAiRQ!5e0!3m2!1sen!2s!4v1234567890');

-- 11. Statistics
INSERT INTO statistics (total_projects, happy_clients, years_experience, awards) VALUES
(20, 10, 5, 3);

-- 12. Site Settings
INSERT INTO site_settings (site_title, site_description, site_logo) VALUES
('Ragman - Portfolio', 'Portfolio de Ragman - Full Stack Web Developer', 'logo.png');

-- ============================================
-- FIN DU SCRIPT
-- ============================================