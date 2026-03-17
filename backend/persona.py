# Persona detection logic
# Maps role + experience + tech_stack to a specific onboarding plan

ONBOARDING_PLANS = {
    "backend_intern": {
        "tasks": [
            {"id": 1, "task": "Setup Node.js / Python development environment", "done": False},
            {"id": 2, "task": "Clone backend repositories", "done": False},
            {"id": 3, "task": "Run local backend server", "done": False},
            {"id": 4, "task": "Review backend architecture documentation", "done": False},
            {"id": 5, "task": "Read API engineering standards", "done": False},
            {"id": 6, "task": "Complete starter bug fix ticket", "done": False},
        ],
        "welcome_message": "Welcome! Since you're a Backend Intern, let's start with setting up your development environment and understanding our backend systems."
    },

    "backend_junior": {
        "tasks": [
            {"id": 1, "task": "Setup development environment", "done": False},
            {"id": 2, "task": "Clone all backend repositories", "done": False},
            {"id": 3, "task": "Run and test all backend services locally", "done": False},
            {"id": 4, "task": "Review system architecture documentation", "done": False},
            {"id": 5, "task": "Read API standards and coding guidelines", "done": False},
            {"id": 6, "task": "Review existing PR history", "done": False},
            {"id": 7, "task": "Complete assigned starter ticket", "done": False},
        ],
        "welcome_message": "Welcome! As a Junior Backend Engineer, you'll be diving into our backend systems. Let's get you set up and productive quickly."
    },

    "backend_senior": {
        "tasks": [
            {"id": 1, "task": "Review overall system architecture", "done": False},
            {"id": 2, "task": "Understand microservices and service boundaries", "done": False},
            {"id": 3, "task": "Review engineering standards and PR guidelines", "done": False},
            {"id": 4, "task": "Meet with team lead for context", "done": False},
            {"id": 5, "task": "Review deployment and CI/CD pipeline", "done": False},
            {"id": 6, "task": "Complete first meaningful ticket", "done": False},
        ],
        "welcome_message": "Welcome! As a Senior Backend Engineer, we'll focus on architecture understanding and getting you into the workflow quickly."
    },

    "frontend_intern": {
        "tasks": [
            {"id": 1, "task": "Setup Node.js and frontend development environment", "done": False},
            {"id": 2, "task": "Clone frontend repository", "done": False},
            {"id": 3, "task": "Run frontend app locally", "done": False},
            {"id": 4, "task": "Review frontend architecture and component structure", "done": False},
            {"id": 5, "task": "Understand design system and UI components", "done": False},
            {"id": 6, "task": "Complete starter UI bug fix", "done": False},
        ],
        "welcome_message": "Welcome! As a Frontend Intern, let's start by getting the app running locally and understanding our UI architecture."
    },

    "frontend_junior": {
        "tasks": [
            {"id": 1, "task": "Setup frontend development environment", "done": False},
            {"id": 2, "task": "Clone and run frontend repositories", "done": False},
            {"id": 3, "task": "Review frontend architecture documentation", "done": False},
            {"id": 4, "task": "Understand design system", "done": False},
            {"id": 5, "task": "Review PR and code review guidelines", "done": False},
            {"id": 6, "task": "Complete assigned frontend ticket", "done": False},
        ],
        "welcome_message": "Welcome! As a Junior Frontend Engineer, let's get you familiar with our frontend systems and workflow."
    },

    "frontend_senior": {
        "tasks": [
            {"id": 1, "task": "Review frontend architecture", "done": False},
            {"id": 2, "task": "Understand design system and component library", "done": False},
            {"id": 3, "task": "Review deployment and CI/CD pipeline", "done": False},
            {"id": 4, "task": "Review PR guidelines and branching strategy", "done": False},
            {"id": 5, "task": "Complete first feature ticket", "done": False},
        ],
        "welcome_message": "Welcome! As a Senior Frontend Engineer, we'll focus on architecture and getting you into the development workflow quickly."
    },

    "devops_intern": {
        "tasks": [
            {"id": 1, "task": "Setup local development environment with Docker", "done": False},
            {"id": 2, "task": "Review infrastructure documentation", "done": False},
            {"id": 3, "task": "Understand CI/CD pipeline", "done": False},
            {"id": 4, "task": "Review deployment processes", "done": False},
            {"id": 5, "task": "Complete starter DevOps task", "done": False},
        ],
        "welcome_message": "Welcome! As a DevOps Intern, let's start with understanding our infrastructure and deployment systems."
    },

    "devops_senior": {
        "tasks": [
            {"id": 1, "task": "Review complete infrastructure architecture", "done": False},
            {"id": 2, "task": "Understand all deployment pipelines", "done": False},
            {"id": 3, "task": "Review monitoring and alerting systems", "done": False},
            {"id": 4, "task": "Meet with infrastructure team lead", "done": False},
            {"id": 5, "task": "Complete first infrastructure improvement task", "done": False},
        ],
        "welcome_message": "Welcome! As a Senior DevOps Engineer, let's get you familiar with our complete infrastructure setup."
    },

    "default": {
        "tasks": [
            {"id": 1, "task": "Setup development environment", "done": False},
            {"id": 2, "task": "Clone repositories", "done": False},
            {"id": 3, "task": "Review company documentation", "done": False},
            {"id": 4, "task": "Read engineering standards", "done": False},
            {"id": 5, "task": "Complete starter task", "done": False},
        ],
        "welcome_message": "Welcome to the team! Let's get you onboarded step by step."
    }
}


def get_persona_key(role: str, experience: str) -> str:
    role = role.lower().strip()
    experience = experience.lower().strip()

    # Normalize role
    if any(word in role for word in ["backend", "back-end", "back end", "server"]):
        role_key = "backend"
    elif any(word in role for word in ["frontend", "front-end", "front end", "ui", "react", "angular"]):
        role_key = "frontend"
    elif any(word in role for word in ["devops", "dev-ops", "infrastructure", "cloud", "sre"]):
        role_key = "devops"
    else:
        role_key = "backend"  # default

    # Normalize experience
    if any(word in experience for word in ["intern", "trainee", "fresher"]):
        exp_key = "intern"
    elif any(word in experience for word in ["junior", "jr", "entry"]):
        exp_key = "junior"
    elif any(word in experience for word in ["senior", "sr", "lead", "principal"]):
        exp_key = "senior"
    else:
        exp_key = "junior"  # default

    key = f"{role_key}_{exp_key}"

    # Return plan if exists, else default
    if key in ONBOARDING_PLANS:
        return key
    return "default"


def get_onboarding_plan(role: str, experience: str):
    key = get_persona_key(role, experience)
    import copy
    return copy.deepcopy(ONBOARDING_PLANS[key])