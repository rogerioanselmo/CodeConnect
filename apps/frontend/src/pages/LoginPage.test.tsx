import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { LoginPage } from './LoginPage';

test('links to the registration page', () => {
  render(<LoginPage />);
  expect(screen.getByRole('link', { name: 'Crie seu cadastro!' })).toHaveAttribute('href', '/cadastro');
});

test('requires credentials before submitting', async () => {
  render(<LoginPage />);
  await userEvent.click(screen.getByRole('button', { name: 'Login' }));
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('masks the password', () => {
  render(<LoginPage />);
  expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password');
});
