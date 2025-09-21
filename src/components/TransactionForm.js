import React, { useState } from 'react';
import './TransactionForm.css';

export default function TransactionForm({ addTransaction }) {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc || !amount) return;

    addTransaction({
      desc,
      amount: parseFloat(amount),
    });

    setDesc('');
    setAmount('');
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-input"
        placeholder="Descrição"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="number"
        className="form-input"
        placeholder="Valor (ex: -15.50 para despesa)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button type="submit" className="form-button">
        Adicionar
      </button>
    </form>
  );
}