import React from 'react';
import { render, screen } from '@testing-library/react';
import Balance from './Balance';

describe('Componente Balance', () => {
  test('deve renderizar o saldo total para transações positivas e negativas', () => {
    const mockTransactions = [
      { amount: 1000.5 },
      { amount: -250 },
      { amount: '50.25' },
    ];
    render(<Balance transactions={mockTransactions} />);

    expect(screen.getByText('Saldo Total')).toBeInTheDocument();
    expect(screen.getByText('R$ 800.75')).toBeInTheDocument();
  });

  test('deve renderizar R$ 0.00 para uma lista de transações vazia', () => {
    render(<Balance transactions={[]} />);

    expect(screen.getByText('R$ 0.00')).toBeInTheDocument();
  });

  test('deve ignorar valores de transação inválidos ou ausentes', () => {
    const mockTransactions = [
      { amount: 500 },
      { amount: 'abc' },
      {},
      { amount: -100 },
    ];
    render(<Balance transactions={mockTransactions} />);

    expect(screen.getByText('R$ 400.00')).toBeInTheDocument();
  });
});