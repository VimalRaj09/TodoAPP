import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import LoginPage from './pages/LoginPage';
import TodoPage from './pages/TodoPage';

const API = axios.create({
  baseURL: 'http://localhost:3000/api',
});

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="app">
      {user ? (
        <TodoPage user={user} onLogout={handleLogout} API={API} />
      ) : (
        <LoginPage onLogin={handleLogin} API={API} />
      )}
    </div>
  );
}

export default App;
