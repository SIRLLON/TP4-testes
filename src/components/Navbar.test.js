import React from 'react';
import { render, screen } from '@testing-library/react';
import Navbar from './Navbar';

describe('Componente Navbar', () => {
  test('deve renderizar o título corretamente', () => {
    render(<Navbar title="Meu App" />);
    expect(screen.getByText('Meu App')).toBeInTheDocument();
  });
});