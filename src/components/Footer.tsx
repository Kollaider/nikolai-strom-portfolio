import React from 'react';
import { PersonalInfo } from '../types';
import '../styles/AllComponents.css';

const Footer: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-info">
              <h3>{data.name}</h3>
              <p>{data.title}</p>
              <p className="footer-location">📍 {data.contact.location}</p>
            </div>

            <div className="footer-links">
              <div className="link-section">
                <h4>Navigation</h4>
                <ul>
                  <li><a href="#header">Home</a></li>
                  <li><a href="#summary">About</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#experience">Experience</a></li>
                  <li><a href="#education">Education</a></li>
                  <li><a href="#portfolio">Portfolio</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>

              <div className="link-section">
                <h4>Connect</h4>
                <ul>
                  <li><a href={`mailto:${data.contact.email}`}>Email</a></li>
                  <li><a href={`tel:${data.contact.phone}`}>Phone</a></li>
                  <li><a href={`https://github.com/${data.contact.github}`} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                  <li><a href={`https://linkedin.com/in/${data.contact.linkedin.toLowerCase().replace(/\s+/g, '-')}`} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                  <li><a href={`https://t.me/${data.contact.telegram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">Telegram</a></li>
                </ul>
              </div>

              <div className="link-section">
                <h4>About</h4>
                <ul>
                  <li>Python Developer</li>
                  <li>Backend Specialist</li>
                  <li>Full-Stack Solutions</li>
                  <li>Open to Opportunities</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              <p>&copy; {currentYear} {data.name}. All rights reserved.</p>
              <p>Built with React, TypeScript, and lots of ☕</p>
            </div>

            <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
