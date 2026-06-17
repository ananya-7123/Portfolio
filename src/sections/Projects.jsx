import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Backend', 'AI/ML', 'RAG', 'Web'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter || project.tech.includes(filter));

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Some of the key projects I've built."
        />
        
        <div className="project-filters">
          {categories.map(category => (
            <button 
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="project-card glass"
              >
                <div className="project-image">
                  <img src={project.image || `https://via.placeholder.com/600x400?text=${project.title.replace(' ', '+')}`} alt={project.title} />
                  <div className="project-links">
                    {project.github && project.github !== "#" && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn" aria-label="GitHub"><FiGithub /></a>
                    )}
                    {project.live && project.live !== "#" && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link-btn" aria-label="Live Demo"><FiExternalLink /></a>
                    )}
                  </div>
                </div>
                
                <div className="project-content">
                  <div className="project-category">{project.category}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-features">
                    {project.features.map((feature, idx) => (
                      <span key={idx} className="feature-item">{feature}</span>
                    ))}
                  </div>
                  
                  <div className="project-tech">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
