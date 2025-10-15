import React, { useState } from 'react';
import { PersonalInfo } from '../types';

const Portfolio: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projectDetails = [
    {
      ...data.projects[0],
      features: [
        "Sales cycle automation from lead generation to proposal creation",
        "Integration with multiple third-party APIs (OpenAI, HubSpot, Apollo)",
        "Asynchronous background tasks with Taskiq + Redis",
        "Secure file storage with MinIO",
        "Real-time notifications and analytics"
      ],
      challenges: "Integrating multiple external services while maintaining performance and reliability",
      impact: "Streamlined sales process and reduced manual workload for sales teams"
    },
    {
      ...data.projects[1],
      features: [
        "Music streaming service with NFT marketplace",
        "Real-time chat using Django Channels",
        "NFT trading and commission calculation",
        "WebSocket-based real-time features",
        "Google Cloud Storage integration"
      ],
      challenges: "Building scalable real-time features and handling complex NFT trading logic",
      impact: "Created a comprehensive platform for music artists to monetize their work"
    },
    {
      ...data.projects[2],
      features: [
        "AI-powered image generation platform",
        "32 different generation types and workflows",
        "Integration with ComfyUI and Flux models",
        "Microservice architecture with Kafka messaging",
        "Real-time workflow processing"
      ],
      challenges: "Managing complex AI workflows and ensuring scalable microservice communication",
      impact: "Enabled creative professionals to generate high-quality images using advanced AI"
    },
    {
      ...data.projects[3],
      features: [
        "Sports data analysis microservice system",
        "Real-time match telemetry processing",
        "6 independent microservices architecture",
        "WebSocket API for live metrics",
        "Kafka-based inter-service communication"
      ],
      challenges: "Processing high-frequency sports data and providing real-time analytics",
      impact: "Enhanced sports team performance analysis and player metrics tracking"
    }
  ];

  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Portfolio</h2>
          <p className="section-subtitle">Key Projects & Achievements</p>
        </div>
        
        <div className="portfolio-grid animate-on-scroll">
          {projectDetails.map((project, index) => (
            <div key={index} className="portfolio-card">
              <div className="project-header">
                <h3 className="project-name">{project.name}</h3>
                <div className="project-category">
                  {index === 0 && "Sales Automation"}
                  {index === 1 && "NFT Marketplace"}
                  {index === 2 && "AI Platform"}
                  {index === 3 && "Sports Analytics"}
                </div>
              </div>
              
              <div className="project-description">
                <p>{project.description}</p>
              </div>

              <div className="project-technologies">
                <h4>Technologies Used:</h4>
                <div className="tech-stack">
                  {project.technologies.slice(0, 6).map((tech, techIndex) => (
                    <span key={techIndex} className="tech-badge">{tech}</span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="tech-more">+{project.technologies.length - 6} more</span>
                  )}
                </div>
              </div>

              <div className="project-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(selectedProject === index ? null : index)}
                >
                  {selectedProject === index ? 'Hide Details' : 'View Details'}
                </button>
                {project.github && (
                  <a 
                    href={`https://github.com/${data.contact.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    View on GitHub
                  </a>
                )}
              </div>

              {selectedProject === index && (
                <div className="project-details">
                  <div className="details-section">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="details-section">
                    <h4>Technical Challenges:</h4>
                    <p>{project.challenges}</p>
                  </div>

                  <div className="details-section">
                    <h4>Impact:</h4>
                    <p>{project.impact}</p>
                  </div>

                  <div className="details-section">
                    <h4>Full Tech Stack:</h4>
                    <div className="full-tech-stack">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-item">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="portfolio-stats animate-on-scroll">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">API Endpoints</div>
              <div className="stat-description">Built across various projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">6</div>
              <div className="stat-label">Microservices</div>
              <div className="stat-description">Architected and deployed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">35%</div>
              <div className="stat-label">Performance Improvement</div>
              <div className="stat-description">Average optimization achieved</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
              <div className="stat-description">Production system reliability</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .portfolio-section {
          background: #f8fafc;
          position: relative;
        }

        .portfolio-section::before {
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

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .portfolio-card {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .portfolio-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #f59e0b, #d97706);
        }

        .portfolio-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .project-header {
          margin-bottom: 1.5rem;
        }

        .project-name {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.5rem 0;
        }

        .project-category {
          display: inline-block;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .project-description {
          margin-bottom: 1.5rem;
        }

        .project-description p {
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        .project-technologies {
          margin-bottom: 1.5rem;
        }

        .project-technologies h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.75rem 0;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-badge {
          background: #f1f5f9;
          color: #475569;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.85rem;
          font-weight: 500;
          border: 1px solid #e2e8f0;
        }

        .tech-more {
          background: #e2e8f0;
          color: #64748b;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .project-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .project-details {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e2e8f0;
        }

        .details-section {
          margin-bottom: 1.5rem;
        }

        .details-section h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 0.75rem 0;
        }

        .details-section p {
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        .details-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .details-section li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.5rem;
          color: #475569;
          line-height: 1.6;
        }

        .details-section li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: #f59e0b;
          font-weight: bold;
        }

        .full-tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-item {
          background: #fef3c7;
          color: #92400e;
          padding: 0.25rem 0.75rem;
          border-radius: 16px;
          font-size: 0.85rem;
          font-weight: 500;
          border: 1px solid #fcd34d;
        }

        .portfolio-stats {
          margin-top: 3rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: #f59e0b;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }

        .stat-description {
          font-size: 0.9rem;
          color: #64748b;
        }

        @media (max-width: 768px) {
          .portfolio-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .portfolio-card {
            padding: 1.5rem;
          }

          .project-actions {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }

          .stats-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 1.5rem;
          }

          .stat-card {
            padding: 1.5rem;
          }

          .stat-number {
            font-size: 2rem;
          }
        }

        @media (max-width: 480px) {
          .portfolio-card {
            padding: 1rem;
          }

          .project-name {
            font-size: 1.25rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .stat-card {
            padding: 1rem;
          }

          .stat-number {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Portfolio;
