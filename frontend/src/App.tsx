import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState<number | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [incrementing, setIncrementing] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const API_URL = 'http://localhost:3001/api/likes'

  // Fetch initial count
  useEffect(() => {
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch count')
        return res.json()
      })
      .then(data => {
        setCount(data.count)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const handleLike = () => {
    setIncrementing(true)
    setError(null)

    fetch(`${API_URL}/increment`, { method: 'POST' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to increment count')
        return res.json()
      })
      .then(data => {
        setCount(data.count)
        setIncrementing(false)
      })
      .catch(err => {
        setError(err.message)
        setIncrementing(false)
      })
  }

  return (
    <div className="container">
      <h1>Global Like Counter</h1>
      
      {error && <p className="error-message">{error}</p>}
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="counter-box">
          <p>
            Total Likes: <span id="like-count">{count}</span>
          </p>
          <button
            id="like-button"
            onClick={handleLike}
            disabled={incrementing}
          >
            {incrementing ? 'Loading...' : 'Like'}
          </button>
        </div>
      )}
    </div>
  )
}

export default App
