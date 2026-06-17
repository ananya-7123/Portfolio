import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { portfolioData } from '../data/portfolioData';
import './Certifications.css';

const Certifications = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section cert-section">
      <div className="container">
        <SectionHeading 
          title="Certifications" 
        />
        
        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <Card key={cert.id} className="cert-card" delay={index * 0.1}>
              <div className="cert-content">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-org">{cert.organization}</p>
                <span className="cert-date">{cert.date}</span>
              </div>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link" aria-label={`View ${cert.title}`}>
                <FiExternalLink />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
