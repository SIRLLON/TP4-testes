import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./pages/Login', () => () => <div>Página de Login</div>);
jest.mock('./pages/Dashboard', () => () => <div>Página de Dashboard</div>);
jest.mock('./pages/Reports', () => () => <div>Página de Relatórios</div>);

describe('Componente App', () => {
  test('deve renderizar a página de login e o rodapé na rota inicial', () => {
    render(<App />);
    
    expect(screen.getByText('Página de Login')).toBeInTheDocument();
    expect(screen.getByText('TP4 - React Web')).toBeInTheDocument();
  });
});