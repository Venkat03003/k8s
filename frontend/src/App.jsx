import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => setError(err.message))
  }, [])

  return (
    <div className="card">
      <h1>Kubernetes Mastery</h1>
      
      <div className="status-box">
        <h2>Backend Status:</h2>
        {error && <p className="error">Error: {error}</p>}
        {data ? (
          <div className="success">
            <p><strong>Status:</strong> {data.status}</p>
            <p><strong>Message:</strong> {data.message}</p>
            <p><strong>Pod Hostname:</strong> {data.hostname}</p>
          </div>
        ) : (
          !error && <p>Loading...</p>
        )}
      </div>
    </div>
  )
}

export default App
