import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiPython, SiJavascript, SiSpringboot, SiFastapi, SiFlask, 
  SiTensorflow, SiScikitlearn, SiMysql, SiPostgresql, SiGit, SiGithub, 
  SiDocker, SiPostman, SiRender, SiMongodb, SiSqlite, SiPandas, SiNumpy
} from 'react-icons/si';
import { 
  FaDatabase, FaBrain, FaCloud, FaJava, FaAws, 
  FaPen, FaLightbulb, FaUsers, FaClock, FaMicrophone, FaBook, FaHeadphones, FaChartBar
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import SkillBadge from '../components/SkillBadge';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

// Icon mapping
const iconMap = {
  "Java": FaJava, "Python": SiPython, "SQL": FaDatabase, "JavaScript": SiJavascript,
  "Spring Boot": SiSpringboot, "FastAPI": SiFastapi, "Flask": SiFlask,
  "TensorFlow": SiTensorflow, "Scikit-learn": SiScikitlearn, "NLP": FaBrain, "RAG": FaBrain, "OCR": FaBrain,
  "Large Language Models (LLMs)": FaBrain, "Prompt Engineering": FaBrain, "Retrieval-Augmented Generation (RAG)": FaBrain, "LangChain": FaBrain,
  "Pandas": SiPandas, "NumPy": SiNumpy, "Matplotlib": FaChartBar, "Data Visualization": FaChartBar, "Exploratory Data Analysis (EDA)": FaChartBar,
  "MySQL": SiMysql, "PostgreSQL": SiPostgresql, "Pinecone": FaDatabase, "MongoDB": SiMongodb, "SQLite": SiSqlite,
  "Git": SiGit, "GitHub": SiGithub, "Docker": SiDocker, "Postman": SiPostman,
  "Basic AWS": FaAws, "Cloud Concepts": FaCloud, "CI/CD": SiGithub, "Cloud Deployment": FaCloud,
  
  // Soft Skills & Interests
  "Content Writing": FaPen, "Written Communication": FaPen, "Creative Problem Solving": FaLightbulb, 
  "Team Collaboration": FaUsers, "Time Management": FaClock,
  "Classical Singing": FaMicrophone, "Reading": FaBook, "Creative Writing": FaPen, "Listening to Music": FaHeadphones
};

const Skills = () => {
  const { skills } = portfolioData;

  const renderCategory = (title, items) => (
    <div className="skill-category">
      <h3 className="category-title">{title}</h3>
      <div className="skill-list">
        {items.map((skill, index) => {
          const Icon = iconMap[skill] || FaDatabase; // Fallback icon
          return <SkillBadge key={skill} icon={Icon} name={skill} delay={index * 0.05} />;
        })}
      </div>
    </div>
  );

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading 
          title="Skills & Interests" 
          subtitle="My technical stack and what I do beyond the code."
        />
        
        <div className="skills-grid">
          {renderCategory("Programming Languages", skills.programming)}
          {renderCategory("Backend Development", skills.backend)}
          {renderCategory("AI & Machine Learning", skills.ai)}
          {renderCategory("Data Science", skills.dataScience)}
          {renderCategory("Databases", skills.databases)}
          {renderCategory("Tools & DevOps", skills.tools)}
          {renderCategory("Cloud", skills.cloud)}
          
          <div className="divider" style={{ gridColumn: '1 / -1', margin: '1rem 0' }}></div>
          
          {renderCategory("Professional Soft Skills", skills.softSkills)}
          {renderCategory("Interests & Hobbies", skills.interests)}
        </div>
      </div>
    </section>
  );
};

export default Skills;
