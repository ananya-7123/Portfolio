import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import './TechJourney.css';

const TechJourney = () => {
  const { journey } = portfolioData;

  return (
    <section id="tech-journey" className="section journey-section">
      <div className="container">
        <SectionHeading 
          title="Tech Journey" 
          subtitle="My path through software engineering."
        />
        
        <div className="roadmap-centered">
          {journey.map((item, index) => (
            <motion.div 
              key={index}
              className={`roadmap-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="roadmap-node">
                <span className="node-text">PHASE<br/>0{index + 1}</span>
                <div className="node-orbit"></div>
              </div>
              <div className="roadmap-card neon-border">
                <div className="roadmap-pointer"></div>
                <h3 className="roadmap-year">{item.year}</h3>
                <p className="roadmap-event">{item.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechJourney;
