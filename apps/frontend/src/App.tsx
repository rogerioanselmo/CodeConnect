import { useEffect, useState } from 'react';

export function App() {
  const [status, setStatus] = useState('Conectando à API…');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then((data) => setStatus(data.status === 'ok' ? 'API conectada' : 'API indisponível'))
      .catch(() => setStatus('API indisponível'));
  }, []);

  return (
    <main>
      <h1>Code<span>Connect</span></h1>
      <p role="status">{status}</p>
    </main>
  );
}
