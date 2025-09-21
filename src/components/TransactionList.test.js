import React from 'react';
import { render, screen } from '@testing-library/react';
import TransactionList from './TransactionList';

describe('Componente TransactionList', () => {
  test('deve exibir mensagem de lista vazia', () => {
    render(<TransactionList transactions={[]} />);
    expect(screen.getByText('Nenhuma transação')).toBeInTheDocument();
  });

  test('deve renderizar uma lista de transações', () => {
    const mockTransactions = [
      { desc: 'Salário', amount: 5000 },
      { desc: 'Aluguel', amount: -1500.5 },
    ];
    render(<TransactionList transactions={mockTransactions} />);

    expect(screen.getByText('Salário')).toBeInTheDocument();
    expect(screen.getByText('R$ 5000.00')).toBeInTheDocument();
    expect(screen.getByText('Aluguel')).toBeInTheDocument();
    expect(screen.getByText('R$ -1500.50')).toBeInTheDocument();

    expect(screen.queryByText('Nenhuma transação')).toBeNull();
  });
});