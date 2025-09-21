import React from 'react';
import './TransactionList.css';

export default function TransactionList({ transactions }) {
  return (
    <div className="list-container">
      <h2 className="list-title">Transações</h2>
      {transactions.length === 0 ? (
        <p className="list-empty-message">Nenhuma transação</p>
      ) : (
        <ul className="list">
          {transactions.map((item, index) => (
            <li key={index} className="list-item">
              <span>{item.desc}</span>
              <span>R$ {Number(item.amount).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}