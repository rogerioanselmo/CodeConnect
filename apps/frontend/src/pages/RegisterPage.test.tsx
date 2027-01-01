import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { RegisterPage } from './RegisterPage';

test('links back to login', () => {
  render(<RegisterPage />);
  expect(screen.getByRole('link', { name: 'Faça seu login!' })).toHaveAttribute('href', '/login');
});

test('rejects an invalid email address', async () => {
  render(<RegisterPage />);
  await userEvent.type(screen.getByLabelText('Nome'), 'Developer');
  await userEvent.type(screen.getByLabelText('Email'), 'invalid-email');
  await userEvent.type(screen.getByLabelText('Senha'), 'example-password');
  await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }));
  expect(screen.getByLabelText('Email')).toBeInvalid();
});

test('handles submission of a complete registration form', async () => {
  render(<RegisterPage />);
  await userEvent.type(screen.getByLabelText('Nome'), 'Developer');
  await userEvent.type(screen.getByLabelText('Email'), 'developer@example.com');
  await userEvent.type(screen.getByLabelText('Senha'), 'example-password');
  await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }));
  expect(screen.getByRole('status')).toHaveTextContent('A autenticação ainda não está disponível.');
});
