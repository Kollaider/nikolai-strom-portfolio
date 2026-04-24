import React from 'react';
import { PersonalInfo } from '../types';
import '../styles/Summary.css';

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
              <p>Python-first backends—async FastAPI, workers, queues—and shipping reliable APIs in production.</p>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3>Integrations &amp; Frontends</h3>
              <p>Third-party APIs, document and AI tooling, and hands-on Next.js support when the team needs it.</p>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-6h2v6zm0-8h-2V7h2v4z"/>
                </svg>
              </div>
              <h3>Quality &amp; Architecture</h3>
              <p>Clean architecture, solid typing, reviews, and maintainable design for long-lived systems.</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Summary;
