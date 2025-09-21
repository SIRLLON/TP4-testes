import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';

export default function App() {
  const [userTransactions, setUserTransactions] = useState([]);

  const addTransaction = (t) => {
    setUserTransactions(prev => [...prev, t]);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  transactions={userTransactions}
                  addTransaction={addTransaction}
                />
              }
            />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>TP4 - React Web</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}