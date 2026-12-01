import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [result, setResult] = useState('Waiting for request');
  async function check() {
    try {
      setResult('Checking…');
      const response = await fetch('/api/message?name=Gregale', {
        headers: { Accept: 'application/json' },
        redirect: 'error',
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error(`Unexpected API response (HTTP ${response.status})`);
      }
      const data = await response.json();
      setResult(`${data.message} (${data.revision})`);
    } catch (error) {
      setResult(error.message);
    }
  }
  return (
    <main>
      <h1>React + FastAPI on one domain</h1>
      <p>This React page calls FastAPI through a relative URL.</p>
      <button onClick={check}>Check API</button>
      <p role="status">{result}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
