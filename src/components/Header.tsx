import React from 'react';
import { PersonalInfo } from '../types';

const Header: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <header id="header" className="header">
      <div className="container">
        <div className="header-content animate-on-scroll">
          <div className="header-text">
            <h1 className="header-name">{data.name}</h1>
            <h2 className="header-title">{data.title}</h2>
            <p className="header-location">
              📍 {data.contact.location}
            </p>
            <p className="header-summary">
              {data.summary}...
            </p>
            
            <div className="header-contact">
              <a href={`mailto:${data.contact.email}`} className="contact-link">
                📧 {data.contact.email}
              </a>
              <a href={`tel:${data.contact.phone}`} className="contact-link">
                📞 {data.contact.phone}
              </a>
            </div>

            <div className="header-social">
              <a 
                href={`https://github.com/${data.contact.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a 
                href={`https://linkedin.com/in/${data.contact.linkedin.toLowerCase().replace(/\s+/g, '-')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a 
                href={`https://t.me/${data.contact.telegram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Telegram"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                Telegram
              </a>
            </div>

            <div className="header-actions">
              <a href="#contact" className="btn btn-primary">
                Get in Touch
              </a>
              <a href="#portfolio" className="btn btn-secondary">
                View My Work
              </a>
            </div>
          </div>
          
          <div className="header-image">
            <div className="profile-image">
                <img 
                src="/profile.jpeg" 
                alt="Nikolai Strom - Software Engineer"
                className="profile-photo"
                />
            </div>
            </div>
        </div>
      </div>

      <style jsx>{`
        .header {
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          position: relative;
          overflow: hidden;
        }

        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><polygon fill="rgba(255,255,255,0.1)" points="0,1000 1000,0 1000,1000"/></svg>');
          background-size: cover;
        }

        .header-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .header-name {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(45deg, #fff, #e0e7ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .header-title {
          font-size: 1.5rem;
          font-weight: 400;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .header-location {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          opacity: 0.8;
        }

        .header-summary {
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 2rem;
          opacity: 0.9;
          max-width: 600px;
        }

        .header-contact {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .contact-link {
          color: white;
          text-decoration: none;
          opacity: 0.9;
          transition: opacity 0.3s ease;
        }

        .contact-link:hover {
          opacity: 1;
        }

        .header-social {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 8px;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
        }

        .social-link:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-2px);
        }

        .header-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .header-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-image {
        width: 300px;
        height: 300px;
        border-radius: 50%;
        overflow: hidden;
        border: 4px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: float 6s ease-in-out infinite;
        }

        .profile-photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        }

        .profile-icon {
          color: rgba(255, 255, 255, 0.7);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @media (max-width: 768px) {
          .header-content {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }

          .header-name {
            font-size: 2.5rem;
          }

          .header-social {
            justify-content: center;
          }

          .header-actions {
            justify-content: center;
          }

          .profile-placeholder {
            width: 200px;
            height: 200px;
          }

          .profile-icon svg {
            width: 60px;
            height: 60px;
          }
        }

        @media (max-width: 480px) {
          .header-name {
            font-size: 2rem;
          }

          .header-social {
            flex-direction: column;
            align-items: center;
          }

          .social-link {
            width: 100%;
            max-width: 200px;
            justify-content: center;
          }

          .header-actions {
            flex-direction: column;
            align-items: center;
          }

          .btn {
            width: 100%;
            max-width: 250px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
