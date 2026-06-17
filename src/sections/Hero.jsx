import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiCode, FiInstagram } from 'react-icons/fi';
import { TypeAnimation } from 'react-type-animation';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

const Hero = () => {
  const { name, title, subheading, summary, socials } = portfolioData.hero;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-diagonal-bg">
        <img src="/hero-photo.jpg.jpeg" alt="Ananya Bhui" className="hero-diagonal-img" />
        <div className="hero-diagonal-overlay"></div>
      </div>

      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge glass">
            {subheading}
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="hero-name">
            Hi, I'm <br />
            <span className="text-gradient">{name}</span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="hero-title">
            And I'm a <span style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>
              <TypeAnimation
                sequence={[
                  'Backend Developer', 1000,
                  'AI/ML Enthusiast', 1000,
                  'Software Engineer', 1000,
                  'Web Developer', 1000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </motion.div>
          
          <motion.p variants={itemVariants} className="hero-summary">
            {summary}
          </motion.p>
          
          <motion.div variants={itemVariants} className="hero-buttons">
            <Button href="#resume" variant="primary">View Resume</Button>
            <Button href="#projects" variant="outline">View Projects</Button>
          </motion.div>
          
          <motion.div variants={itemVariants} className="hero-socials">
            <a href={socials.github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><FiGithub /></a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram"><FiInstagram /></a>
            <a href={socials.email} className="social-icon" aria-label="Email"><FiMail /></a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
