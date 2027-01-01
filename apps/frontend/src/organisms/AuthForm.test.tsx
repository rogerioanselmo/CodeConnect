import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { AuthForm } from './AuthForm';

test('explains that authentication is unavailable after submission', async () => {
  render(<AuthForm title="Login" description="Welcome" submitLabel="Login" footer="Footer"><input aria-label="Email" /></AuthForm>);
  await userEvent.click(screen.getByRole('button', { name: 'Login' }));
  expect(screen.getByRole('status')).toHaveTextContent('A autenticação ainda não está disponível.');
});

test('provides feedback when password recovery is selected', async () => {
  render(<AuthForm title="Login" description="Welcome" submitLabel="Login" footer="Footer" showPasswordRecovery>Fields</AuthForm>);
  await userEvent.click(screen.getByRole('button', { name: 'Esqueci a senha' }));
  expect(screen.getByRole('status')).toHaveTextContent('A recuperação de senha ainda não está disponível.');
});
