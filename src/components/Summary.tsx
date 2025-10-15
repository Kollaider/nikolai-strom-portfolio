import React from 'react';
import { PersonalInfo } from '../types';

const Summary: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  return (
    <section id="summary" className="section summary-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>About Me</h2>
          <p className="section-subtitle">Professional Summary</p>
        </div>
        
        <div className="summary-content animate-on-scroll">
          <div className="summary-text">
            <p className="summary-paragraph">
              {data.summary}
            </p>
          </div>
          
          <div className="summary-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3>5+ Years Experience</h3>
              <p>Building scalable Python backend systems with modern frameworks and best practices.</p>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3>Full-Stack Solutions</h3>
              <p>Delivering end-to-end solutions from backend APIs to frontend interfaces and deployment.</p>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-6h2v6zm0-8h-2V7h2v4z"/>
                </svg>
              </div>
              <h3>Performance Focused</h3>
              <p>Optimizing systems for high performance with caching, async processing, and efficient database queries.</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .summary-section {
          background: #f8fafc;
          position: relative;
        }

        .summary-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
        }

        .section-subtitle {
          color: #64748b;
          font-size: 1.1rem;
          margin-top: 0.5rem;
        }

        .summary-content {
          display: grid;
          gap: 3rem;
        }

        .summary-text {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .summary-paragraph {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #475569;
          margin: 0;
        }

        .summary-highlights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .highlight-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .highlight-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
        }

        .highlight-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .highlight-icon {
          color: #3b82f6;
          margin-bottom: 1rem;
          display: flex;
          justify-content: center;
        }

        .highlight-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
          color: #1e293b;
        }

        .highlight-card p {
          color: #64748b;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 768px) {
          .summary-highlights {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .highlight-card {
            padding: 1.5rem;
          }

          .summary-paragraph {
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .highlight-card {
            padding: 1rem;
          }

          .highlight-card h3 {
            font-size: 1.1rem;
          }

          .highlight-icon svg {
            width: 28px;
            height: 28px;
          }
        }
      `}</style>
    </section>
  );
};

export default Summary;
