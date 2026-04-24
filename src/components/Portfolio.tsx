import React, { useState } from 'react';
import { PersonalInfo } from '../types';
import '../styles/AllComponents.css';

const Portfolio: React.FC<{ data: PersonalInfo }> = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projectCategoryLabels = [
    "Sales Automation",
    "Compliance & TrustLayer",
    "AI & Retrieval",
    "NFT Marketplace",
    "AI Platform",
    "Sports Analytics"
  ];

  const projectDetails = [
    {
      ...data.projects[0],
      features: [
        "Sales cycle automation from lead generation through estimation and proposals",
        "Enrichment and outreach integrations; uv workspace with lead-scoring library",
        "FastAPI, SQLAlchemy 2 (async), Taskiq, Redis, MinIO, Motor where needed",
        "Third-party APIs (OpenAI, HubSpot, Apollo, SendGrid, and others) with resilient httpx patterns",
        "Next.js/TypeScript support, Docker Compose environments, Sentry monitoring"
      ],
      challenges:
        "Coordinating many external services, async workers, and data stores while keeping APIs predictable and observable",
      impact: "Less manual work for sales teams and clearer pipeline quality signals"
    },
    {
      ...data.projects[1],
      features: [
        "TrustLayer-backed sync of parties, documents, projects, and compliance entities",
        "FastAPI, SQLAlchemy, Alembic, PostgreSQL with incremental sync patterns",
        "SendGrid email, S3-compatible storage (aioboto3), Redis for cache/coordination",
        "Next.js admin and client portals plus central SSO; Ant Design UI alignment"
      ],
      challenges: "Reliable incremental sync, retries (tenacity), and spreadsheet-oriented data exchange (openpyxl)",
      impact: "Single backend surface for admin, client, and SSO experiences around compliance data"
    },
    {
      ...data.projects[2],
      features: [
        "PostgreSQL plus Qdrant vector search; optional MS SQL connectivity",
        "LangChain-style agents including natural-language-to-SQL flows",
        "Streamlit surface for demos or internal exploration",
        "Docker Compose and uv-based dependency layout"
      ],
      challenges: "Grounding retrieval and agent tools safely against real enterprise schemas",
      impact: "Faster internal experimentation with RAG and agent workflows"
    },
    {
      ...data.projects[3],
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
      ...data.projects[4],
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
      ...data.projects[5],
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
                  {projectCategoryLabels[index] ?? "Project"}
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

    </section>
  );
};

export default Portfolio;
