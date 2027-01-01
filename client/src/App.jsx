import { useState, useEffect } from 'react';
import BarChart from './BarChart';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // sends a request to our server with the login token
  async function call(path, body) {
    const res = await fetch(API + path, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json();
    if (res.status === 401 && token) logout();
    if (!res.ok) throw new Error(data.error);
    return data;
  }

  function logout() {
    localStorage.removeItem('token');
    setToken('');
    setResult(null);
    setHistory([]);
  }

  async function login(type) {
    setError('');
    try {
      const data = await call(`/api/auth/${type}`, { email, password });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (token) call('/api/history').then(setHistory).catch(err => setError(err.message));
  }, [token]);

  async function ask() {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      setResult(await call('/api/ask', { question }));
      setHistory(await call('/api/history'));
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  if (!token) {
    return (
      <main>
        <h1>SQL Whisperer</h1>
        <input type="email" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password (6+ characters)" value={password}
          onChange={e => setPassword(e.target.value)} />
        <button onClick={() => login('login')}>Log in</button>{' '}
        <button onClick={() => login('register')}>Sign up</button>
        {error && <p>{error}</p>}
      </main>
    );
  }

  return (
    <main>
      <h1>SQL Whisperer</h1>
      <button onClick={logout}>Log out</button>
      <input value={question} onChange={e => setQuestion(e.target.value)}
        placeholder="Which product sold the most in March?" />
      <button onClick={ask} disabled={loading || !question}>
        {loading ? 'Thinking...' : 'Ask'}
      </button>

      {error && <p>{error}</p>}

      {result && (
        <>
          <p>{result.explanation}</p>
          {result.rows.length > 0 && <BarChart rows={result.rows} />}
          <pre>{result.sql}</pre>
          {result.rows.length === 0 ? <p>No results</p> : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>{Object.keys(result.rows[0]).map(key => <th key={key}>{key}</th>)}</tr>
                </thead>
                <tbody>
                  {result.rows.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((value, j) => <td key={j}>{value}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <h3>History</h3>
      {history.map(item => (
        <p key={item._id} onClick={() => setQuestion(item.question)}
          style={{ cursor: 'pointer' }}>{item.question}</p>
      ))}
    </main>
  );
}

export default App;