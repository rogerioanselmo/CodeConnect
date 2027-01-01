import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test.each([
  ['/', 'Login'],
  ['/login', 'Login'],
  ['/cadastro', 'Cadastro'],
  ['/cadastro/', 'Cadastro'],
  ['/missing', 'Página não encontrada'],
])('renders the correct page at %s', (path, title) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
});
