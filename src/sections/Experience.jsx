import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import './Experience.css';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <SectionHeading 
          title="Experience" 
          subtitle="My professional internships and roles."
        />
        
        <div className="experience-container" style={{ maxWidth: '100%', margin: '0 auto' }}>
          {experience.map((exp, index) => (
            <motion.div 
              key={exp.id}
              className="exp-card neon-border glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              style={{ 
                padding: '3rem', 
                borderRadius: '16px', 
                marginBottom: '2rem',
                backgroundImage: exp.bgImage ? `linear-gradient(rgba(13, 8, 28, 0.6), rgba(13, 8, 28, 0.75)), url(${exp.bgImage})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 8px 32px 0 rgba(139, 92, 246, 0.15)'
              }}
            >
              <div className="exp-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                <div>
                  <h3 className="exp-role text-gradient" style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontWeight: '800' }}>{exp.role}</h3>
                  <h4 className="exp-company" style={{ fontSize: '1.2rem', color: 'var(--text-color)' }}>
                    {exp.link ? (
                      <a href={exp.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        {exp.company} <span style={{ fontSize: '0.8em' }}>↗</span>
                      </a>
                    ) : (
                      exp.company
                    )}
                  </h4>
                </div>
                <span className="exp-date" style={{ background: 'var(--primary-color)', color: '#fff', padding: '0.4rem 1rem', borderRadius: '30px', fontSize: '0.9rem', fontWeight: 'bold' }}>{exp.date}</span>
              </div>
              
              <div className="exp-paragraphs" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.8' }}>
                {exp.paragraphs && exp.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
