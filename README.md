# 🚀 Onboarding Buddy — Autonomous Developer Onboarding Agent

> **Syrus 2026 Hackathon (PS03 — Track 1: Agentic AI) | Team CodeZilla**  
> An intelligent, autonomous developer onboarding platform that accelerates engineer ramp-up through persona-aware guidance, RAG-powered documentation retrieval, codebase intelligence, and automated HR progress auditing.

---

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python)](https://www.python.org/)
[![Groq](https://img.shields.io/badge/Groq-Llama%203.3%2070B-F55036?style=flat-square)](https://groq.com/)
[![ChromaDB](https://img.shields.io/badge/VectorDB-ChromaDB-orange?style=flat-square)](https://www.trychroma.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.2-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

---

## 📌 Table of Contents

- [Overview](#-overview)
- [The Problem & Solution](#-the-problem--the-solution)
- [Project Demo & Presentation](#-project-demo--presentation)
- [Screenshots & UI Showcase](#-screenshots--ui-showcase)
- [Key Features](#-key-features)
- [System Architecture & Data Flow](#-system-architecture--data-flow)
- [Application Tour](#-application-tour)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
  - [Prerequisites](#prerequisites)
  - [1. Clone Repository](#1-clone-repository)
  - [2. Backend Configuration](#2-backend-configuration)
  - [3. Frontend Configuration](#3-frontend-configuration)
- [Environment Configuration](#-environment-configuration)
- [API Documentation](#-api-documentation)
- [RAG & Persona Engine Deep Dive](#-rag--persona-engine-deep-dive)
- [Authentication & Access Control](#-authentication--access-control)
- [Troubleshooting](#-troubleshooting)
- [Future Roadmap](#-future-roadmap)
- [Team & Acknowledgments](#-team--acknowledgments)
- [Developer](#-developer)
- [License](#-license)

---

## 💡 Overview

**Onboarding Buddy** is an end-to-end autonomous onboarding platform built for software engineering teams. When new developers join an organization, they are typically confronted with sprawling wikis, siloed repositories, fragmented environment setup guides, and high reliance on senior colleagues for repetitive questions.

Onboarding Buddy eliminates this friction by coupling an **agentic LLM workflow (Llama 3.3 70B via Groq)** with **Retrieval-Augmented Generation (ChromaDB + Sentence Transformers)** and a **Persona-Aware Task Engine**. It dynamically constructs tailor-made onboarding workflows based on role (Frontend, Backend, DevOps) and seniority level (Intern, Junior, Senior), while providing HR and engineering leadership with real-time analytics, confidence scores, and compliance reporting.

```
┌─────────────────┐       ┌───────────────────────────────┐       ┌─────────────────┐
│   New Hire      │ ───►  │  Onboarding Buddy Platform    │ ───►  │   HR / Manager  │
│ (Adaptive Path) │       │ (RAG + AI Agent + Analytics)  │       │ (Live Reports)  │
└─────────────────┘       └───────────────────────────────┘       └─────────────────┘
```

---

## 🎯 The Problem & The Solution

| The Challenge | How Onboarding Buddy Solves It |
|---|---|
| **Information Overload** — Setup guides, security protocols, and coding standards are scattered across Notion, Confluence, and READMEs. | **Semantic RAG Search** — Instant conversational answers grounded exclusively in company documentation with vector retrieval. |
| **One-Size-Fits-All Onboarding** — Interns and Senior Staff Engineers receive identical, non-contextual task lists. | **Persona-Aware Task Engine** — Generates tailored tasks and adjusts AI communication depth based on track and seniority. |
| **Senior Engineer Context Switching** — Senior engineers spend valuable sprint time hand-holding routine toolchain setups. | **Autonomous AI Teammate** — 24/7 interactive debugging companion for setup errors, architecture questions, and starter tickets. |
| **Zero HR Visibility** — People Ops teams have no objective metric to measure developer onboarding velocity or blockers. | **Automated HR Audit Reports** — Real-time completion logs, confidence metrics, timestamps, and exportable progress reports. |

---

## 🎥 Project Demo & Presentation

- 📺 **[Video Demo Prototype](https://www.youtube.com/watch?v=VekpyVRrZdw)**
- 📊 **[Canva Presentation / Pitch Deck](https://www.canva.com/design/DAHD5ZO1R48/-KVwT2lAqVsrFbRLy9148w/edit?utm_content=DAHD5ZO1R48&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton)**

---

## 📸 Screenshots & UI Showcase

### 1. Modern SaaS Landing Page
> *High-converting dark mode landing page introducing the autonomous onboarding agent with live interactive hero chat previews and quick CTA access.*

![Landing Page](./screenshots/landing_page.png)

---

### 2. Main Analytics & Onboarding Command Center
> *Centralized engineering dashboard featuring personalized greetings, developer metadata, real-time KPI tiles with sparklines, onboarding progress bars, and repository health metrics.*

![Dashboard](./screenshots/dashboard.png)

---

### 3. Context-Aware AI Assistant (RAG Chatbox)
> *Conversational onboarding assistant powered by Llama 3.3 70B and ChromaDB, answering complex setup and policy questions directly citing internal enterprise documentation.*

![AI Assistant Chatbox](./screenshots/chatbox_rag.png)

---

### 4. Persona-Aware Smart Checklist (Initial State)
> *Personalized onboarding checklist dynamically configured upon signup with category tabs, estimated completion times, and recommended priority action highlighting.*

![Checklist Initial](./screenshots/checklist_overview.png)

---

### 5. Interactive Checklist with Real-Time Progress & Audit Logging
> *Interactive task resolution interface syncing completed milestones with timestamped logs and real-time percentage rings.*

![Checklist In Progress](./screenshots/checklist_progress.png)

---

### 6. Developer Skill Evaluation & Radar Matrix
> *AI-powered skill evaluator grading engineers across Code Quality (88%), Documentation (85%), Architecture (86%), and Testing (65%) with multi-axis radar charts.*

![Developer Evaluation](./screenshots/developer_evaluation.png)

---

### 7. Repository Analysis & Codebase Intelligence
> *Automated codebase scanner analyzing repository structure, commit frequency, star/fork counts, and detected technology stacks.*

![Repository Analysis](./screenshots/repository_analysis.png)

---

### 8. Automated HR Progress Reports & Schedule Engine
> *Automated progress distribution engine for engineering management and HR, featuring custom dispatch frequency intervals and downloadable exports.*

![HR Reports](./screenshots/hr_reports.png)

---

### 9. Developer Profile & Tech Stack Management
> *Full developer account management with customizable skill tags, experience levels, and live synchronization to the backend persona engine.*

![Developer Profile](./screenshots/developer_profile.png)

---

### 10. Enterprise Authentication & Demo Sign-In
> *Sleek sign-in interface equipped with one-click demo credentials filling, password security indicators, and role-based route guards.*

![Authentication & Sign In](./screenshots/login.png)

---

### 11. Team Settings & Role Management (Light Mode)
> *Comprehensive enterprise workspace administration showing team profiles, member lists with RBAC roles (Admin / Developer / Viewer), invitation flows, and recent activity streams in light mode.*

![Team Settings Light Mode](./screenshots/team_settings_light.png)

---

### 12. Developer Profile & Account Preferences (Light Mode)
> *Light theme view of the developer profile suite featuring real-time statistics, avatar upload, and interactive technology stack tag selectors.*

![Developer Profile Light Mode](./screenshots/developer_profile_light.png)

---

### 13. Help Center & Support Knowledge Base (Light Mode)
> *Searchable support portal equipped with quick documentation actions, API reference links, and interactive FAQ accordion components.*

![Help Center Light Mode](./screenshots/help_support_light.png)

---

## ✨ Key Features

### 🤖 1. Context-Aware AI Assistant (RAG)
- Powered by **Llama 3.3 70B Versatile** hosted on **Groq** for sub-second inference.
- Retrieves accurate semantic chunks from company documentation (`docs/*.md`) using **Sentence Transformers (`all-MiniLM-L6-v2`)** and **ChromaDB**.
- Adapts tone and technical depth automatically: detailed and pedagogical for Interns, architectural and concise for Senior Engineers.
- Full Markdown rendering with syntax highlighting, bulleted workflows, and interactive prompt pills.

### 📋 2. Persona-Aware Smart Checklist
- Automatically provisions custom task payloads upon signup (e.g., `backend_junior`, `frontend_senior`, `devops_intern`).
- Category filtering (`Equipment`, `Access`, `Security`, `Training`, `Onboarding`).
- Live synchronization between client checkoffs and backend state via `/checklist/complete`.
- Priority spotlight highlighting the next critical milestone.

### 🔍 3. Repository Analysis & Tech Stack Detection
- Inspects GitHub repositories to extract file breakdowns, star counts, fork statistics, and primary language shares.
- Automatically detects modern toolchains (TypeScript, React, Next.js, Python, Go, Docker, Redis, PostgreSQL).
- Feeds codebase context into the user's active session for personalized conversational assistance.

### 📊 4. Developer Skill Evaluation Matrix
- Visualizes engineer capabilities using **Recharts radar and horizontal bar charts**.
- Evaluates scores across **Code Quality, Documentation, Architecture, Testing Coverage, Performance, and Security**.
- Automatically categorizes developer proficiency (**Beginner**, **Intermediate**, **Advanced**).

### 📈 5. HR Analytics & Automated Reporting Engine
- Generates snapshot summaries containing completed tasks, pending items, completion timestamps, and confidence percentages.
- Configurable automatic report dispatch intervals (**Every 2 hours**, **4 hours**, **8 hours**, **Daily**, **Weekly**).
- Exportable telemetry datasets (**CSV**, **PDF**, **XLSX**).
- Chronological system event audit log tracking all workspace actions.

### 👥 6. Workspace & Team Management
- Role-Based Access Control (**Admin**, **Developer**, **Viewer**) with permission matrix enforcement.
- Member invitation workflow with pending status indicators.
- Live team activity feed auditing profile updates and role changes.

### 🎨 7. Enterprise UI / UX & Dark Mode
- Built with **Tailwind CSS v4** and customized **shadcn/ui** components.
- Persistent light and dark theme toggle powered by `next-themes`.
- Fluid animations, KPI sparklines, and responsive layouts across all device form factors.

---

## 🏗️ System Architecture & Data Flow

### Architecture Overview

![System Architecture](./frontend/public/System%20Architecture.png)

```mermaid
flowchart TD
    subgraph Client ["Frontend (Next.js 16 / React 19)"]
        UI[User Interface & Dashboard]
        AuthCtx[Auth Context & Route Guards]
        APIClient[API Client lib/api.js]
    end

    subgraph Server ["Backend API (FastAPI)"]
        Router[FastAPI Router main.py]
        PersonaEngine[Persona Engine persona.py]
        RAGModule[RAG Module rag.py]
        State[In-Memory Session State]
    end

    subgraph AI_Layer ["AI & Vector Database"]
        Embedder[SentenceTransformer all-MiniLM-L6-v2]
        ChromaStore[(ChromaDB Vector Store)]
        GroqLLM[Groq API - Llama 3.3 70B]
    end

    subgraph Docs ["Knowledge Base (docs/*.md)"]
        DocsFiles[Setup Guides, Standards, Policies, Tickets]
    end

    UI --> AuthCtx
    AuthCtx --> APIClient
    APIClient -->|HTTP / JSON| Router

    Router --> PersonaEngine
    Router --> RAGModule
    Router --> State

    DocsFiles -->|Chunk & Embed| Embedder
    Embedder -->|Persist Embeddings| ChromaStore

    RAGModule -->|Similarity Search k=3| ChromaStore
    RAGModule -->|Prompt + Context + Persona| GroqLLM
    GroqLLM -->|Streamed / Response| Router
    Router -->|JSON Payload| APIClient
```

### AI Agent Workflow

![AI Agent Workflow](./frontend/public/AI%20agent%20workflow%20.jpeg)

```mermaid
sequenceDiagram
    autonumber
    actor Dev as New Developer
    participant FE as Next.js Frontend
    participant BE as FastAPI Backend
    participant DB as ChromaDB (RAG)
    participant LLM as Groq (Llama 3.3 70B)

    Dev->>FE: Submits Onboarding Question in Chat
    FE->>BE: POST /chat { message: "..." }
    BE->>DB: Query Vector Store (Similarity Search k=3)
    DB-->>BE: Return Relevant Markdown Context
    BE->>BE: Synthesize System Prompt (User Profile + Tasks + RAG Context)
    BE->>LLM: Dispatch Chat Completion Request (Llama 3.3 70B)
    LLM-->>BE: Stream LLM Response
    BE-->>FE: Return { response: "..." }
    FE->>Dev: Render Markdown with Code Highlighting & Actions
```

---

## 🖥️ Application Tour

| Page / Route | Path | Description |
|---|---|---|
| **Landing Page** | `/` | High-converting SaaS landing page with product overview, interactive chat preview, and quick access. |
| **Sign Up** | `/signup` | Multi-step onboarding registration capturing Name, Email, Password, Role, Experience, and Tech Stack tags. |
| **Sign In** | `/login` | Secure authentication with demo account one-click fill (`admin@devsight.ai`). |
| **Dashboard** | `/dashboard` | Central command center with 4 KPI tiles, onboarding progress widget, repo status, weekly commit charts, and AI summaries. |
| **AI Assistant** | `/chatbox` | Full-screen conversational AI with prompt suggestions, message history persistence, and markdown code blocks. |
| **Checklist** | `/checklist` | Persona-aware task manager with category tabs, progress rings, completion timestamps, and priority recommendations. |
| **Repository Analysis** | `/repository` | Codebase scanner extracting file counts, stars, forks, and language compositions for connected GitHub repositories. |
| **Developer Evaluation** | `/evaluation` | Multi-dimensional skill evaluation with Recharts Radar charts, tech breakdowns, and proficiency scoring. |
| **Reports** | `/reports` | Automated HR telemetry generator with dispatch scheduler, export buttons (CSV, PDF, XLSX), and event logs. |
| **Team Settings** | `/team-settings` | Team member roster, role selector (Admin / Developer / Viewer), invite triggers, and permission reference. |
| **Profile** | `/profile` | Editable developer profile with Base64 avatar upload, tech stack management, and account stats. |
| **Settings** | `/settings` | System preferences, notification toggles, theme settings, and 2FA configurations. |
| **Billing** | `/billing` | Enterprise subscription status, quota consumption gauges, and invoice history. |
| **Help & Support** | `/help` | Searchable knowledge center, interactive FAQ accordions, and support contact channels. |

---

## 🛠️ Technology Stack

![Technology Stack](./frontend/public/TechStack.png)

### Frontend
| Component | Technology | Version | Purpose |
|---|---|---|---|
| **Framework** | Next.js (App Router) | `16.1.6` | Server-rendered & client-hydrated React framework |
| **Core Library** | React | `19.2.4` | UI component tree and state management |
| **Styling** | Tailwind CSS | `^4.2.0` | Utility-first styling with `@tailwindcss/postcss` |
| **UI Primitives** | Radix UI | Latest | Accessible unstyled UI components (Dialog, Select, Tabs, Dropdown) |
| **Component Kit** | shadcn/ui | Custom | Clean, reusable enterprise design system |
| **Data Viz** | Recharts | `2.15.0` | Responsive Radar, Bar, and Area charts |
| **Markdown** | React-Markdown + Remark-GFM | `10.1.0` / `4.0.1` | Renders rich AI responses, tables, and code snippets |
| **Icons** | Lucide React | `^0.564.0` | Comprehensive iconography |
| **Notifications** | Sonner | `^1.7.1` | Toast alerts and feedback messages |

### Backend & AI
| Component | Technology | Purpose |
|---|---|---|
| **API Framework** | FastAPI (Python 3.10+) | High-performance asynchronous REST API server |
| **Server** | Uvicorn | ASGI web server implementation |
| **LLM Provider** | Groq Cloud | Ultra-fast inference engine running `llama-3.3-70b-versatile` |
| **Orchestration** | LangChain / LangChain Community | Document loading, splitting, and RAG retrieval pipelines |
| **Text Splitter** | `RecursiveCharacterTextSplitter` | Chunks knowledge base documents (size: 500, overlap: 50) |
| **Embeddings** | `SentenceTransformer` (`all-MiniLM-L6-v2`) | High-density semantic vector embeddings |
| **Vector DB** | ChromaDB (`chromadb`) | Local persistent vector storage for company knowledge base |
| **Validation** | Pydantic | Strict request and response data schema validation |

---

## 📂 Project Structure

```text
OnBoarding_Buddy/
├── backend/                         # FastAPI Python Backend
│   ├── chroma_db/                   # Persistent ChromaDB vector index (auto-generated)
│   ├── main.py                      # FastAPI server endpoints & global state
│   ├── persona.py                   # Role/Seniority detection & task payload plans
│   ├── rag.py                       # Document loader, embeddings, and similarity search
│   └── .env                         # Backend API keys (GROQ_API_KEY)
│
├── frontend/                        # Next.js 16 / React 19 Frontend
│   ├── app/                         # App Router directory
│   │   ├── billing/page.jsx         # Billing & subscription overview
│   │   ├── chatbox/page.jsx         # AI chat interface with RAG
│   │   ├── checklist/page.jsx       # Interactive task checklist
│   │   ├── dashboard/page.jsx       # Analytics dashboard
│   │   ├── evaluation/page.jsx      # Developer skill matrix & radar chart
│   │   ├── help/page.jsx            # Help center & FAQ accordion
│   │   ├── login/page.jsx           # User sign-in page
│   │   ├── page.jsx                 # Product landing page
│   │   ├── profile/page.jsx         # User profile & tech stack management
│   │   ├── reports/page.jsx         # HR progress reports & export center
│   │   ├── repository/page.jsx      # Repository inspector & stack detector
│   │   ├── settings/page.jsx        # Account & application settings
│   │   ├── signup/page.jsx          # User onboarding registration
│   │   ├── team-settings/page.jsx   # Team member management & RBAC
│   │   ├── globals.css              # Theme tokens & global styles
│   │   └── layout.jsx               # Root application layout
│   ├── components/                  # Reusable UI & Widget components
│   │   ├── dashboard/               # KPI cards, charts, progress widgets
│   │   ├── layout/                  # Sidebar, TopNav, AppLayout wrapper
│   │   ├── ui/                      # shadcn/ui components (Buttons, Cards, Dialogs)
│   │   ├── theme-provider.jsx       # Dark/Light theme provider
│   │   └── theme-toggle.jsx         # Theme toggle button
│   ├── contexts/                    # React Contexts (auth-context.jsx)
│   ├── hooks/                       # Custom hooks (use-mobile, use-toast)
│   ├── lib/                         # API utilities (api.js) & CSS helpers (utils.js)
│   ├── public/                      # Static assets, diagrams, icons
│   └── package.json                 # Frontend dependencies & scripts
│
├── docs/                            # Enterprise Knowledge Base (RAG Source)
│   ├── architecture_documentation.md# System architecture, services, data flow
│   ├── company_overview.md          # Company mission, values, products (NovaByte)
│   ├── email_templates.md           # Welcome emails and manager notifications
│   ├── employee_personas.md         # Persona descriptions and expectations
│   ├── engineering_standards.md     # Code style, Git guidelines, PR standards
│   ├── onboarding_checklists.md     # Master task checklists by department
│   ├── onboarding_faq.md            # Frequently asked onboarding questions
│   ├── org_structure.md             # Leadership, squads, and reporting lines
│   ├── policies.md                  # Remote work, PTO, security policies
│   ├── setup_guides.md              # Local dev environment setup manuals
│   └── starter_tickets.md           # First good-issue tickets for new hires
│
├── convert.js                       # HTML to JSX conversion utility
└── README.md                        # Project documentation
```

---

## ⚙️ Installation & Setup

### Prerequisites

Ensure the following tools are installed on your machine:

| Tool | Minimum Version | Recommended | Download Link |
|---|---|---|---|
| **Node.js** | `v18.0.0+` | `v20.x` or `v22.x` | [nodejs.org](https://nodejs.org/) |
| **Python** | `3.10+` | `3.11.x` | [python.org](https://www.python.org/downloads/) |
| **npm** | `9.0.0+` | `10.x` | Bundled with Node.js |
| **Git** | `2.x` | Latest | [git-scm.com](https://git-scm.com/) |
| **Groq API Key** | — | Free tier supported | [console.groq.com](https://console.groq.com/) |

---

### 1. Clone Repository

```bash
git clone https://github.com/Prathamcoder3000/OnBoarding_Buddy.git
cd OnBoarding_Buddy
```

---

### 2. Backend Configuration

Open a terminal and navigate to the `backend/` directory:

```bash
cd backend

# Create a Python virtual environment
python -m venv venv

# Activate the virtual environment
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# Windows (Command Prompt):
.\venv\Scripts\activate.bat
# macOS / Linux:
source venv/bin/activate

# Install required Python packages
pip install fastapi uvicorn groq langchain langchain-community chromadb sentence-transformers python-dotenv langchain-text-splitters
```

#### Configure Environment Variables

Create a `.env` file in the `backend/` folder:

```env
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
```

> 🔑 Get your API key from the [Groq Console](https://console.groq.com/keys).

#### Start the Backend Server

```bash
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

- **API Root:** `http://127.0.0.1:8000`
- **Interactive Swagger Docs:** `http://127.0.0.1:8000/docs`
- **Alternative ReDoc:** `http://127.0.0.1:8000/redoc`

---

### 3. Frontend Configuration

Open a **separate terminal window** and navigate to the `frontend/` directory:

```bash
cd frontend

# Install node dependencies
npm install

# Start the Next.js development server
npm run dev
```

The application will launch on **http://localhost:3000**.

> 💡 *Optional:* If running the backend on a non-default host/port, create a `frontend/.env.local` file:
> ```env
> NEXT_PUBLIC_API_URL=http://localhost:8000
> ```

---

## 🔐 Demo Credentials

You can test the platform immediately using either of the pre-configured accounts (click **"Demo Account — click to fill"** on the login page):

| Role | Email | Password | Pre-loaded Context |
|---|---|---|---|
| **Senior Engineer (Admin)** | `admin@devsight.ai` | `devsight123` | Full dashboard access, pre-loaded metrics |
| **Lead Engineer** | `demo@company.com` | `password123` | Lead profile, repository insights |

*Alternatively, register a brand-new profile on the `/signup` page to experience dynamic persona and checklist generation.*

---

## 📡 API Documentation

Base URL: `http://127.0.0.1:8000`

### Summary Table

| Method | Endpoint | Description | Request Body | Response |
|---|---|---|---|---|
| `GET` | `/` | Health check | None | `{"message": "..."}` |
| `POST` | `/profile` | Initialize profile & generate personalized checklist | `ProfileData` | User profile, persona key, welcome message, tasks |
| `POST` | `/chat` | Conversational RAG assistant query | `ChatMessage` | `{"response": "..."}` |
| `GET` | `/checklist` | Get current onboarding tasks & progress % | None | Tasks array, completed count, total, percentage |
| `POST` | `/checklist/complete`| Mark a task ID as completed | `TaskUpdate` | Updated checklist state |
| `GET` | `/hr-report` | Generate comprehensive HR status report | None | Full audit report with timestamp & confidence score |
| `GET` | `/onboarding-summary`| Get concise progress snapshot | None | Progress fraction, next task title |

---

### Detailed Endpoint Specifications

#### 1. Save Profile & Generate Plan
`POST /profile`

```json
// Request Body
{
  "name": "Sarah Chen",
  "role": "Backend Developer",
  "experience": "Intern",
  "tech_stack": "Python, FastAPI, PostgreSQL"
}
```

```json
// Response (200 OK)
{
  "message": "Profile saved",
  "profile": {
    "name": "Sarah Chen",
    "role": "Backend Developer",
    "experience": "Intern",
    "tech_stack": "Python, FastAPI, PostgreSQL"
  },
  "persona": "backend_intern",
  "welcome_message": "Welcome! Since you're a Backend Intern, let's start with setting up your development environment and understanding our backend systems.",
  "checklist": [
    {"id": 1, "task": "Setup Node.js / Python development environment", "done": false},
    {"id": 2, "task": "Clone backend repositories", "done": false},
    {"id": 3, "task": "Run local backend server", "done": false},
    {"id": 4, "task": "Review backend architecture documentation", "done": false},
    {"id": 5, "task": "Read API engineering standards", "done": false},
    {"id": 6, "task": "Complete starter bug fix ticket", "done": false}
  ]
}
```

---

#### 2. Chat with RAG Assistant
`POST /chat`

```json
// Request Body
{
  "message": "How do I set up my local database and run migrations?"
}
```

```json
// Response (200 OK)
{
  "response": "To set up your local database for FlowEngine, follow these steps from our setup guide:\n\n1. Start the PostgreSQL Docker container:\n   ```bash\n   docker-compose up -d postgres\n   ```\n2. Copy the environment template:\n   ```bash\n   cp .env.example .env\n   ```\n3. Run Alembic migrations:\n   ```bash\n   alembic upgrade head\n   ```\n\nLet me know if you encounter any permission issues!"
}
```

---

#### 3. Mark Checklist Task Complete
`POST /checklist/complete`

```json
// Request Body
{
  "task_id": 1
}
```

```json
// Response (200 OK)
{
  "message": "Task marked complete",
  "checklist": [
    {"id": 1, "task": "Setup Node.js / Python development environment", "done": true},
    {"id": 2, "task": "Clone backend repositories", "done": false}
  ]
}
```

---

#### 4. Generate HR Telemetry Report
`GET /hr-report`

```json
// Response (200 OK)
{
  "employee_name": "Sarah Chen",
  "role": "Backend Developer",
  "experience": "Intern",
  "tech_stack": "Python, FastAPI, PostgreSQL",
  "completed_tasks": [
    "Setup Node.js / Python development environment"
  ],
  "pending_tasks": [
    "Clone backend repositories",
    "Run local backend server",
    "Review backend architecture documentation",
    "Read API engineering standards",
    "Complete starter bug fix ticket"
  ],
  "completion_timestamp": "20 September 2026 09:30 PM",
  "confidence_score": "16%",
  "status": "In Progress"
}
```

---

## 🧠 RAG & Persona Engine Deep Dive

### 1. Document Ingestion & Vector Search (`rag.py`)
1. **Document Loading**: Recursively parses all `.md` knowledge base files in `docs/`.
2. **Chunking**: Splits text using `RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)`.
3. **Embedding**: Transforms text into 384-dimensional dense vectors using HuggingFace's `all-MiniLM-L6-v2`.
4. **Vector Store**: Indexes vectors into `chroma_db/` for persistence across restarts.
5. **Retrieval**: On each query, executes cosine similarity search (`k=3`) and injects the context directly into the LLM system prompt.

### 2. Persona Detection (`persona.py`)
Roles and experience levels are normalized using keyword heuristics:
- **Role Keys**: `backend` (server, API), `frontend` (UI, React, Angular), `devops` (infrastructure, cloud, SRE).
- **Seniority Keys**: `intern` (trainee, fresher), `junior` (entry-level), `senior` (lead, principal).
- **Matrix Mapping**: Produces distinct onboarding plans (`backend_intern`, `backend_junior`, `backend_senior`, `frontend_intern`, `frontend_junior`, `frontend_senior`, `devops_intern`, `devops_senior`).

---

## 🔒 Authentication & Access Control

- **Client Session Persistence**: JWT-simulated tokens and user profiles are stored in `localStorage` and hydrated on initial mount.
- **Route Protection**: The `AuthProvider` route guard prevents unauthenticated access to dashboard routes (`/dashboard`, `/checklist`, `/reports`, etc.), redirecting unauthenticated users to `/login`.
- **Demo Mode**: Built-in fallback demo accounts allow zero-friction evaluation for judges, recruiters, and developers without database configuration.

---

## 🔧 Troubleshooting

| Issue | Cause | Solution |
|---|---|---|
| **PowerShell Script Execution Error** | Restricted execution policy for virtual environments | Run: `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` in PowerShell, then retry activating `venv`. |
| **Port 8000 in use** | Another service is using port 8000 | Run: `python -m uvicorn main:app --reload --port 8001` and update `frontend/lib/api.js` or `.env.local`. |
| **Port 3000 in use** | Another Next.js or React app is running | Next.js will automatically offer port `3001`. Confirm by pressing `Y`. |
| **Groq API Error 401** | Invalid or missing `GROQ_API_KEY` | Ensure `backend/.env` exists and contains a valid key from [console.groq.com](https://console.groq.com/). |
| **ChromaDB SQLite / Model Download Hang** | First run downloads `all-MiniLM-L6-v2` (~90MB) | Ensure internet connectivity is active during the very first backend startup. The model will be cached locally. |
| **CORS Errors in Browser Console** | Backend is not running or origin blocked | Verify backend is active on `http://127.0.0.1:8000` (`CORSMiddleware` is configured to allow `*`). |

---

## 🚀 Future Roadmap

- [ ] **Real Git Provider Integration**: Connect GitHub/GitLab OAuth to inspect live pull requests, commits, and assign starter issues automatically.
- [ ] **Slack & Discord Bot**: Bi-directional chatbot integration enabling developers to complete onboarding tasks directly in team channels.
- [ ] **Persistent Relational Database**: Transition in-memory state to PostgreSQL with Prisma ORM for enterprise multi-tenancy.
- [ ] **Interactive IDE Extension**: VS Code extension overlaying persona-aware onboarding tasks inside the code editor.
- [ ] **Automated CI/CD Sandbox Validation**: Automatically verify local environment setups by executing containerized test suites.

---

## 👥 Team & Acknowledgments

**Team CodeZilla**
- Built for the **Syrus 2026 Hackathon**
- **Problem Statement**: PS03 — Autonomous Developer Onboarding Agent (Track 1: Agentic AI)

---

## 👨‍💻 Developer

**Prathamesh Shelar**  
Computer Engineering Student | Full-Stack Developer | Mobile Application Developer

Built with passion and continuous learning. 🚀

---

## 📄 License

This project is developed for the **Syrus 2026 Hackathon**. Distributed under the [MIT License](https://opensource.org/licenses/MIT).
