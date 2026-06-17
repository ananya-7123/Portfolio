import React from 'react';
import { FiDownload, FiEye } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import './Resume.css';

const Resume = () => {
  return (
    <section id="resume" className="section resume-section">
      <div className="container">
        <SectionHeading 
          title="Resume" 
          subtitle="View or download my full resume."
        />
        
        <div className="resume-container">
          <Card className="resume-card">
            <div className="resume-content">
              <div className="resume-info">
                <h3>Ananya Bhui - Software Engineer</h3>
                <p>Updated recently</p>
              </div>
              <div className="resume-actions">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="custom-btn btn-outline">
                  <FiEye /> Preview
                </a>
                <a href="/resume.pdf" download="Ananya_Bhui_Resume.pdf" className="custom-btn btn-primary">
                  <FiDownload /> Download Resume
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Resume;
