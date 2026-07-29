import React, { useState, useEffect } from 'react';
import { skillService } from '../services/api';
import './Skills.css';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  // Skills par défaut si l'API ne répond pas
  const defaultSkills = {
    frontend: [
      { id: 1, skill_name: 'HTML5', percentage: 95, icon: 'fab fa-html5' },
      { id: 2, skill_name: 'CSS3', percentage: 90, icon: 'fab fa-css3-alt' },
      { id: 3, skill_name: 'JavaScript (ES6)', percentage: 90, icon: 'fab fa-js' },
      { id: 4, skill_name: 'React.js', percentage: 92, icon: 'fab fa-react' },
      { id: 5, skill_name: 'Bootstrap', percentage: 88, icon: 'fab fa-bootstrap' },
      { id: 6, skill_name: 'Tailwind CSS', percentage: 85, icon: 'fab fa-tailwind' },
    ],
    backend: [
      { id: 7, skill_name: 'Node.js', percentage: 88, icon: 'fab fa-node' },
      { id: 8, skill_name: 'Express.js', percentage: 85, icon: 'fas fa-server' },
      { id: 9, skill_name: 'PHP', percentage: 80, icon: 'fab fa-php' },
      { id: 10, skill_name: 'Java', percentage: 75, icon: 'fab fa-java' },
      { id: 11, skill_name: 'Python', percentage: 70, icon: 'fab fa-python' },
    ],
    database: [
      { id: 12, skill_name: 'MySQL', percentage: 92, icon: 'fas fa-database' },
      { id: 13, skill_name: 'PostgreSQL', percentage: 75, icon: 'fas fa-database' },
      { id: 14, skill_name: 'SQLite', percentage: 70, icon: 'fas fa-database' },
    ],
    tools: [
      { id: 15, skill_name: 'Git', percentage: 88, icon: 'fab fa-git-alt' },
      { id: 16, skill_name: 'GitHub', percentage: 90, icon: 'fab fa-github' },
      { id: 17, skill_name: 'VS Code', percentage: 95, icon: 'fas fa-code' },
      { id: 18, skill_name: 'Postman', percentage: 80, icon: 'fas fa-tools' },
      { id: 19, skill_name: 'XAMPP', percentage: 85, icon: 'fas fa-server' },
      { id: 20, skill_name: 'Canva', percentage: 75, icon: 'fas fa-paint-brush' },
      { id: 21, skill_name: 'Figma', percentage: 70, icon: 'fab fa-figma' },
    ],
    autres: [
      { id: 22, skill_name: 'REST API', percentage: 90, icon: 'fas fa-plug' },
      { id: 23, skill_name: 'JWT Auth', percentage: 85, icon: 'fas fa-shield-alt' },
      { id: 24, skill_name: 'Responsive Design', percentage: 95, icon: 'fas fa-mobile-alt' },
      { id: 25, skill_name: 'MVC Architecture', percentage: 85, icon: 'fas fa-sitemap' },
      { id: 26, skill_name: 'Déploiement Web', percentage: 75, icon: 'fas fa-cloud-upload-alt' },
      { id: 27, skill_name: 'Cloud Database', percentage: 70, icon: 'fas fa-cloud' },
    ]
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await skillService.getAll();
      if (response.data.success && response.data.skills.length > 0) {
        // Grouper les compétences par catégorie
        const grouped = response.data.skills.reduce((acc, skill) => {
          const category = skill.category || 'frontend';
          if (!acc[category]) acc[category] = [];
          acc[category].push(skill);
          return acc;
        }, {});
        setSkills(grouped);
      } else {
        setSkills(defaultSkills);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching skills, using defaults:', error);
      setSkills(defaultSkills);
      setLoading(false);
    }
  };

  const categoryLabels = {
    frontend: 'Front-End',
    backend: 'Back-End',
    database: 'Base de Données',
    tools: 'Outils',
    autres: 'Autres'
  };

  const categoryIcons = {
    frontend: 'fas fa-laptop-code',
    backend: 'fas fa-server',
    database: 'fas fa-database',
    tools: 'fas fa-tools',
    autres: 'fas fa-cogs'
  };

  if (loading) {
    return (
      <section className="skills-component section-animate" id="skills">
        <div className="container text-center py-5">
          <div className="loader mx-auto"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="skills-component section-animate" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-center">Compétences</h2>
          <p className="section-subtitle text-center">
            Technologies et outils que j'utilise au quotidien
          </p>
        </div>

        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skill-category">
            <h3 className="skill-category-title">
              <i className={categoryIcons[category] || 'fas fa-tag'}></i> 
              {categoryLabels[category] || category}
            </h3>
            <div className="row">
              {items.map((skill) => (
                <div key={skill.id} className="col-lg-4 col-md-6">
                  <div className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">
                        {skill.icon && <i className={`${skill.icon} me-2`}></i>}
                        {skill.skill_name}
                      </span>
                      <span className="skill-percentage">{skill.percentage}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-bar-fill" 
                        style={{ width: `${skill.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;