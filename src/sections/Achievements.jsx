import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { portfolioData } from '../data/portfolioData';
import './Achievements.css';

const Achievements = () => {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <SectionHeading 
          title="Achievements" 
        />
        
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <Card key={achievement.id} className="achievement-card" delay={index * 0.1}>
              <div className="achievement-icon-wrapper">
                <FiAward className="achievement-icon" />
              </div>
              <h3 className="achievement-text">{achievement.text}</h3>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
