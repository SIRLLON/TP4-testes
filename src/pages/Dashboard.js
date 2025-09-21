import React from 'react';
import { Link } from 'react-router-dom';
import Balance from '../components/Balance';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import './Dashboard.css';

export default function Dashboard({ transactions, addTransaction }) {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <Link to="/reports" className="dashboard-btn">
          Ir para Relatórios
        </Link>
      </header>

      <Balance transactions={transactions} />
      <TransactionForm addTransaction={addTransaction} />
      <TransactionList transactions={transactions} />
    </div>
  );
}