import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { RememberMe } from './RememberMe';

test('allows the user to turn off remembering the session', async () => {
  render(<RememberMe />);
  await userEvent.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }));
  expect(screen.getByRole('checkbox')).not.toBeChecked();
});
