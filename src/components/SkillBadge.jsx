import React from 'react';
import { motion } from 'framer-motion';
import './SkillBadge.css';

const SkillBadge = ({ icon: Icon, name, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      className="skill-badge glass"
      title={name}
    >
      {Icon && <Icon className="skill-icon" />}
      <span className="skill-name">{name}</span>
    </motion.div>
  );
};

export default SkillBadge;
