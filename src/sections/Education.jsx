import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool, FaBuilding } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import './Education.css';

const getIcon = (index) => {
  if (index === 0) return <FaGraduationCap className="edu-icon" />;
  if (index === 1) return <FaBuilding className="edu-icon" />;
  return <FaSchool className="edu-icon" />;
};

const Education = () => {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <SectionHeading 
          title="Educational Background" 
          subtitle=""
        />
        
        <div className="edu-grid">
          {portfolioData.education.map((edu, index) => (
            <motion.div 
              key={edu.id}
              className="edu-card neon-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="edu-icon-wrapper">
                {getIcon(index)}
              </div>
              <h3 className="edu-school">{edu.school}</h3>
              <p className="edu-degree">{edu.degree}</p>
              <p className="edu-date text-gradient">{edu.date}</p>
              {edu.grade && <p className="edu-grade">{edu.grade}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
