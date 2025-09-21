import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './Login';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Página de Login', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test('deve renderizar o formulário de login corretamente', () => {
    render(<Login />, { wrapper: BrowserRouter });

    expect(screen.getByText('FinanSmart')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Usuário')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Senha')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument();
  });

  test('deve atualizar os campos de input quando o usuário digita', () => {
    render(<Login />, { wrapper: BrowserRouter });

    const userInput = screen.getByPlaceholderText('Usuário');
    const passwordInput = screen.getByPlaceholderText('Senha');

    fireEvent.change(userInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(userInput.value).toBe('testuser');
    expect(passwordInput.value).toBe('password123');
  });

  test('deve navegar para /dashboard ao clicar em Entrar', () => {
    render(<Login />, { wrapper: BrowserRouter });

    const loginButton = screen.getByRole('button', { name: /entrar/i });
    fireEvent.click(loginButton);

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });
});