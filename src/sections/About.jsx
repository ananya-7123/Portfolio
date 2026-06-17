import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { portfolioData } from '../data/portfolioData';
import './About.css';

const About = () => {
  const { stats } = portfolioData.about;

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading 
          title="About Me" 
          subtitle="Get to know me and what drives my passion for software engineering."
        />
        
        <div className="about-content">
          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-image-card glass">
              <img src="/about-photo.jpg.jpeg" alt="About Ananya" />
            </div>
          </motion.div>

          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="lead-text">
              I am a driven Computer Science Engineering student specializing in building scalable backend systems and intelligent AI applications. 
            </p>
            <p>
              My journey involves working extensively with modern web technologies, cloud platforms, and large language models (LLMs). I believe in clean code, robust architectures, and creating solutions that make a tangible impact. Whether it's designing RESTful APIs, setting up RAG pipelines, or optimizing databases, I approach every problem with an engineering mindset.
            </p>
          </motion.div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <Card key={stat.id} className="stat-card" delay={index * 0.1}>
                <h3 className="text-gradient stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
