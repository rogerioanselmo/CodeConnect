import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { FormField } from './FormField';

test('accepts input through its accessible label', async () => {
  render(<FormField id="email" label="Email" type="email" />);
  await userEvent.type(screen.getByLabelText('Email'), 'developer@example.com');
  expect(screen.getByLabelText('Email')).toHaveValue('developer@example.com');
});
