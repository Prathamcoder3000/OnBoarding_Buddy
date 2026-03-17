# 🚀 PS03 - Autonomous Developer Onboarding Agent (Track 1 - Agentic AI)

# Team name: CodeZilla

> **PS03 - Syrus 2026 Hackathon**
>
> An AI-powered developer onboarding platform that guides new engineers through company onboarding using a chat-based interface, RAG-based knowledge retrieval, and automated HR reporting.

---

## 📌 Problem Statement

New developers joining a company face a steep onboarding curve — scattered documentation, unclear setup steps, and no personalized guidance. HR teams lack visibility into onboarding progress, and managers have no easy way to verify that a new hire is truly up to speed.

**Syrus Onboarding Agent** solves this by providing:

- A **conversational AI assistant** that answers onboarding questions using actual company documentation (RAG).
- **Persona-aware onboarding checklists** that adapt based on the developer's role (Frontend / Backend / DevOps) and experience level (Intern / Junior / Senior).
- **Automated HR reports** with real-time completion tracking, confidence scores, and timestamps.

---

## 🎥 Project Demo & Presentation

- **[Video Demo Prototype](https://www.youtube.com/watch?v=VekpyVRrZdw)**
- **[Pitch Deck / Presentation](https://www.canva.com/design/DAHD5ZO1R48/-KVwT2lAqVsrFbRLy9148w/edit?utm_content=DAHD5ZO1R48&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton)**

---

## 🏗️ Architecture Overview

![System Architecture](./frontend/public/System%20Architecture.png)

### Technology Stack

![Technology Stack](./frontend/public/TechStack.png)

| Layer    | Tech Stack                                                           |
| -------- | -------------------------------------------------------------------- |
| Frontend | Next.js (App Router), React 19, Tailwind CSS 4, shadcn/ui, Recharts  |
| Backend  | Python, FastAPI, Groq (Llama 3.3 70B), LangChain, ChromaDB           |
| AI/RAG   | Sentence Transformers embeddings, ChromaDB vector store              |
| Docs     | Markdown knowledge base (company policies, setup guides, FAQs, etc.) |

---

## 🔄 AI Onboarding Workflow

![AI Agent Workflow](./frontend/public/AI%20agent%20workflow%20.jpeg)

---

## 📂 Project Structure

```
Syrus-Onboarding-Agent/
├── backend/
│   ├── main.py              # FastAPI server — all API endpoints
│   ├── rag.py               # ChromaDB vector store — document loading & search
│   ├── persona.py           # Role/experience detection & onboarding plan generation
│   ├── .env                 # API keys (create manually, NOT pushed to git)
│   └── chroma_db/           # Auto-generated vector database (do not delete)
│
├── frontend/
│   ├── app/                 # Next.js App Router pages
│   │   ├── dashboard/       # Main analytics overview
│   │   ├── chatbox/         # AI chat assistant page
│   │   ├── checklist/       # Onboarding task manager
│   │   ├── evaluation/      # Developer skill assessment
│   │   ├── reports/         # HR & management reports
│   │   ├── repository/      # Codebase analysis engine
│   │   ├── profile/         # User profile & statistics
│   │   ├── team-settings/   # Team management
│   │   ├── login/           # Authentication
│   │   └── signup/          # Registration
│   ├── components/          # Reusable UI components (shadcn/ui, dashboard widgets)
│   ├── contexts/            # React Context providers (auth, theme)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── styles/              # Global CSS
│   └── public/              # Static assets
│
├── docs/                    # Company knowledge base (ingested by RAG)
│   ├── setup_guides.md
│   ├── engineering_standards.md
│   ├── architecture_documentation.md
│   ├── company_overview.md
│   ├── policies.md
│   ├── org_structure.md
│   ├── onboarding_faq.md
│   ├── onboarding_checklists.md
│   ├── employee_personas.md
│   ├── starter_tickets.md
│   └── email_templates.md
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

| Tool    | Version | Link                              |
| ------- | ------- | --------------------------------- |
| Node.js | >= 18   | https://nodejs.org/               |
| Python  | >= 3.10 | https://www.python.org/downloads/ |
| npm     | >= 9    | Comes with Node.js                |
| Git     | Latest  | https://git-scm.com/downloads     |

### 1. Clone the Repository

```bash
git clone https://github.com/CMPN-CODECELL/Syrus2026_CodeZilla.git
cd Syrus-Onboarding-Agent
```

---

### 2. Backend Setup (Python / FastAPI)

```bash
# Navigate to backend
cd backend

# Create a virtual environment
python -m venv venv

# Activate virtual environment
# Windows (PowerShell):
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn groq langchain langchain-community chromadb sentence-transformers python-dotenv langchain-text-splitters
```

#### Configure Environment Variables

Create a `.env` file inside the `backend/` folder:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> Get a free API key from [Groq Console](https://console.groq.com/).

#### Run the Backend Server

```bash
python -m uvicorn main:app --reload
```

The server will start at **http://127.0.0.1:8000**. Verify by visiting:

- Root: `http://127.0.0.1:8000` → `{"message": "Onboarding Agent Running"}`
- Docs: `http://127.0.0.1:8000/docs` → Interactive Swagger UI

---

### 3. Frontend Setup (Next.js)

Open a **new terminal window** (keep the backend running):

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start at **http://localhost:3000**.

---

## 🔌 API Reference

Base URL: `http://127.0.0.1:8000`

| Endpoint              | Method | Description                              |
| --------------------- | ------ | ---------------------------------------- |
| `/`                   | GET    | Health check — verify server is running  |
| `/profile`            | POST   | Save developer profile & get a checklist |
| `/chat`               | POST   | Chat with the AI onboarding assistant    |
| `/checklist`          | GET    | Retrieve current checklist with progress |
| `/checklist/complete` | POST   | Mark a specific task as completed        |
| `/hr-report`          | GET    | Generate full HR onboarding report       |
| `/onboarding-summary` | GET    | Get a quick progress summary snapshot    |

### Example — Save Profile (call this first)

```bash
POST /profile
Content-Type: application/json

{
  "name": "Riya Sharma",
  "role": "Backend",
  "experience": "Intern",
  "tech_stack": "Node.js"
}
```

### Example — Chat with the Agent

```bash
POST /chat
Content-Type: application/json

{
  "message": "How do I setup my development environment?"
}
```

---

## 🧩 Key Features

| Feature                 | Description                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| 🤖 AI Chat Assistant    | Context-aware chatbot powered by Groq (Llama 3.3 70B) with company documentation RAG     |
| 📊 Dynamic Dashboard    | Real-time KPI cards, charts, and analytics for onboarding progress                       |
| ✅ Smart Checklist      | Persona-aware onboarding tasks that adapt to role & experience level                     |
| 🔍 Repository Analysis  | Automated codebase inspection detecting tech stacks, file structures, and code metrics   |
| 🏆 Developer Evaluation | Skill assessments mapping developer expertise against repository requirements            |
| 📋 HR Reports           | Automated reports with completion %, confidence scores, and timestamps                   |
| 👥 Team Management      | Member invitations, role assignments (Admin / Developer / Viewer), and activity auditing |
| 🌓 Dark / Light Mode    | Full theme support with persistent user preferences                                      |
| 🔒 Authentication       | Login & signup flow with role-based dashboard protection                                 |

---

## 🔧 Troubleshooting

| Problem                         | Solution                                                                      |
| ------------------------------- | ----------------------------------------------------------------------------- |
| `venv` won't activate (Windows) | Run `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` then retry          |
| Port 8000 already in use        | Use `python -m uvicorn main:app --reload --port 8001`                         |
| Module not found (Python)       | Ensure `(venv)` is visible in terminal, then re-run the `pip install` command |
| Frontend build errors           | Delete `node_modules` and `package-lock.json`, then run `npm install` again   |

---

## ⚠️ Important Notes

- Always call `/profile` **before** using `/chat` or `/hr-report`.
- Server data resets on restart (in-memory storage — by design for hackathon).
- **Never push** the `.env` file to GitHub.
- The `chroma_db/` folder is auto-generated on first run — do not delete manually.

---

## 👥 Team

**Team CodeZilla** — Syrus 2026 Hackathon

---

## 📄 License

This project was built for the **Syrus 2026 Hackathon (PS03)**.
