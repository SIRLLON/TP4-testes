import React from 'react';
import './Balance.css';

export default function Balance({ transactions }) {
  const total = transactions.reduce((acc, t) => acc + (Number(t.amount) || 0), 0);

  return (
    <div className="balance-container">
      <p className="balance-title">Saldo Total</p>
      <p className="balance-amount">R$ {total.toFixed(2)}</p>
    </div>
  );
}