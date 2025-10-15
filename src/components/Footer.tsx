import React from 'react';
import { PersonalInfo } from '../types';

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

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
          color: white;
          padding: 3rem 0 1rem;
          position: relative;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 3rem;
        }

        .footer-info h3 {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(45deg, #fff, #e2e8f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-info p {
          color: #cbd5e1;
          margin-bottom: 0.5rem;
        }

        .footer-location {
          color: #94a3b8 !important;
          font-size: 0.9rem;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .link-section h4 {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: white;
        }

        .link-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .link-section li {
          margin-bottom: 0.5rem;
        }

        .link-section a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.3s ease;
          font-size: 0.9rem;
        }

        .link-section a:hover {
          color: #60a5fa;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-copyright {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .footer-copyright p {
          color: #94a3b8;
          margin: 0;
          font-size: 0.9rem;
        }

        .back-to-top {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .back-to-top:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 768px) {
          .footer {
            padding: 2rem 0 1rem;
          }

          .footer-main {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .footer-links {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .footer-copyright {
            align-items: center;
          }
        }

        @media (max-width: 480px) {
          .footer-links {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .link-section {
            text-align: center;
          }

          .footer-info {
            text-align: center;
          }

          .footer-info h3 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
