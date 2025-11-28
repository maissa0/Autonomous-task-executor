import axios from 'axios'
import type { GoalRequest, GoalResponse } from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api', // works both in dev and prod
})

export const submitGoal = async (data: GoalRequest): Promise<GoalResponse> => {
  const response = await api.post('/execute-goal', data)
  return response.data
}