import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { SocialSignIn } from './SocialSignIn';

test.each(['Github', 'Gmail'])('passes %s to the selection handler', async (provider) => {
  const HandleSelect = vi.fn();
  render(<SocialSignIn OnSelect={HandleSelect} />);
  await userEvent.click(screen.getByRole('button', { name: `Entrar com ${provider}` }));
  expect(HandleSelect).toHaveBeenCalledWith(provider);
});
