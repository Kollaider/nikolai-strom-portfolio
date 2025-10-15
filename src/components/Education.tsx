import React from 'react';
import { PersonalInfo } from '../types';

const Education: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Education</h2>
          <p className="section-subtitle">Academic Background & Learning</p>
        </div>
        
        <div className="education-grid animate-on-scroll">
          {data.education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                </svg>
              </div>
              <div className="education-content">
                <h3 className="education-degree">{edu.degree}</h3>
                <h4 className="education-institution">{edu.institution}</h4>
                <p className="education-period">{edu.period}</p>
                {edu.description && (
                  <p className="education-description">{edu.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="education-highlights animate-on-scroll">
          <div className="highlight-section">
            <h3>Languages</h3>
            <div className="languages-grid">
              {data.languages.map((language, index) => (
                <div key={index} className="language-item">
                  <div className="language-flag">
                    {language.includes('Russian') && '🇷🇺'}
                    {language.includes('English') && '🇺🇸'}
                    {language.includes('German') && '🇩🇪'}
                  </div>
                  <div className="language-info">
                    <span className="language-name">{language.split(' — ')[0]}</span>
                    <span className="language-level">{language.split(' — ')[1]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="highlight-section">
            <h3>Hobbies & Interests</h3>
            <div className="hobbies-grid">
              {data.hobbies.map((hobby, index) => (
                <div key={index} className="hobby-item">
                  <div className="hobby-icon">
                    {hobby === 'Squash' && '🏸'}
                    {hobby === 'Puzzles' && '🧩'}
                    {hobby === 'Foreign languages' && '🌍'}
                    {hobby === 'Reading' && '📚'}
                  </div>
                  <span>{hobby}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .education-section {
          background: white;
        }

        .section-subtitle {
          color: #64748b;
          font-size: 1.1rem;
          margin-top: 0.5rem;
        }

        .education-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .education-card {
          background: #f8fafc;
          border-radius: 12px;
          padding: 2rem;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .education-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #10b981, #059669);
        }

        .education-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
          border-color: #10b981;
        }

        .education-icon {
          color: #10b981;
          margin-bottom: 1rem;
        }

        .education-content {
          flex: 1;
        }

        .education-degree {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.5rem 0;
        }

        .education-institution {
          font-size: 1.1rem;
          font-weight: 500;
          color: #3b82f6;
          margin: 0 0 0.75rem 0;
        }

        .education-period {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 500;
          margin: 0 0 1rem 0;
        }

        .education-description {
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        .education-highlights {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }

        .highlight-section h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .languages-grid {
          display: grid;
          gap: 1rem;
        }

        .language-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: white;
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .language-item:hover {
          border-color: #10b981;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
        }

        .language-flag {
          font-size: 1.5rem;
          width: 40px;
          text-align: center;
        }

        .language-info {
          flex: 1;
        }

        .language-name {
          display: block;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }

        .language-level {
          display: block;
          font-size: 0.9rem;
          color: #64748b;
        }

        .hobbies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
        }

        .hobby-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          background: white;
          padding: 1.5rem 1rem;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          text-align: center;
        }

        .hobby-item:hover {
          border-color: #10b981;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
          transform: translateY(-2px);
        }

        .hobby-icon {
          font-size: 2rem;
        }

        .hobby-item span {
          font-weight: 500;
          color: #1e293b;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .education-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .education-card {
            padding: 1.5rem;
          }

          .education-highlights {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .hobbies-grid {
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 0.75rem;
          }

          .hobby-item {
            padding: 1rem 0.75rem;
          }

          .hobby-icon {
            font-size: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .education-card {
            padding: 1rem;
          }

          .education-degree {
            font-size: 1.25rem;
          }

          .language-item {
            padding: 0.75rem;
          }

          .hobby-item {
            padding: 0.75rem 0.5rem;
          }

          .hobby-item span {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Education;
