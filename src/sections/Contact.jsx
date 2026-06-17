import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiInstagram } from 'react-icons/fi';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

const Contact = () => {
  const { socials } = portfolioData.hero;
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Replace with actual EmailJS credentials
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          setStatus('success');
          form.current.reset();
          setTimeout(() => setStatus(''), 5000);
      }, (error) => {
          setStatus('error');
          setTimeout(() => setStatus(''), 5000);
      });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Feel free to reach out for collaborations or just a friendly hello!"
        />
        
        <div className="contact-unified-box">
          <div className="contact-container">
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>Contact Information</h3>
              <p>I'm currently looking for new opportunities. My inbox is always open.</p>
              
              <div className="contact-links">
                <a href={socials.email} className="contact-link">
                  <FiMail className="contact-icon" /> {socials.emailText}
                </a>
                <div className="contact-link">
                  <FiPhone className="contact-icon" /> {socials.phone}
                </div>
                <div className="social-links-grid">
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <FiLinkedin /> LinkedIn
                </a>
                <a href={socials.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <FiGithub /> GitHub
                </a>
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <FiInstagram /> Instagram
                </a>
              </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="contact-form-container"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form ref={form} onSubmit={sendEmail} className="contact-form">
                <div className="form-group">
                  <label htmlFor="user_name">Name</label>
                  <input type="text" name="user_name" id="user_name" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="user_email">Email</label>
                  <input type="email" name="user_email" id="user_email" required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" name="subject" id="subject" required placeholder="Project Inquiry" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea name="message" id="message" rows="5" required placeholder="Hello Ananya, I'd like to talk about..."></textarea>
                </div>
                <button type="submit" className="custom-btn btn-primary submit-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                
                {status === 'success' && <p className="form-status success">Message sent successfully!</p>}
                {status === 'error' && <p className="form-status error">Failed to send. Please try again later.</p>}
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
