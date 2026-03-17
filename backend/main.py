import os
import copy
from groq import Groq
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from datetime import datetime
from rag import create_vector_store, load_vector_store, search_docs
from persona import get_onboarding_plan, get_persona_key

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load or create vector store on startup
if not os.path.exists("chroma_db"):
    db = create_vector_store()
else:
    db = load_vector_store()

# Global state
user_profile = {}
checklist_state = {"tasks": []}
conversation_history = []


class ChatMessage(BaseModel):
    message: str

class ProfileData(BaseModel):
    name: str
    role: str
    experience: str
    tech_stack: str

class TaskUpdate(BaseModel):
    task_id: int


@app.get("/")
def home():
    return {"message": "Onboarding Agent Running"}


@app.post("/profile")
def set_profile(profile: ProfileData):
    global checklist_state, conversation_history

    # Save profile
    user_profile.update({
        "name": profile.name,
        "role": profile.role,
        "experience": profile.experience,
        "tech_stack": profile.tech_stack
    })

    # Generate personalized checklist based on role + experience
    plan = get_onboarding_plan(profile.role, profile.experience)
    checklist_state["tasks"] = plan["tasks"]

    # Reset conversation history
    conversation_history = []

    # Generate welcome message
    persona_key = get_persona_key(profile.role, profile.experience)
    welcome = plan["welcome_message"]

    return {
        "message": "Profile saved",
        "profile": user_profile,
        "persona": persona_key,
        "welcome_message": welcome,
        "checklist": checklist_state["tasks"]
    }


@app.post("/chat")
def chat(data: ChatMessage):
    global conversation_history

    # Search relevant docs
    context = search_docs(data.message, db)

    # Build system prompt with persona awareness
    system_prompt = f"""You are an intelligent developer onboarding assistant for a software company.

The new employee profile is:
Name: {user_profile.get('name', 'Developer')}
Role: {user_profile.get('role', 'Software Engineer')}
Experience Level: {user_profile.get('experience', 'Junior')}
Tech Stack: {user_profile.get('tech_stack', 'Python')}

Their current onboarding checklist:
{checklist_state['tasks']}

Use the following company documentation to answer questions:
{context}

Rules:
- Always personalize responses based on their role and experience level
- Reference documentation when answering setup questions
- Guide them step by step
- Keep responses clear and concise
- If they complete a task, acknowledge it and guide to next task
- For seniors, be more technical. For interns, be more detailed and supportive."""

    # Add user message to history
    conversation_history.append({
        "role": "user",
        "content": data.message
    })

    # Keep last 10 messages only
    recent_history = conversation_history[-10:]

    # Call Groq
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": system_prompt},
            *recent_history
        ]
    )

    reply = response.choices[0].message.content

    # Add assistant reply to history
    conversation_history.append({
        "role": "assistant",
        "content": reply
    })

    return {"response": reply}


@app.get("/checklist")
def get_checklist():
    tasks = checklist_state.get("tasks", [])
    completed = sum(1 for t in tasks if t["done"])
    total = len(tasks)
    percentage = int((completed / total) * 100) if total > 0 else 0

    return {
        "tasks": tasks,
        "completed": completed,
        "total": total,
        "percentage": percentage,
        "status": "Completed" if completed == total and total > 0 else "In Progress"
    }


@app.post("/checklist/complete")
def complete_task(data: TaskUpdate):
    for task in checklist_state["tasks"]:
        if task["id"] == data.task_id:
            task["done"] = True
    return {
        "message": "Task marked complete",
        "checklist": checklist_state["tasks"]
    }


@app.get("/hr-report")
def generate_hr_report():
    tasks = checklist_state.get("tasks", [])
    completed_tasks = [t["task"] for t in tasks if t["done"]]
    pending_tasks = [t["task"] for t in tasks if not t["done"]]
    timestamp = datetime.now().strftime("%d %B %Y %I:%M %p")

    total = len(tasks)
    completed = len(completed_tasks)
    confidence = int((completed / total) * 100) if total > 0 else 0

    report = {
        "employee_name": user_profile.get("name", "Unknown"),
        "role": user_profile.get("role", "Unknown"),
        "experience": user_profile.get("experience", "Unknown"),
        "tech_stack": user_profile.get("tech_stack", "Unknown"),
        "completed_tasks": completed_tasks,
        "pending_tasks": pending_tasks,
        "completion_timestamp": timestamp,
        "confidence_score": f"{confidence}%",
        "status": "Completed" if not pending_tasks else "In Progress"
    }

    return report


@app.get("/onboarding-summary")
def get_onboarding_summary():
    persona_key = get_persona_key(
        user_profile.get("role", ""),
        user_profile.get("experience", "")
    )
    tasks = checklist_state.get("tasks", [])
    completed = sum(1 for t in tasks if t["done"])
    total = len(tasks)

    return {
        "employee": user_profile,
        "persona": persona_key,
        "progress": f"{completed}/{total} tasks completed",
        "percentage": int((completed / total) * 100) if total > 0 else 0,
        "next_task": next((t["task"] for t in tasks if not t["done"]), "All tasks completed!")
    }
# ```

# ---

# ## Step 3 — Restart Server
# ```
# python -m uvicorn main:app --reload