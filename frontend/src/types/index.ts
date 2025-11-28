export interface GoalRequest {
  goal: string
  user_id: string
}

export interface GoalResponse {
  status: string
  results: Record<string, any>
}