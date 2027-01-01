import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import { AuthIcon } from './AuthIcon';

test('keeps decorative icons out of the accessibility tree', () => {
  const { container } = render(<AuthIcon variant="arrow" />);
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});
