import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TransactionForm from './TransactionForm';

describe('Componente TransactionForm', () => {
  const mockAddTransaction = jest.fn();

  beforeEach(() => {
    mockAddTransaction.mockClear();
  });

  test('deve chamar addTransaction com os dados corretos e limpar os campos', () => {
    render(<TransactionForm addTransaction={mockAddTransaction} />);

    const descInput = screen.getByPlaceholderText('Descrição');
    const amountInput = screen.getByPlaceholderText(/Valor/i);
    const submitButton = screen.getByRole('button', { name: /Adicionar/i });

    fireEvent.change(descInput, { target: { value: 'Café' } });
    fireEvent.change(amountInput, { target: { value: '-4.50' } });
    fireEvent.click(submitButton);

    expect(mockAddTransaction).toHaveBeenCalledTimes(1);
    expect(mockAddTransaction).toHaveBeenCalledWith({
      desc: 'Café',
      amount: -4.5,
    });

    expect(descInput.value).toBe('');
    expect(amountInput.value).toBe('');
  });

  test('não deve chamar addTransaction se os campos estiverem vazios', () => {
    render(<TransactionForm addTransaction={mockAddTransaction} />);
    const submitButton = screen.getByRole('button', { name: /Adicionar/i });
    fireEvent.click(submitButton);
    expect(mockAddTransaction).not.toHaveBeenCalled();
  });
});