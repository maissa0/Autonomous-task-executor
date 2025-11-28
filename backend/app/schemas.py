from pydantic import BaseModel

class GoalRequest(BaseModel):
    goal: str
    user_id: str = "demo"