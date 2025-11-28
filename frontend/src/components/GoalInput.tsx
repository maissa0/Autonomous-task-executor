import { useState } from 'react'
import { submitGoal } from '../services/api'

export default function GoalInput() {
  const [goal, setGoal] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!goal.trim()) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const data = await submitGoal({ goal, user_id: 'demo-user-123' })
      setResult(data)
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Autonomous Task Executor</h1>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="e.g. Create a marketing plan for my cosmetic store and post it on Instagram"
          className="flex-1 px-4 py-3 border rounded-lg text-lg"
          disabled={loading}
        />
        <button
          onClick={handleSubmit}
          disabled={loading || !goal.trim()}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Working…' : 'Execute'}
        </button>
      </div>

      {error && <div className="text-red-600 bg-red-50 p-4 rounded">{error}</div>}

      {result && (
        <div className="mt-8 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Result</h2>
          <pre className="whitespace-pre-wrap text-sm">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}