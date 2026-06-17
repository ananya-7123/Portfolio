import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const { socials } = portfolioData.hero;
  
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <h2 className="footer-logo">Ananya.</h2>
          <p className="footer-text">Designed and Developed by Ananya Bhui</p>
          <p className="footer-copyright">&copy; {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
        
        <div className="footer-socials">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FiInstagram /></a>
          <a href={socials.email} aria-label="Email"><FiMail /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
