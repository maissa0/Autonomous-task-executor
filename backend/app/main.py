from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import GoalRequest

app = FastAPI(title="Autonomous Task Executor")

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Backend is alive!"}

@app.post("/execute-goal")
async def execute_goal(request: GoalRequest):
    return {
        "status": "success",
        "goal_received": request.goal,
        "message": "Agent will process this soon"
    }