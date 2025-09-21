import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from './Dashboard';

jest.mock('../components/Balance', () => ({ transactions }) => (
  <div>Balance transactions:{transactions.length}</div>
));

jest.mock('../components/TransactionForm', () => ({ addTransaction }) => (
  <div>TransactionForm addTransaction:{typeof addTransaction}</div>
));

jest.mock('../components/TransactionList', () => ({ transactions }) => (
  <div>TransactionList transactions:{transactions.length}</div>
));

describe('Página Dashboard', () => {
  test('deve renderizar o layout e os componentes filhos com as props corretas', () => {
    const mockTransactions = [
      { id: 1, desc: 'Salário', amount: 5000 },
      { id: 2, desc: 'Aluguel', amount: -1500 },
    ];
    const mockAddTransaction = jest.fn();

    render(
      <Dashboard
        transactions={mockTransactions}
        addTransaction={mockAddTransaction}
      />,
      { wrapper: BrowserRouter }
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    
    const reportsLink = screen.getByRole('link', { name: /ir para relatórios/i });
    expect(reportsLink).toBeInTheDocument();
    expect(reportsLink).toHaveAttribute('href', '/reports');

    expect(screen.getByText('Balance transactions:2')).toBeInTheDocument();
    expect(screen.getByText('TransactionForm addTransaction:function')).toBeInTheDocument();
    expect(screen.getByText('TransactionList transactions:2')).toBeInTheDocument();
  });
});