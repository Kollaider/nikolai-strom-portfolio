# Nikolai Strom
**Software Engineer**  
📍 Minsk, Belarus | 📞 +375 29 129-22-99 | 📧 nikolai.strom87@gmail.com  
🔗 Telegram: [@Strom3000](https://t.me/Strom3000) | GitHub: [Kollaider](https://github.com/Kollaider) | LinkedIn: [Nikolai Strom](https://www.linkedin.com/in/nikolaistrom/) | Interactive CV: [nikolai-strom-portfolio](https://kollaider.github.io/nikolai-strom-portfolio/)

---

## Summary
Experienced Software Engineer with 6 years of Python backend work, recently focused on async FastAPI services spanning B2B sales automation, TrustLayer-based compliance portals, document ingestion and OCR pipelines, and internal AI tooling (LangChain, vector search). Strong in REST APIs, background workers and queues, third-party integrations, and containerized delivery; supports Next.js frontends when the team needs it. Cares about clean architecture, solid typing and review culture, and maintainable system design.

---

## Skills
- **Languages**: Python-heavy, JS, TS
- **Frameworks**: FastAPI, Django, Flask, Next.js
- **Databases**: PostgreSQL, MySQL, MongoDB (Motor async), Redis, Qdrant
- **ORMs**: SQLAlchemy, Django ORM
- **CI/CD**: GitHub Actions, Jenkins, Rancher, TeamCity
- **Cloud & DevOps**: Docker, Docker Compose, Kubernetes, AWS, GCP, Azure, MinIO, Sentry (error tracking)
- **Async & Messaging**: Taskiq, Celery, Redis, RabbitMQ (aio-pika consumers), Kafka
- **AI & documents**: OpenAI API, LangChain, Google Document AI, PyTorch, Hugging Face Transformers, PyMuPDF
- **Testing**: Pytest, Unittest, Flake8
- **Frontend**: HTML, CSS, JavaScript, React, Next.js
- **Tools & Methodologies**: Git, uv (workspaces), Agile, Scrum, OOP, SOLID, REST API

---

## Professional Experience

### Python Backend Developer (with Next.js support) — Symfa  
📅 Apr 2025 – Present | Minsk, Belarus  

Delivered and evolved Python-first services across sales automation, a TrustLayer-backed client portal, document OCR processing, internal AI assistants, and browser-driven capture tools—using async FastAPI, PostgreSQL, Redis, RabbitMQ, Docker, and uv-based monorepos where applicable.

#### Project: Global Symfa Sales Automation (GSSA)  
**Time**: Apr 2025 – Present | **Role**: Python Backend Developer | **Team Size**: 7 (2 Backend, 2 Frontend, 1 PM, 1 BA, 1 QA)  
**Project Description**:  
GSSA is an internal system that automates the sales cycle from lead generation through estimation and proposals. It connects enrichment and outreach data sources so teams spend less time on manual steps and can reason about pipeline quality—including workflows backed by a uv workspace monorepo with a dedicated lead-scoring library.  
**Responsibilities**:  
- Built and extended the FastAPI backend with SQLAlchemy 2 (async) and asyncpg against PostgreSQL; used Alembic for schema migrations  
- Ran background work through Taskiq with taskiq-redis, plus Redis caching; stored artifacts in MinIO and used Motor for MongoDB where the product model required it  
- Integrated external APIs (OpenAI, HubSpot, Apollo, RapidAPI, SendGrid, Clearout, GetSales) via httpx and resilient patterns (retries, structured errors)  
- Added API ergonomics with fastapi-pagination, fastapi-filter, JWT-style auth primitives, and slowapi rate limiting; monitored production issues with Sentry  
- Contributed to the lead-scoring package (pandas, scikit-learn, OpenAI; optional DVC-backed data workflows per repo layout)  
- Supported Next.js / TypeScript frontends with API contracts and occasional UI-level work; improved Docker Compose-based local and shared environments  
- Participated in code review, sprint planning, and architecture discussions  

#### Project: GNP — Client Portal & TrustLayer Integration  
**Time**: Apr 2025 – Present | **Role**: Python Backend Developer  
**Project Description**:  
GNP is a client-and-admin portal built around TrustLayer: a FastAPI backend synchronizes parties, documents, projects, and related compliance entities from the TrustLayer API into PostgreSQL, while separate Next.js apps (admin portal, client portal, and central SSO login) consume the backend.  
**Responsibilities**:  
- Implemented and maintained sync and API flows using FastAPI, SQLAlchemy, Alembic, and PostgreSQL (including incremental sync and relationship handling as described in the service design)  
- Used httpx-style integration patterns toward TrustLayer; configured SendGrid for transactional email and aioboto3 for S3-compatible object storage  
- Applied tenacity for robust retries, Redis where caching or coordination was needed, and openpyxl for spreadsheet-oriented exports or imports  
- Aligned backend contracts with Next.js + Ant Design frontends and SSO login flows  

#### Project: Document Processing — OCR Microservice  
**Time**: Apr 2025 – Present | **Role**: Python Backend Developer  
**Project Description**:  
A dedicated FastAPI service exposes document-job endpoints (JSON with `document_uri`, multipart upload, status, and structured results) while a worker consumes RabbitMQ and calls Google Document AI, with OpenAI used in the processing stack.  
**Responsibilities**:  
- Designed job lifecycle APIs (create job, upload PDF, poll status, fetch result) and wired them to async workers using aio-pika  
- Configured Google Document AI and OpenAI client usage per service boundaries; relied on Pydantic settings for environment-driven configuration  
- Ran the processor as a containerized service alongside the wider GNP stack (Docker Compose)  

#### Project: GNP OCR Pipeline & Model Evaluation  
**Time**: Apr 2025 – Present | **Role**: Python Backend / ML Engineer  
**Project Description**:  
A Python CLI and library path for two-stage document extraction from PDFs—Qwen2.5-VL via PyTorch/Transformers, then OpenAI-assisted JSON normalization—plus a separate uv-managed workspace to benchmark multiple OCR/VLM options (e.g. GOT-OCR, SmolDocling, Qwen2.5-VL, DeepSeek-OCR) on sample documents.  
**Responsibilities**:  
- Packaged and ran extraction pipelines with PyTorch, Hugging Face Transformers, PyMuPDF, and OpenAI APIs  
- Compared candidate OCR/VLM stacks locally to inform product choices for document-heavy workflows  

#### Project: HQ Powered AI  
**Time**: Apr 2025 – Present | **Role**: Python Backend Developer  
**Project Description**:  
HQ Powered AI is a FastAPI application combining PostgreSQL, Qdrant vector search, and optional MS SQL Server access, with LangChain-style agents (including natural-language-to-SQL flows) and a Streamlit surface for demos or internal use.  
**Responsibilities**:  
- Built API and data layers with FastAPI, SQLAlchemy, Alembic, Pydantic Settings, and asyncpg or relational drivers as required  
- Integrated Qdrant and LangChain (langchain-openai, community tools) for retrieval and agent workflows  
- Containerized dependencies with Docker Compose and used uv for dependency management in the project layout  

#### Project: AI Note Taker  
**Time**: Apr 2025 – Present | **Role**: Python Backend Developer  
**Project Description**:  
AI Note Taker is a Python 3.13 project using uv, focused on capturing structured information from web contexts with patchright (Chromium), AgentQL, and supporting SQLAlchemy + asyncpg/PostgreSQL persistence and WebSockets where streaming applies.  
**Responsibilities**:  
- Implemented async HTTP and browser automation flows with httpx, patchright, and AgentQL  
- Persisted results through SQLAlchemy models and asyncpg; exposed or consumed WebSockets for live updates when required by the design  

---

### Python Developer — X-Labs  
📅 Jun 2024 – Apr 2025 | Minsk, Belarus  

#### Project: JigglMarket — Music NFT Marketplace Platform  
**Time**: Jun 2024 – Apr 2025 | **Role**: Python Developer | **Team Size**: 6  
**Project Description**:  
JigglMarket is a web platform combining a music streaming service, NFT marketplace, and social network for artists, producers, and labels, enabling users to upload and trade musical NFTs, manage virtual artists, and interact via real-time chat and streaming.  
**Responsibilities**:  
- Developed modular backend architecture with Django and Django REST Framework  
- Implemented core marketplace logic, including NFT trading, commission calculation, and payment flows  
- Designed and optimized PostgreSQL schema with efficient query usage (select_related, prefetch_related)  
- Integrated Redis caching and Celery for asynchronous tasks (e.g., statistics, notifications)  
- Built WebSocket-based real-time chat using Django Channels  
- Implemented authentication and security mechanisms (JWT, OAuth2 via Django Allauth)  
- Deployed Docker-based environments (Docker Compose + Alpine)  
- Integrated Google Cloud Storage for user-uploaded media and audio files  
- Added API documentation via DRF Spectacular and Swagger UI  
- Participated in architectural planning and DevOps setup (CI/CD, monitoring, logging)  
**Achievements**:  
- Delivered 50+ RESTful API endpoints across 8 business modules  
- Improved API response time by 35% through caching and query optimization  
- Implemented scalable asynchronous architecture for real-time features and heavy workloads  
- Contributed to the full project lifecycle, from design to production deployment  

#### Project: Neurodesign — AI Image Generation Platform  
**Time**: 2024 | **Role**: Backend Developer | **Team Size**: 6  
**Project Description**:  
Neurodesign is a scalable platform for AI-powered image generation, featuring an advanced REST API, project management system, and integrations with ComfyUI, Flux, and ControlNet. It supports Text2Image, Inpainting, Image2Image, and Background Removal, with an admin panel and cloud-based storage.  
**Responsibilities**:  
- Architected microservice-based backend (API Gateway, Consumer Service, Workflow Handlers, Admin Panel)  
- Created REST API (22+ routers) with CRUD, authentication, and AI service integrations  
- Implemented workflow system for 32 AI image generation types  
- Set up asynchronous task processing with Kafka and Redis, including retry mechanisms  
- Integrated ComfyUI and Flux for image generation, using ControlNet and IP-Adapter  
- Designed SQLAlchemy models (26 entities) and migrations using Alembic  
- Integrated Google Cloud Storage for asset storage, optimization, and preview creation  
- Implemented JWT authentication, OAuth2, rate limiting, and secure data storage  
- Integrated Sentry for error monitoring and structured logging  
- Containerized the application with Docker and orchestrated services with Docker Compose  
- Optimized performance, caching, and implemented health checks  
**Achievements**:  
- Built 26 data models and delivered 22 API routers  
- Supported 32 AI workflow types  
- Developed a high-performance asynchronous architecture  
- Created scalable microservice infrastructure with error monitoring and real-time logging  

#### Project: Drift — Sports Data Analysis Microservice System  
**Time**: 2024 | **Role**: Backend Developer | **Team Size**: 6  
**Project Description**:  
Drift is a microservice-based platform for processing and analyzing football match telemetry, computing player metrics, routing data streams, and providing real-time analytics and monitoring APIs for sports teams.  
**Responsibilities**:  
- Designed 6 microservices (Auth, Analytics, Data Router, Config, Email, Metrics)  
- Developed Analytics Service for real-time match data and metric calculation (speed, distance, shots)  
- Published analytics to Kafka and cached results in Redis  
- Created Auth Service with JWT, role-based access, and SQLAdmin panel  
- Developed Data Router Service using ZeroMQ and WebSockets for real-time data routing  
- Implemented Drift Config Service with Django + DRF for configuration management and GCS file storage  
- Set up Email Service with Kafka and FastStream for asynchronous notifications  
- Developed Metrics Service for real-time monitoring via Socket.IO and Redis  
- Coordinated inter-service communication using Kafka topics and Redis pub/sub  
- Containerized components with Docker and orchestrated with Docker Compose  
- Integrated Sentry for error monitoring and InfluxDB for time-series metrics  
**Achievements**:  
- Developed 6 microservices with independent databases, communicating via Kafka and ZeroMQ  
- Built a fully asynchronous architecture with FastAPI and FastStream  
- Implemented real-time sports data analytics and WebSocket API for live metrics  
- Centralized configuration and file management using Django + GCS  
- Established robust CI/CD pipeline and deployment automation  

---

### Python Developer — CJSC “Modern Financial Technologies”  
📅 Sep 2023 – Jun 2024 | Minsk, Belarus  
**Domain**: FinTech / Installment & Consumer Credit Services  
**Team Size**: ~20 (7 Backend, 4 QA, 2 BA, 1 PM, 1 DevOps, 5 Frontend)  
**Tech Stack**: Python, Django, DRF, PostgreSQL, Redis, Docker, TeamCity, Nginx  

#### Project: National Financial Platform for Installment and Consumer Loans  
**Time**: Sep 2023 – Jun 2024 | **Role**: Python Developer  
**Project Description**:  
A national platform for installment purchases and consumer loans, automating loan application processing, partner integration, credit risk evaluation, and customer account management.  
**Responsibilities**:  
- Designed and maintained RESTful APIs for financial products, partner integrations, and analytics dashboards  
- Implemented authentication and role-based access control (JWT, OAuth2) for internal and external systems  
- Developed data processing pipelines for loan applications, payment schedules, and transaction histories  
- Integrated Redis caching to improve performance during peak traffic  
- Deployed and maintained backend services in Docker containers, automated via TeamCity CI/CD  
- Collaborated with QA and BA teams to ensure business logic accuracy and regulatory compliance  
- Wrote unit and integration tests using Pytest, achieving over 85% test coverage  
- Participated in code reviews, improved coding standards, and optimized database queries  
**Achievements**:  
- Reduced API response latency by 25% through query optimization and caching  
- Stabilized backend services, ensuring 99.9% uptime during production  

---

### Python Developer — Wimix LLC  
📅 Jul 2021 – Sep 2023 | Minsk, Belarus  
**Domain**: EdTech / Business Automation  
**Team Size**: 4–8 developers (QA, PM, PO included)  
**Tech Stack**: Python, Django, DRF, PostgreSQL, Redis, RabbitMQ, Docker, Rancher, AWS, Yandex.Cloud  

#### Project: SwipeLMS — Internal Learning Management System  
**Time**: Aug 2022 – Sep 2023 | **Role**: Python Backend Developer  
**Project Description**:  
SwipeLMS is an internal LMS for companies to create, assign, and track employee training programs, with admin features for course management and integration with a mobile app.  
**Responsibilities**:  
- Designed RESTful APIs for user management, course creation, and progress tracking  
- Developed an admin panel for managing courses, lessons, and reports  
- Integrated Redis caching and RabbitMQ for asynchronous tasks (e.g., report generation, notifications)  
- Optimized SQL queries and implemented data indexing for performance under heavy load  
- Configured Docker containers for development and production; participated in Rancher and Drone CI deployment setup  
- Implemented authentication and role-based access (Admin/Manager/Employee)  
- Wrote unit and integration tests (Pytest) for critical components  
- Collaborated with frontend and mobile teams to synchronize API design  
**Achievements**:  
- Reduced average response time by 30% through query optimization and caching  
- Stabilized asynchronous reporting under peak load using message brokers  
- Contributed to deployment automation and CI/CD pipeline setup  

#### Project: Zegoal — Multi-Tenant CRM & Task Automation Platform  
**Time**: Jan 2022 – Aug 2023 | **Role**: Python Backend Developer  
**Project Description**:  
Zegoal is a multi-tenant CRM and task automation platform for service companies, managing projects, clients, and internal operations.  
**Responsibilities**:  
- Developed backend services for task scheduling, status tracking, and customer management  
- Designed data models for complex business workflows  
- Implemented webhooks and RESTful integrations with third-party services  
- Improved background processing using RabbitMQ and Redis for real-time updates  
- Refactored legacy code for performance and maintainability  
- Integrated AWS cloud services for data storage and backup  
- Participated in Agile sprint planning, estimation, and code reviews  
- Mentored junior developers and improved internal development standards  
**Achievements**:  
- Improved system stability under high load (up to 10K active users)  
- Increased reliability of background tasks by redesigning broker message flows  
- Reduced deployment time by 40% through CI/CD pipeline optimization  

---

### Programming Teacher — TeachMeSkills / Stormnet / IT Overone  
📅 Feb 2022 – Jun 2024 (Part-time) | Minsk, Belarus  
**Responsibilities**:  
- Conducted lectures and workshops on Python, Django, and web development fundamentals  
- Developed training programs and assignments to teach core programming principles  
- Mentored junior developers, preparing them for commercial projects  
- Reviewed student code, emphasizing OOP, SOLID principles, and clean code  

---

### Lead Engineer — OJSC “AGAT - Control Systems”  
📅 Feb 2015 – Oct 2021 | Minsk, Belarus  

---

## Education
**Military Academy of the Republic of Belarus**  
🎓 Radio Systems Engineer | Jul 2005 – Jul 2010  

---

## Internship
**Junior Python Developer — EPAM Systems**  
📅 Dec 2020 – Mar 2021 | Minsk, Belarus  
- Completed the EPAM UpSkill Lab program, focusing on Python backend fundamentals, teamwork, and project delivery  

---

## Languages
- **Russian**: Native  
- **English**: B1+ (actively improving)  
- **German**: A1  

---

## Hobbies
- Squash  
- Puzzles  
- Foreign languages  
- Reading
