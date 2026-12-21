import React from 'react';
import { createRoot } from 'react-dom/client';
import Login from './components/Login.jsx';
import Success from './components/Success.jsx';
import './style.css';

function App() {
  const [done, setDone] = React.useState(false);
  return done ? <Success /> : <Login onSuccess={() => setDone(true)} />;
}

createRoot(document.getElementById('root')).render(<App />);
