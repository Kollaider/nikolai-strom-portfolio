import React from 'react';
import { PersonalInfo } from '../types';

const Skills: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Technical Skills</h2>
          <p className="section-subtitle">Technologies and Tools I Work With</p>
        </div>
        
        <div className="skills-grid animate-on-scroll">
          {data.skills.map((skillGroup, index) => (
            <div key={index} className="skill-category">
              <div className="skill-header">
                <h3 className="skill-title">{skillGroup.category}</h3>
              </div>
              <div className="skill-items">
                {skillGroup.items.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-item">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary animate-on-scroll">
          <div className="summary-card">
            <h3>Core Expertise</h3>
            <div className="expertise-items">
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <span>Python Backend Development</span>
              </div>
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <span>API Design & Development</span>
              </div>
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <span>Cloud & DevOps</span>
              </div>
              <div className="expertise-item">
                <div className="expertise-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-6h2v6zm0-8h-2V7h2v4z"/>
                  </svg>
                </div>
                <span>Database Optimization</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .skills-section {
          background: white;
        }

        .section-subtitle {
          color: #64748b;
          font-size: 1.1rem;
          margin-top: 0.5rem;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .skill-category {
          background: #f8fafc;
          border-radius: 12px;
          padding: 1.5rem;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .skill-category:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          border-color: #3b82f6;
        }

        .skill-header {
          margin-bottom: 1rem;
        }

        .skill-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .skill-title::before {
          content: '';
          width: 4px;
          height: 20px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-radius: 2px;
        }

        .skill-items {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .skill-item {
          background: white;
          color: #475569;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          cursor: default;
        }

        .skill-item:hover {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
          transform: scale(1.05);
        }

        .skills-summary {
          margin-top: 2rem;
        }

        .summary-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 2.5rem;
          border-radius: 16px;
          text-align: center;
        }

        .summary-card h3 {
          font-size: 1.75rem;
          font-weight: 600;
          margin-bottom: 2rem;
          color: white;
        }

        .expertise-items {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .expertise-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.1);
          padding: 1rem 1.5rem;
          border-radius: 12px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .expertise-item:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .expertise-icon {
          color: #fbbf24;
          flex-shrink: 0;
        }

        .expertise-item span {
          font-weight: 500;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .skill-category {
            padding: 1.25rem;
          }

          .expertise-items {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .expertise-item {
            padding: 0.75rem 1rem;
          }

          .summary-card {
            padding: 2rem 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .skill-items {
            gap: 0.5rem;
          }

          .skill-item {
            font-size: 0.85rem;
            padding: 0.4rem 0.8rem;
          }

          .expertise-item {
            flex-direction: column;
            text-align: center;
            gap: 0.5rem;
          }

          .summary-card h3 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
