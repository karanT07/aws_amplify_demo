import React, { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  // Note: Vite exposes env vars that start with VITE_ via import.meta.env
  const apiUrl = import.meta.env.VITE_API_URL || 'Not set'
  return (
    <div className="app">
      <header>
        <h1>Vite + React on AWS Amplify</h1>
        <p>Example env value: <code>{apiUrl}</code></p>
        <button onClick={() => setCount(c => c + 1)}>Clicked {count} times</button>
      </header>
    </div>
  )
}
